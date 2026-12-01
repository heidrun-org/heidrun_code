import ChildProcess from 'node:child_process';
import Fs from 'node:fs';
import Path from 'node:path';
import type { ObsoleteTargetEntry, TargetPrunePlan } from './worktree_tools_types.ts';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	TargetPrune — finds and deletes the files of the debug folder that the current builds do not use any more
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/**
 * Cargo never deletes the files of an old build. After some weeks, the debug folder of the Cargo target folder holds
 * several old versions of each crate, and only the newest version is used. This class asks Cargo which compilation
 * units the current builds use, and finds the files of every other unit. The name of each such file holds the hash of
 * its unit, so no file that a current build uses is ever in the result.
 */
export class TargetPrune {
	/**
	 * The Cargo commands whose files are kept. `cargo build` makes the same units as `pnpm dev`, and
	 * `cargo test --no-run` makes the same units as `pnpm --filter desktop_tauri test`.
	 */
	static readonly cargoCommands: string[][] = [
		['build'],
		['test', '--no-run'],
	];

	/** Debug folders in deletion order. Legacy build directories need their fingerprints to be identified. */
	static readonly hashedFolderNames = ['deps', 'build', '.fingerprint'];

	/** The name of the folder, inside the debug folder, that holds the caches of the incremental compilation. */
	static readonly incrementalFolderName = 'incremental';

	/** The largest output of one Cargo command that the class reads, in bytes. */
	static readonly maximumOutputBytes = 256 * 1024 * 1024;

	/** The Cargo log targets that print the fingerprint path of each compilation unit. */
	private static readonly _cargoLog = 'cargo::core::compiler::fingerprint=debug,cargo::compiler::fingerprint=debug';

	/** The log message that names a compilation unit's fingerprint file. */
	private static readonly _fingerprintPattern = /cargo::(?:core::)?compiler::fingerprint: fingerprint at: (.*)$/gm;

	/** The directory name of a compilation unit in the new Cargo layout. */
	private static readonly _unitHashPattern = /^[0-9a-f]{16}$/;

	/** Finds the hash at the end of the name of a file or of a folder of the debug folder. */
	private static readonly _nameHashPattern = /-([0-9a-f]{16})(?:\.[^/]*)?$/;

	/**
	 * Runs the Cargo commands of `cargoCommands` and reads the hash of every compilation unit that they use. A unit
	 * that is already compiled counts too. A command compiles whatever is out of date, so it can take minutes.
	 * @param options.packagePath The absolute path of the package folder, where Cargo runs.
	 * @param options.debugPath The debug folder being pruned, defaulting to target/debug in the package folder.
	 * @returns The hashes of the units that the current builds use.
	 * @throws An error when a Cargo command does not start or fails, or when the Cargo log names no unit. Nothing is
	 * deleted by this method.
	 */
	static findUsedHashes(options: { packagePath: string; debugPath?: string }): Set<string> {
		const usedHashes = new Set<string>();
		for (const cargoArguments of TargetPrune.cargoCommands) {
			const commandText = `cargo ${cargoArguments.join(' ')}`;
			const result = ChildProcess.spawnSync('cargo', cargoArguments, {
				cwd: options.packagePath,
				encoding: 'utf8',
				maxBuffer: TargetPrune.maximumOutputBytes,
				env: {
					...process.env,
					CARGO_LOG: TargetPrune._cargoLog,
					CARGO_TERM_COLOR: 'never',
				},
			});
			if (result.error !== undefined) {
				throw new Error(`"${commandText}" did not start: ${result.error.message}`);
			}
			if (result.status !== 0) {
				const output = result.stderr.split('\n').slice(-30).join('\n').trim();
				throw new Error(
					`"${commandText}" failed with the exit code ${result.status}, so no file is deleted.\n${output}`,
				);
			}
			const fingerprints = [...result.stderr.matchAll(TargetPrune._fingerprintPattern)];
			if (fingerprints.length === 0) {
				throw new Error('The log of "' + commandText + '" names no compilation unit, so no file is deleted.');
			}
			const debugPath = Fs.realpathSync(options.debugPath ?? Path.join(options.packagePath, 'target', 'debug'));
			for (const match of fingerprints) {
				const fingerprintPath = match[1] as string;
				const parts = Path.relative(debugPath, fingerprintPath).split(Path.sep);
				const [folder, packageName, unitHash, fingerprintFolder] = parts;
				let hash = null;
				if (parts.length === 3 && folder === '.fingerprint' && packageName !== undefined) {
					hash = TargetPrune._readHash(packageName);
				}
				if (parts.length === 5 && folder === 'build' && fingerprintFolder === 'fingerprint'
					&& unitHash !== undefined && TargetPrune._unitHashPattern.test(unitHash) === true) {
					hash = unitHash;
				}
				if (hash === null) {
					throw new Error('Unrecognized Cargo fingerprint path "' + fingerprintPath + '", so no file is deleted.');
				}
				usedHashes.add(hash);
			}
		}
		return usedHashes;
	}

	/**
	 * Lists identifiable compilation units under deps, .fingerprint, and build whose hashes Cargo did not name.
	 * Shared incremental caches are kept because their directory names do not identify compilation units.
	 * @param options.debugPath The absolute path of the debug folder of the Cargo target folder.
	 * @param options.usedHashes The hashes of the units that the current builds use, from `findUsedHashes`.
	 * @returns The obsolete entries, and the number of files that the plan deletes and keeps.
	 */
	static plan(options: { debugPath: string; usedHashes: Set<string> }): TargetPrunePlan {
		const obsoleteEntries: ObsoleteTargetEntry[] = [];
		let keptFileCount = 0;
		for (const folderName of TargetPrune.hashedFolderNames) {
			const folderPlan = TargetPrune._planHashedFolder(options.debugPath, folderName, options.usedHashes);
			obsoleteEntries.push(...folderPlan.obsoleteEntries);
			keptFileCount += folderPlan.keptFileCount;
		}
		const incrementalPath = Path.join(options.debugPath, TargetPrune.incrementalFolderName);
		if (Fs.existsSync(incrementalPath) === true) {
			keptFileCount += TargetPrune._countFiles(incrementalPath);
		}
		let obsoleteFileCount = 0;
		for (const obsoleteEntry of obsoleteEntries) {
			obsoleteFileCount += obsoleteEntry.fileCount;
		}
		return {
			obsoleteEntries,
			obsoleteFileCount,
			keptFileCount,
		};
	}

	/**
	 * Deletes the obsolete entries of a plan.
	 * @param plan The plan from `plan`.
	 * @returns Nothing.
	 */
	static remove(plan: TargetPrunePlan): void {
		for (const obsoleteEntry of plan.obsoleteEntries) {
			Fs.rmSync(obsoleteEntry.path, { recursive: true, force: true });
		}
	}

	/**
	 * Plans one debug folder that can contain hashed compilation units.
	 * @param debugPath The absolute path of the debug folder.
	 * @param folderName The name of the folder inside the debug folder.
	 * @param usedHashes The hashes of the units that the current builds use.
	 * @returns The obsolete entries of the folder, and the number of files that are kept. A missing folder gives none.
	 */
	private static _planHashedFolder(
		debugPath: string,
		folderName: string,
		usedHashes: Set<string>,
	): { obsoleteEntries: ObsoleteTargetEntry[]; keptFileCount: number } {
		const folderPath = Path.join(debugPath, folderName);
		const obsoleteEntries: ObsoleteTargetEntry[] = [];
		let keptFileCount = 0;
		if (Fs.existsSync(folderPath) === false || Fs.lstatSync(folderPath).isDirectory() === false) {
			return { obsoleteEntries, keptFileCount };
		}
		for (const entry of Fs.readdirSync(folderPath, { withFileTypes: true })) {
			const entryPath = Path.join(folderPath, entry.name);
			let hash = TargetPrune._readHash(entry.name);
			if (folderName === 'build' && entry.isDirectory() === true) {
				// Cargo 1.100.0 groups compilation units under a directory named for the package.
				const children = Fs.readdirSync(entryPath, { withFileTypes: true });
				const units = children.filter((child) => {
					return child.isDirectory() === true && TargetPrune._unitHashPattern.test(child.name) === true
						&& Fs.existsSync(Path.join(entryPath, child.name, 'fingerprint')) === true;
				});
				if (units.length > 0) {
					for (const child of children) {
						const childPath = Path.join(entryPath, child.name);
						const fileCount = TargetPrune._countFiles(childPath);
						if (units.includes(child) === false || usedHashes.has(child.name) === true) {
							keptFileCount += fileCount;
							continue;
						}
						obsoleteEntries.push({
							path: childPath,
							folderName,
							fileCount,
						});
					}
					continue;
				}
				// A package name can also end in a hash. Require its legacy fingerprint before pruning it wholesale.
				if (Fs.existsSync(Path.join(debugPath, '.fingerprint', entry.name)) === false) {
					hash = null;
				}
			}
			const fileCount = TargetPrune._countFiles(entryPath);
			if (hash === null || usedHashes.has(hash) === true) {
				keptFileCount += fileCount;
				continue;
			}
			obsoleteEntries.push({
				path: entryPath,
				folderName,
				fileCount,
			});
		}
		return { obsoleteEntries, keptFileCount };
	}

	/**
	 * Reads the hash of a compilation unit at the end of the name of an entry.
	 * @param entryName The name of a file or of a folder, for example `libserde-0123456789abcdef.rlib`.
	 * @returns The 16 hexadecimal characters of the hash, or null when the name holds no hash.
	 */
	private static _readHash(entryName: string): string | null {
		const match = TargetPrune._nameHashPattern.exec(entryName);
		if (match === null) {
			return null;
		}
		return match[1] as string;
	}

	/**
	 * Counts the files in a file or in a folder. The method does not follow symbolic links.
	 * @param entryPath The absolute path of the file or of the folder.
	 * @returns The number of files: one for a file.
	 */
	private static _countFiles(entryPath: string): number {
		if (Fs.lstatSync(entryPath).isDirectory() === false) {
			return 1;
		}
		let fileCount = 0;
		for (const entryName of Fs.readdirSync(entryPath)) {
			fileCount += TargetPrune._countFiles(Path.join(entryPath, entryName));
		}
		return fileCount;
	}
}
