import { runForgeCli } from './forge_cli';
import type { Forge } from './refs';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	GitLogAuthors — reads hosted accounts for the commits displayed in Git Log
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** A commit author's account on the repository's hosting service. */
export type GitLogAuthor = {
	/** The account handle. */
	handle: string;
	/** The address of the avatar, if supplied. */
	avatarUrl: string | null;
};

/** The author fields returned by either hosting service. */
type HostedAuthor = {
	/** The GitHub account linked to the commit. */
	user?: { login?: string; avatarUrl?: string } | null;
	/** The GitLab account handle. */
	username?: string;
	/** The GitLab account avatar. */
	avatarUrl?: string;
};

/** The query selects only one author per requested commit. */
type CommitAuthorFields = Record<string, { author?: HostedAuthor | null } | null>;

/** Groups reads to one request for GitHub and short requests for GitLab's GET query. */
export class GitLogAuthors {
	/**
	 * Reads the accounts associated with the listed commits on the configured hosting service.
	 * @param folder The repository root.
	 * @param repository The repository web address.
	 * @param forge The repository hosting service.
	 * @param commits The full commit identifiers.
	 * @returns The linked accounts keyed by commit identifier.
	 */
	static async load(folder: string, repository: URL, forge: Forge, commits: string[]): Promise<Map<string, GitLogAuthor>> {
		const batchSize = forge === 'github' ? 50 : 12;
		const requests: Promise<[string, GitLogAuthor][]>[] = [];
		for (let start = 0; start < commits.length; start += batchSize) {
			requests.push(GitLogAuthors._read(folder, repository, forge, commits.slice(start, start + batchSize)));
		}
		const results = await Promise.allSettled(requests);
		return new Map(results.flatMap((result) => result.status === 'fulfilled' ? result.value : []));
	}

	/**
	 * Reads a bounded set of exact commits with a fixed author-only query.
	 * @param folder The repository root.
	 * @param repository The repository web address.
	 * @param forge The repository hosting service.
	 * @param commits The full commit identifiers in this request.
	 * @returns The commit and account pairs from the hosting service.
	 */
	private static async _read(
		folder: string, repository: URL, forge: Forge, commits: string[],
	): Promise<[string, GitLogAuthor][]> {
		const project = repository.pathname.slice(1);
		const [owner, name] = project.split('/');
		const isGitHub = forge === 'github';
		const header = isGitHub
			? `repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){`
			: `project(fullPath:${JSON.stringify(project)}){repository{`;
		const fields = commits.map((commit, index) => {
			const id = JSON.stringify(commit);
			return isGitHub
				? `c${index}:object(oid:${id}){... on Commit{author{user{login avatarUrl}}}}`
				: `c${index}:commit(ref:${id}){author{username avatarUrl}}`;
		}).join('\n');
		const query = `query=query {\n${header}\n${fields}\n}\n${isGitHub ? '' : '}\n'}}`;
		const args = isGitHub
			? ['api', 'graphql', '-f', query, '--hostname', repository.hostname]
			: ['api', 'graphql', '--method', 'GET', '-f', query, '--hostname', repository.hostname];
		const output = await runForgeCli('commit_card', folder, isGitHub ? 'gh' : 'glab', args);
		const result = JSON.parse(output) as {
			data?: {
				repository?: CommitAuthorFields;
				project?: { repository?: CommitAuthorFields };
			};
		};
		const rows = isGitHub ? result.data?.repository : result.data?.project?.repository;
		const authors: [string, GitLogAuthor][] = [];
		for (const [index, commit] of commits.entries()) {
			const row = rows?.[`c${index}`]?.author;
			const handle = isGitHub ? row?.user?.login : row?.username;
			if (typeof handle !== 'string' || handle === '') {
				continue;
			}
			const address = isGitHub ? row?.user?.avatarUrl : row?.avatarUrl;
			authors.push([commit, {
				handle,
				avatarUrl: GitLogAuthors._avatarUrl(address, repository),
			}]);
		}
		return authors;
	}

	/**
	 * Resolves a hosting service's relative avatar address.
	 * @param address The avatar address from the hosting service.
	 * @param repository The repository web address.
	 * @returns The HTTPS avatar address, or null when unavailable.
	 */
	private static _avatarUrl(address: string | undefined, repository: URL): string | null {
		if (typeof address !== 'string' || address === '') {
			return null;
		}
		try {
			const avatar = new URL(address, repository.origin);
			return avatar.protocol === 'https:' ? avatar.href : null;
		} catch {
			return null;
		}
	}
}
