//! The preview and the installation of a skill: from the search on skills.sh, from the web address of a skill folder on
//! GitHub or GitLab, or from a skill folder on this computer.

use std::path::{Path, PathBuf};
use sha2::{Digest, Sha256};
use super::cache::{manifestPath, readManifest, readPinnedManifest, writeManifest, writePinnedManifest, SkillManifest};
use super::agentFolders::{AGENTS, REAL_FILES_AGENT, link_agents, skill_locations, skills_dir};
use super::folderAddress::{CodeHost, FolderAddress, parse_folder_address};
use super::github::{findSkillAtRevision, pinnedGitHubFolder, pinnedRepositoryFiles, readGitHubFolder, fetch_folder_text, find_skill, http_client, list_folder_files, list_repository_files, GitHubFolder, RepositoryTrees};
use super::gitlab::{pinnedGitLabFolder, GITLAB_BASE, fetch_gitlab_folder_text, gitlab_file_url, list_gitlab_folder_files};
use super::installed::{delete_locations, list_level};
use super::localFolder::{copy_local_folder, read_local_skill};
use super::repositoryPaths::{encode_path, files_in_dir};
use super::types::{InstalledSkill, ORIGIN_FILE, RepositoryFile, SkillOrigin, is_valid_name, is_valid_source};

pub(super) const MAX_FILES: usize = 200;
pub(super) const MAX_FILE_BYTES: usize = 2_000_000;

/// The text of the `SKILL.md` file of a skill of skills.sh, to read it before the installation.
pub async fn skills_preview(source: String, skill_id: String) -> Result<String, String> {
    if !is_valid_source(&source) || !is_valid_name(&skill_id) {
        return Err(format!("skills_invalid_name: {source} {skill_id}"));
    }
    let client = http_client()?;
    find_skill(&client, &source, &skill_id).await.map(|(_, text)| text)
}

/// The text of the `SKILL.md` file of the skill folder at a GitHub or GitLab web address, to read it before the
/// installation.
pub async fn skills_preview_folder(url: String) -> Result<String, String> {
    let address = parse_folder_address(&url)?;
    let client = http_client()?;
    folder_text(&client, &address).await
}

/// The text of the `SKILL.md` file of the skill folder at a full path on this computer, to read it before the
/// installation. It is also the check of the folder: a path that is not a folder with a `SKILL.md` file is an error.
pub fn skills_preview_local_folder(path: String) -> Result<String, String> {
    read_local_skill(&path).map(|skill| skill.text)
}

/// Compares the source files selected by installation with the installed skill at the chosen level.
#[allow(non_snake_case)]
pub async fn skillsCompare(
    level: String,
    cwd: Option<String>,
    skillId: String,
    source: String,
    folderUrl: Option<String>,
    folderPath: Option<String>,
) -> Result<SkillComparison, String> {
    let locations = skill_locations(&level, cwd.as_deref(), &skillId)?;
    let installed = locations.iter()
        .filter(|location| location.path.join("SKILL.md").is_file())
        .min_by_key(|location| location.is_link)
        .ok_or_else(|| format!("skills_not_installed: {skillId}"))?;
    let staging = tempfile::tempdir().map_err(|error| format!("skills_install_failed: {error}"))?;

    let cachePath = manifestPath(&source, &skillId, folderUrl.as_deref(), folderPath.as_deref());
    if let Some(url) = folderUrl.as_deref().filter(|_| folderPath.is_none()) {
        let address = parse_folder_address(url)?;
        if address.host == CodeHost::GitHub {
            let client = http_client()?;
            let listing = readGitHubFolder(&client, &address, false, true).await;
            let sourceComparison = match listing {
                Ok(folder) => Install::compareGitHubFolder(
                    &client, &address, folder, &installed.path, staging.path(), &cachePath,
                ).await,
                Err(error) => Err(error),
            };
            return sourceComparison.or_else(|reason| {
                match Install::compareWithCache(&installed.path, &cachePath) {
                    Ok(Some(isSame)) => Ok(SkillComparison { isSame, staleReason: Some(reason) }),
                    _ => Err(reason),
                }
            });
        }
    }

    let stageResult = stageSource(
        &mut RepositoryTrees::default(), &source, &skillId, folderUrl.as_deref(), folderPath.as_deref(), staging.path(),
    ).await;
    Install::compareSource(&installed.path, staging.path(), &cachePath, stageResult, true)
}

/// Stages the complete set of files selected by installation, using the operation’s repository tree lookup.
pub(super) async fn stageSource(
    repositoryTrees: &mut RepositoryTrees,
    source: &str,
    skillId: &str,
    folderUrl: Option<&str>,
    folderPath: Option<&str>,
    staging: &Path,
) -> Result<(), String> {
    if let Some(path) = folderPath {
        let skill = read_local_skill(path)?;
        return copy_local_folder(&skill.folder, staging, MAX_FILES, MAX_FILE_BYTES as u64);
    }
    if let Some(url) = folderUrl {
        let address = parse_folder_address(url)?;
        let client = http_client()?;
        return stagePinnedFolder(repositoryTrees, &client, &address, staging).await;
    }
    if is_valid_source(source) == false || is_valid_name(skillId) == false {
        return Err(format!("skills_invalid_name: {source} {skillId}"));
    }
    let client = http_client()?;
    let revision = repositoryTrees.headRevision(&client, source).await?
        .ok_or_else(|| format!("skills_not_found: {source} {skillId}"))?;
    let files = pinnedRepositoryFiles(repositoryTrees, &client, source, &revision).await?;
    let (directory, text) = findSkillAtRevision(&client, source, skillId, &revision, files).await?;
    writeRepositorySkill(&client, source, &revision, &directory, &text, files, staging).await
}

/// Stages every installable file of a folder at the repository revision used to list those files.
async fn stagePinnedFolder(
    repositoryTrees: &mut RepositoryTrees,
    client: &reqwest::Client,
    address: &FolderAddress,
    staging: &Path,
) -> Result<(), String> {
    let (revision, folderPath, files) = match address.host {
        CodeHost::GitHub => pinnedGitHubFolder(repositoryTrees, client, address).await?,
        CodeHost::GitLab => {
            let folder = pinnedGitLabFolder(client, GITLAB_BASE, address, MAX_FILES).await?;
            (folder.branch, folder.path, folder.files)
        }
    };
    stageFolderFiles(client, address, &revision, &folderPath, files, staging).await
}

/// Downloads the files chosen by the pinned folder listing.
async fn stageFolderFiles(
    client: &reqwest::Client,
    address: &FolderAddress,
    revision: &str,
    folderPath: &str,
    files: Vec<RepositoryFile>,
    staging: &Path,
) -> Result<(), String> {
    let files = files_in_dir(&files, "");
    if files.len() > MAX_FILES {
        return Err("skills_too_many_files".into());
    }
    for (relativePath, file) in files {
        let isSkillFile = relativePath == Path::new("SKILL.md");
        let filePath = format!("{folderPath}/{}", file.path);
        match address.host {
            CodeHost::GitHub => {
                if isSkillFile || file.size <= MAX_FILE_BYTES as u64 {
                    let path = encode_path(&filePath);
                    let url = format!("https://raw.githubusercontent.com/{}/{revision}/{path}", address.source);
                    download_file(client, &url, &staging.join(&relativePath), None).await?;
                }
            }
            CodeHost::GitLab => {
                let url = gitlab_file_url(GITLAB_BASE, &address.source, &filePath, &revision);
                let limit = if isSkillFile { None } else { Some(MAX_FILE_BYTES) };
                download_file(client, &url, &staging.join(&relativePath), limit).await?;
            }
        }
    }
    Ok(())
}

/// The installed files compared with the current source or with the last complete source saved to disk.
#[derive(serde::Serialize)]
pub struct SkillComparison {
    /// Whether the installed files match the source used for the comparison.
    pub isSame: bool,
    /// Why a cached source was used, when the live source was unavailable.
    pub staleReason: Option<String>,
}

/// Compares staged files against installed files by path and contents.
pub(super) struct Install;

#[allow(non_snake_case)]
impl Install {
    /// Compares a complete staged source, or reuses its saved manifest when a read-only comparison permits it.
    pub(super) fn compareSource(
        installed: &Path,
        staging: &Path,
        cachePath: &Path,
        stageResult: Result<(), String>,
        isCacheFallbackAllowed: bool,
    ) -> Result<SkillComparison, String> {
        let completeSource = stageResult.and_then(|()| {
            if staging.join("SKILL.md").is_file() == false {
                return Err("The recorded source did not provide a SKILL.md file.".into());
            }
            Self::compareAndCache(installed, staging, cachePath)
                .map_err(|error| format!("skills_install_failed: {error}"))
        });
        match completeSource {
            Ok(isSame) => Ok(SkillComparison { isSame, staleReason: None }),
            Err(reason) => {
                if isCacheFallbackAllowed {
                    if let Ok(Some(isSame)) = Self::compareWithCache(installed, cachePath) {
                        return Ok(SkillComparison { isSame, staleReason: Some(reason) });
                    }
                }
                Err(reason)
            }
        }
    }

    /// Reuses hashes from the same GitHub revision, or downloads the complete source before comparing.
    async fn compareGitHubFolder(
        client: &reqwest::Client,
        address: &FolderAddress,
        folder: GitHubFolder,
        installed: &Path,
        staging: &Path,
        cachePath: &Path,
    ) -> Result<SkillComparison, String> {
        let localFiles = Self::_manifest(installed).map_err(|error| format!("skills_install_failed: {error}"))?;
        if let Some(sourceFiles) = readPinnedManifest(cachePath, &folder.revision) {
            return Ok(SkillComparison { isSame: localFiles == sourceFiles, staleReason: folder.staleReason });
        }
        stageFolderFiles(client, address, &folder.revision, &folder.path, folder.files, staging).await?;
        let sourceFiles = Self::_manifest(staging).map_err(|error| format!("skills_install_failed: {error}"))?;
        let isSame = localFiles == sourceFiles;
        writePinnedManifest(cachePath, folder.revision, sourceFiles);
        Ok(SkillComparison { isSame, staleReason: folder.staleReason })
    }

    /// Saves the complete staged source and compares it with the files installed now.
    pub(super) fn compareAndCache(installed: &Path, staging: &Path, cachePath: &Path) -> std::io::Result<bool> {
        let sourceManifest = Self::_manifest(staging)?;
        writeManifest(cachePath, &sourceManifest);
        Ok(Self::_manifest(installed)? == sourceManifest)
    }

    /// Compares the current installation with the last complete source saved on disk.
    pub(super) fn compareWithCache(installed: &Path, cachePath: &Path) -> std::io::Result<Option<bool>> {
        let Some(sourceManifest) = readManifest(cachePath) else {
            return Ok(None);
        };
        Ok(Some(Self::_manifest(installed)? == sourceManifest))
    }

    /// Returns relative paths and hashes of regular files using the same file selection as installation comparison.
    fn _manifest(folder: &Path) -> std::io::Result<SkillManifest> {
        Self::filePaths(folder)?.into_iter().map(|relativePath| {
            let mut file = std::fs::File::open(folder.join(&relativePath))?;
            let mut hasher = Sha256::new();
            std::io::copy(&mut file, &mut hasher)?;
            Ok((relativePath, format!("{:x}", hasher.finalize())))
        }).collect()
    }

    /// Returns regular file paths relative to the folder.
    fn filePaths(folder: &Path) -> std::io::Result<std::collections::BTreeSet<PathBuf>> {
        let mut files = std::collections::BTreeSet::new();
        for entry in walkdir::WalkDir::new(folder).min_depth(1) {
            let entry = entry?;
            if entry.file_type().is_file() {
                let path = entry.path().strip_prefix(folder).expect("walked path is relative to its root");
                if path != Path::new(ORIGIN_FILE) {
                    files.insert(path.to_path_buf());
                }
            }
        }
        Ok(files)
    }
}

/// Installs a skill of skills.sh at `level` for the agents `agents`: the whole folder of the skill, with the file
/// `.heidrun_origin.json`, goes in the skills folder of Codex, and every other agent gets a link to it.
pub async fn skills_install(
    level: String,
    cwd: Option<String>,
    source: String,
    skill_id: String,
    agents: Vec<String>,
) -> Result<InstalledSkill, String> {
    if is_valid_source(&source) == false {
        return Err(format!("skills_invalid_name: {source}"));
    }
    let plan = plan_install(level, cwd, &skill_id, agents)?;
    let client = http_client()?;
    let (repository_dir, skill_text) = find_skill(&client, &source, &skill_id).await?;
    prepare_staging(&plan)?;
    let written = write_skill(&client, &source, &repository_dir, &skill_text, &plan.staging).await;
    finish_install(&plan, SkillOrigin { source, skill_id, folder_url: None, folder_path: None }, written)
}

/// Installs the skill folder at a GitHub or GitLab web address, in the same way as `skills_install`: every file below
/// the folder is downloaded, and the folder gets the name of the last part of the address. The repository must be public.
pub async fn skills_install_folder(
    level: String,
    cwd: Option<String>,
    url: String,
    agents: Vec<String>,
) -> Result<InstalledSkill, String> {
    let address = parse_folder_address(&url)?;
    let plan = plan_install(level, cwd, address.skill_id(), agents)?;
    let client = http_client()?;
    let skill_text = folder_text(&client, &address).await?;
    prepare_staging(&plan)?;
    let written = write_folder_skill(&client, &address, &skill_text, &plan.staging).await;
    let origin = SkillOrigin {
        source: address.source.clone(),
        skill_id: address.skill_id().to_string(),
        folder_url: Some(address.url()),
        folder_path: None,
    };
    finish_install(&plan, origin, written)
}

/// Installs the skill folder at a full path on this computer, in the same way as `skills_install_folder`: every file
/// below the folder is copied, and the folder gets the name of the last part of the path. Nothing uses the network.
pub fn skills_install_local_folder(level: String, cwd: Option<String>, path: String, agents: Vec<String>) -> Result<InstalledSkill, String> {
    let skill = read_local_skill(&path)?;
    let plan = plan_install(level, cwd, &skill.name, agents)?;
    prepare_staging(&plan)?;
    let written = copy_local_folder(&skill.folder, &plan.staging, MAX_FILES, MAX_FILE_BYTES as u64);
    let origin = SkillOrigin {
        source: String::new(),
        skill_id: skill.name.clone(),
        folder_url: None,
        folder_path: Some(skill.folder.display().to_string()),
    };
    finish_install(&plan, origin, written)
}

/// Installs one skill that is included with Heidrun Code for every coding agent at the user level.
pub fn install_bundled_skill(source: &Path, skill_id: &str) -> Result<InstalledSkill, String> {
    let agents = AGENTS.iter().map(|agent| agent.to_string()).collect();
    let plan = plan_install("user".into(), None, skill_id, agents)?;
    prepare_staging(&plan)?;
    let written = copy_local_folder(source, &plan.staging, MAX_FILES, MAX_FILE_BYTES as u64);
    let origin = SkillOrigin {
        source: "heidrun-org/heidrun".into(),
        skill_id: skill_id.into(),
        folder_url: None,
        folder_path: None,
    };
    finish_install(&plan, origin, written)
}

/// The text of the `SKILL.md` file of the skill folder of an address, on GitHub or on GitLab.
async fn folder_text(client: &reqwest::Client, address: &FolderAddress) -> Result<String, String> {
    match address.host {
        CodeHost::GitHub => fetch_folder_text(client, address).await,
        CodeHost::GitLab => fetch_gitlab_folder_text(client, GITLAB_BASE, address).await,
    }
}

/// What the installation of one skill needs, checked before any download.
struct InstallPlan {
    level: String,
    cwd: Option<String>,
    skill_id: String,
    agents: Vec<String>,
    /// The folder of the skill in the skills folder of Codex: the folder with the real files.
    target: PathBuf,
    /// A hidden folder next to `target`, where the files go first.
    staging: PathBuf,
}

/// Checks the agents and the level, and that the skill is not installed yet.
fn plan_install(level: String, cwd: Option<String>, skill_id: &str, agents: Vec<String>) -> Result<InstallPlan, String> {
    if let Some(unknown) = agents.iter().find(|agent| AGENTS.contains(&agent.as_str()) == false) {
        return Err(format!("skills_unknown_agent: {unknown}"));
    }
    if agents.is_empty() {
        return Err("skills_no_agent".into());
    }
    if skill_locations(&level, cwd.as_deref(), skill_id)?.is_empty() == false {
        return Err(format!("skills_already_installed: {skill_id}"));
    }
    let skills_folder = skills_dir(REAL_FILES_AGENT, &level, cwd.as_deref())?;
    let target = skills_folder.join(skill_id);
    let staging = skills_folder.join(format!(".{skill_id}.installing"));
    Ok(InstallPlan { level, cwd, skill_id: skill_id.to_string(), agents, target, staging })
}

/// Makes an empty hidden folder for the files, so a failed download leaves no half-installed skill.
fn prepare_staging(plan: &InstallPlan) -> Result<(), String> {
    let _ = std::fs::remove_dir_all(&plan.staging);
    std::fs::create_dir_all(&plan.staging).map_err(|e| format!("skills_install_failed: {e}"))
}

/// Ends an installation, once the files are written in the hidden folder (`written` is the result of the writing):
/// writes the file `.heidrun_origin.json`, moves the hidden folder to its place, and links the agents.
fn finish_install(plan: &InstallPlan, origin: SkillOrigin, written: Result<(), String>) -> Result<InstalledSkill, String> {
    if let Err(error) = written {
        let _ = std::fs::remove_dir_all(&plan.staging);
        return Err(error);
    }
    let origin_text = serde_json::to_string_pretty(&origin).map_err(|e| format!("skills_install_failed: {e}"))?;
    std::fs::write(plan.staging.join(ORIGIN_FILE), origin_text).map_err(|e| format!("skills_install_failed: {e}"))?;
    std::fs::rename(&plan.staging, &plan.target).map_err(|e| format!("skills_install_failed: {e}"))?;

    let (level, cwd, skill_id) = (&plan.level, plan.cwd.as_deref(), &plan.skill_id);
    if let Err(error) = link_agents(level, cwd, skill_id, &plan.target, &plan.agents) {
        // No half-installed skill: the links already made and the real folder are removed.
        let _ = delete_locations(&skill_locations(level, cwd, skill_id).unwrap_or_default(), &|path| {
            std::fs::remove_dir_all(path).map_err(|e| format!("skills_install_failed: {e}"))
        });
        return Err(error);
    }
    list_level(level, cwd)
        .into_iter()
        .find(|skill| &skill.name == skill_id)
        .ok_or_else(|| format!("skills_install_failed: {skill_id} is not in its folder"))
}

/// Writes the files of the skill into `staging`. When the list of the files of the repository is not available, only
/// `SKILL.md` is written.
#[allow(non_snake_case)]
pub(super) async fn write_skill(client: &reqwest::Client, source: &str, repository_dir: &str, skill_text: &str, staging: &Path) -> Result<(), String> {
    let repositoryFiles = if repository_dir.is_empty() {
        Vec::new()
    } else {
        list_repository_files(client, source).await.unwrap_or_default()
    };
    writeRepositorySkill(client, source, "HEAD", repository_dir, skill_text, &repositoryFiles, staging).await
}

/// Writes the skill text and the installable files from the supplied repository listing.
#[allow(non_snake_case)]
async fn writeRepositorySkill(
    client: &reqwest::Client,
    source: &str,
    revision: &str,
    repositoryDir: &str,
    skillText: &str,
    repositoryFiles: &[RepositoryFile],
    staging: &Path,
) -> Result<(), String> {
    std::fs::write(staging.join("SKILL.md"), skillText).map_err(|error| format!("skills_install_failed: {error}"))?;
    // A skill at the root of a repository installs only its SKILL.md.
    if repositoryDir.is_empty() {
        return Ok(());
    }
    let files = files_in_dir(repositoryFiles, repositoryDir);
    if files.len() > MAX_FILES {
        return Err("skills_too_many_files".into());
    }
    for (relative, file) in files {
        if relative == Path::new("SKILL.md") || file.size as usize > MAX_FILE_BYTES {
            continue;
        }
        let url = format!("https://raw.githubusercontent.com/{source}/{revision}/{}", encode_path(&file.path));
        download_file(client, &url, &staging.join(&relative), None).await?;
    }
    Ok(())
}

/// Writes the files of the skill folder of an address, on GitHub or on GitLab, into `staging`.
pub(super) async fn write_folder_skill(client: &reqwest::Client, address: &FolderAddress, skill_text: &str, staging: &Path) -> Result<(), String> {
    match address.host {
        CodeHost::GitHub => write_github_folder_skill(client, address, skill_text, staging).await,
        CodeHost::GitLab => write_gitlab_folder_skill(client, GITLAB_BASE, address, skill_text, staging).await,
    }
}

/// Writes the files of the skill folder of a GitLab address into `staging`. GitLab gives no size in a list of files, so a
/// file larger than `MAX_FILE_BYTES` is skipped after its download. `base` is `https://gitlab.com`, or a fake server.
pub(super) async fn write_gitlab_folder_skill(client: &reqwest::Client, base: &str, address: &FolderAddress, skill_text: &str, staging: &Path) -> Result<(), String> {
    std::fs::write(staging.join("SKILL.md"), skill_text).map_err(|e| format!("skills_install_failed: {e}"))?;
    let folder = list_gitlab_folder_files(client, base, address, MAX_FILES).await?;
    for (relative, _) in files_in_dir(&folder.files, "") {
        if relative == Path::new("SKILL.md") {
            continue;
        }
        let file_path = format!("{}/{}", folder.path, relative.display());
        let url = gitlab_file_url(base, &address.source, &file_path, &folder.branch);
        download_file(client, &url, &staging.join(&relative), Some(MAX_FILE_BYTES)).await?;
    }
    Ok(())
}

/// Writes the files of the skill folder of a GitHub address into `staging`. Unlike `write_skill`, a list of files that
/// GitHub refuses is an error, because the developer asked for every file below the folder.
async fn write_github_folder_skill(client: &reqwest::Client, address: &FolderAddress, skill_text: &str, staging: &Path) -> Result<(), String> {
    std::fs::write(staging.join("SKILL.md"), skill_text).map_err(|e| format!("skills_install_failed: {e}"))?;
    let folder_files = list_folder_files(client, address).await?;
    let files = files_in_dir(&folder_files, "");
    if files.len() > MAX_FILES {
        return Err("skills_too_many_files".into());
    }
    let folder = encode_path(&address.reference_and_path());
    for (relative, file) in files {
        if relative == Path::new("SKILL.md") || file.size as usize > MAX_FILE_BYTES {
            continue;
        }
        let url = format!("https://raw.githubusercontent.com/{}/{folder}/{}", address.source, encode_path(&file.path));
        download_file(client, &url, &staging.join(&relative), None).await?;
    }
    Ok(())
}

/// Downloads the file at `url` and writes it at `target`, with the folders above it. A file larger than `skip_above`
/// bytes is not written.
async fn download_file(client: &reqwest::Client, url: &str, target: &Path, skip_above: Option<usize>) -> Result<(), String> {
    #[cfg(test)]
    super::github::recordSkillRequest(url);
    let response = client.get(url).send().await.map_err(|e| format!("skills_download_failed: {e}"))?;
    if !response.status().is_success() {
        return Err(format!("skills_download_failed: HTTP {}", response.status().as_u16()));
    }
    let bytes = response.bytes().await.map_err(|e| format!("skills_download_failed: {e}"))?;
    if skip_above.is_some_and(|limit| bytes.len() > limit) {
        return Ok(());
    }
    if let Some(parent) = target.parent() {
        std::fs::create_dir_all(parent).map_err(|e| format!("skills_install_failed: {e}"))?;
    }
    std::fs::write(target, &bytes).map_err(|e| format!("skills_install_failed: {e}"))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::skills::testSupport::*;

    #[test]
    fn cachedSourceIsComparedWithTheFilesInstalledNow() {
        let temporary = tempfile::tempdir().unwrap();
        let installed = write_skill_folder(temporary.path(), "installed", "# Skill");
        let source = write_skill_folder(temporary.path(), "source", "# Skill");
        let cachePath = temporary.path().join("cache/manifest.json");

        assert_eq!(Install::compareWithCache(&installed, &cachePath).unwrap(), None);
        assert_eq!(Install::compareAndCache(&installed, &source, &cachePath).unwrap(), true);
        std::fs::remove_dir_all(source).unwrap();
        assert_eq!(Install::compareWithCache(&installed, &cachePath).unwrap(), Some(true));
        std::fs::write(installed.join("local.bin"), [0, 255]).unwrap();
        assert_eq!(Install::compareWithCache(&installed, &cachePath).unwrap(), Some(false));
        let unavailable = Err("source unavailable".to_string());
        let comparison = Install::compareSource(&installed, temporary.path(), &cachePath, unavailable.clone(), true).unwrap();
        assert_eq!(comparison.isSame, false);
        assert_eq!(comparison.staleReason.as_deref(), Some("source unavailable"));
        assert!(Install::compareSource(&installed, temporary.path(), &cachePath, unavailable, false).is_err());
    }

    use super::super::{installed::skills_list, search::skills_search, skillText::parse_name};

    #[tokio::test]
    #[allow(non_snake_case)]
    async fn detectsAddedChangedAndRemovedSupportingFiles() {
        let temporaryFolder = tempfile::tempdir().unwrap();
        let workspace = temporaryFolder.path().join("workspace");
        let source = write_skill_folder(temporaryFolder.path(), "pdf", "# PDF");
        let folderPath = source.display().to_string();
        let script = source.join("scripts/helper.bin");
        std::fs::create_dir(script.parent().unwrap()).unwrap();
        std::fs::write(&script, [0, 1, 2]).unwrap();
        let installed = skills_install_local_folder(
            "workspace".into(), cwd_of(&workspace), folderPath.clone(), vec!["codex".into()],
        ).unwrap();
        let compareFn = || skillsCompare(
            "workspace".into(), cwd_of(&workspace), "pdf".into(), String::new(), None, Some(folderPath.clone()),
        );

        assert_eq!(compareFn().await.map(|comparison| comparison.isSame), Ok(true));

        let template = source.join("template.txt");
        std::fs::write(&template, "new").unwrap();
        assert_eq!(compareFn().await.map(|comparison| comparison.isSame), Ok(false));
        std::fs::remove_file(template).unwrap();

        std::fs::write(&script, [0, 1, 3]).unwrap();
        assert_eq!(compareFn().await.map(|comparison| comparison.isSame), Ok(false));

        std::fs::remove_file(script).unwrap();
        assert_eq!(compareFn().await.map(|comparison| comparison.isSame), Ok(false));

        let installedFolder = Path::new(&installed.path);
        assert_eq!(std::fs::read(installedFolder.join("scripts/helper.bin")).unwrap(), [0, 1, 2]);
        assert_eq!(std::fs::read_to_string(installedFolder.join("SKILL.md")).unwrap(), "# PDF");
    }

    #[tokio::test]
    async fn refuses_an_install_for_no_agent_or_an_unknown_agent() {
        let none = skills_install("workspace".into(), Some("/work/app".into()), "a/b".into(), "x".into(), Vec::new()).await;
        assert_eq!(none.unwrap_err(), "skills_no_agent");
        let unknown = skills_install("workspace".into(), Some("/work/app".into()), "a/b".into(), "x".into(), vec!["cursor".into()]).await;
        assert_eq!(unknown.unwrap_err(), "skills_unknown_agent: cursor");
    }

    #[tokio::test]
    async fn refuses_a_folder_install_for_a_bad_address_no_agent_or_an_unknown_agent() {
        let address = "https://github.com/anthropics/skills/tree/main/skills/pdf";
        let bad = skills_install_folder("workspace".into(), Some("/work/app".into()), "skills".into(), vec!["codex".into()]).await;
        assert_eq!(bad.unwrap_err(), "skills_invalid_address: skills");
        let none = skills_install_folder("workspace".into(), Some("/work/app".into()), address.into(), Vec::new()).await;
        assert_eq!(none.unwrap_err(), "skills_no_agent");
        let unknown = skills_install_folder("workspace".into(), Some("/work/app".into()), address.into(), vec!["cursor".into()]).await;
        assert_eq!(unknown.unwrap_err(), "skills_unknown_agent: cursor");
        assert_eq!(skills_preview_folder("skills".into()).await.unwrap_err(), "skills_invalid_address: skills");
    }

    #[tokio::test]
    async fn refuses_a_folder_install_of_a_skill_that_is_already_installed() {
        let workspace = temp_folder("folder-already");
        write_skill_folder(&workspace.join(".agents/skills"), "pdf", "# pdf");
        let again = skills_install_folder(
            "workspace".into(),
            cwd_of(&workspace),
            "https://github.com/anthropics/skills/tree/main/skills/pdf".into(),
            vec!["codex".into()],
        )
        .await;
        assert_eq!(again.unwrap_err(), "skills_already_installed: pdf");
        let _ = std::fs::remove_dir_all(&workspace);
    }

    #[tokio::test]
    async fn installs_the_files_of_a_gitlab_folder_and_skips_a_file_that_is_too_large() {
        let tree_request = "/api/v4/projects/acme%2Fteam%2Fskills/repository/tree?ref=main&path=skills%2Fpdf&recursive=true&per_page=100&page=1";
        let big = "x".repeat(MAX_FILE_BYTES + 1);
        let server = fake_server(move |request| match request {
            r if r == tree_request => FakeResponse::ok(
                r#"[{"type":"blob","path":"skills/pdf/SKILL.md"},{"type":"tree","path":"skills/pdf/scripts"},
                    {"type":"blob","path":"skills/pdf/scripts/a.py"},{"type":"blob","path":"skills/pdf/big.bin"}]"#,
            ),
            "/api/v4/projects/acme%2Fteam%2Fskills/repository/files/skills%2Fpdf%2Fscripts%2Fa.py/raw?ref=main" => FakeResponse::ok("print(1)"),
            "/api/v4/projects/acme%2Fteam%2Fskills/repository/files/skills%2Fpdf%2Fbig.bin/raw?ref=main" => FakeResponse::ok(&big),
            _ => FakeResponse::status(404),
        })
        .await;
        let address = parse_folder_address("https://gitlab.com/acme/team/skills/-/tree/main/skills/pdf").unwrap();
        let staging = temp_folder("gitlab-staging");
        let client = reqwest::Client::new();
        write_gitlab_folder_skill(&client, &server.base, &address, "# pdf", &staging).await.unwrap();
        assert_eq!(std::fs::read_to_string(staging.join("SKILL.md")).unwrap(), "# pdf");
        assert_eq!(std::fs::read_to_string(staging.join("scripts/a.py")).unwrap(), "print(1)");
        assert!(staging.join("big.bin").exists() == false);
        assert_eq!(server.requests().len(), 3, "one list, and one download for each file other than SKILL.md");
        let _ = std::fs::remove_dir_all(&staging);
    }

    #[tokio::test]
    async fn gives_the_error_of_gitlab_when_the_files_of_a_folder_cannot_be_listed() {
        let server = fake_server(|_| FakeResponse::status(404)).await;
        let address = parse_folder_address("https://gitlab.com/acme/skills/-/tree/main/skills/pdf").unwrap();
        let staging = temp_folder("gitlab-missing");
        let failed = write_gitlab_folder_skill(&reqwest::Client::new(), &server.base, &address, "# pdf", &staging).await;
        assert_eq!(failed.unwrap_err(), "skills_folder_not_found: acme/skills/main/skills/pdf");
        let _ = std::fs::remove_dir_all(&staging);
    }

    #[test]
    fn previews_a_skill_folder_on_this_computer() {
        let parent = temp_folder("local-preview");
        let folder = write_skill_folder(&parent, "pdf", "---\nname: pdf\n---\n# pdf");
        assert_eq!(skills_preview_local_folder(folder.display().to_string()).unwrap(), "---\nname: pdf\n---\n# pdf");
        let empty = parent.join("empty");
        std::fs::create_dir_all(&empty).unwrap();
        let no_file = skills_preview_local_folder(empty.display().to_string());
        assert_eq!(no_file.unwrap_err(), format!("skills_local_folder_no_skill_file: {}", empty.display()));
        assert_eq!(skills_preview_local_folder("pdf".into()).unwrap_err(), "skills_invalid_path: pdf");
        let _ = std::fs::remove_dir_all(&parent);
    }

    #[test]
    fn installs_a_skill_from_a_folder_on_this_computer_for_every_agent() {
        let parent = temp_folder("local-install-source");
        let folder = write_skill_folder(&parent, "pdf", "---\nname: pdf\n---\n# pdf");
        std::fs::create_dir_all(folder.join("scripts")).unwrap();
        std::fs::write(folder.join("scripts/a.py"), "print(1)").unwrap();
        std::fs::write(folder.join(ORIGIN_FILE), "{\"source\":\"x/y\",\"skill_id\":\"pdf\"}").unwrap();
        let workspace = temp_folder("local-install-workspace");
        let installed = skills_install_local_folder("workspace".into(), cwd_of(&workspace), folder.display().to_string(), vec!["claude".into(), "codex".into()]).unwrap();
        assert_eq!(installed.name, "pdf");
        assert_eq!(installed.agents, ["claude", "codex", "antigravity"]);
        assert_eq!(
            installed.origin,
            Some(SkillOrigin { source: String::new(), skill_id: "pdf".into(), folder_url: None, folder_path: Some(folder.display().to_string()) })
        );
        let target = workspace.join(".agents/skills/pdf");
        assert_eq!(std::fs::read_to_string(target.join("scripts/a.py")).unwrap(), "print(1)");
        assert!(std::fs::symlink_metadata(workspace.join(".claude/skills/pdf")).unwrap().file_type().is_symlink());
        assert!(std::fs::read_to_string(target.join(ORIGIN_FILE)).unwrap().contains("folder_path"), "the origin file is the one of the installation");
        assert!(workspace.join(".agents/skills/.pdf.installing").exists() == false);
        let _ = std::fs::remove_dir_all(&parent);
        let _ = std::fs::remove_dir_all(&workspace);
    }

    #[test]
    fn refuses_a_local_install_for_a_bad_path_no_agent_an_unknown_agent_or_an_installed_skill() {
        let parent = temp_folder("local-refuse-source");
        let folder = write_skill_folder(&parent, "pdf", "# pdf");
        let path = folder.display().to_string();
        let workspace = temp_folder("local-refuse-workspace");
        let install = |path: &str, agents: Vec<String>| skills_install_local_folder("workspace".into(), cwd_of(&workspace), path.into(), agents);
        assert_eq!(install("pdf", vec!["codex".into()]).unwrap_err(), "skills_invalid_path: pdf");
        assert_eq!(install(&path, Vec::new()).unwrap_err(), "skills_no_agent");
        assert_eq!(install(&path, vec!["cursor".into()]).unwrap_err(), "skills_unknown_agent: cursor");
        install(&path, vec!["codex".into()]).unwrap();
        assert_eq!(install(&path, vec!["codex".into()]).unwrap_err(), "skills_already_installed: pdf");
        let _ = std::fs::remove_dir_all(&parent);
        let _ = std::fs::remove_dir_all(&workspace);
    }

    #[test]
    fn leaves_nothing_behind_when_the_copy_of_a_local_folder_fails() {
        let parent = temp_folder("local-fail-source");
        let folder = write_skill_folder(&parent, "pdf", "# pdf");
        for number in 0..=MAX_FILES {
            std::fs::write(folder.join(format!("file_{number}.md")), "x").unwrap();
        }
        let workspace = temp_folder("local-fail-workspace");
        let failed = skills_install_local_folder("workspace".into(), cwd_of(&workspace), folder.display().to_string(), vec!["codex".into()]);
        assert_eq!(failed.unwrap_err(), "skills_too_many_files");
        let skills_folder = workspace.join(".agents/skills");
        assert!(std::fs::read_dir(&skills_folder).unwrap().count() == 0, "no folder and no hidden folder is left");
        let _ = std::fs::remove_dir_all(&parent);
        let _ = std::fs::remove_dir_all(&workspace);
    }

    /// Runs against GitHub: `cargo test skills_live_folder -- --ignored`. The address names a folder of a public
    /// repository, and the install gives the same files as the install of the same skill from skills.sh.
    #[tokio::test]
    #[ignore]
    async fn skills_live_folder_install_from_an_address() {
        let address = "https://github.com/anthropics/skills/tree/main/skills/pdf";
        let text = skills_preview_folder(address.into()).await.unwrap();
        assert!(text.starts_with("---"));
        let workspace = temp_folder("live-folder");
        let installed = skills_install_folder("workspace".into(), cwd_of(&workspace), address.into(), vec!["claude".into(), "codex".into()]).await.unwrap();
        assert_eq!(installed.name, "pdf");
        assert_eq!(installed.origin, Some(SkillOrigin { source: "anthropics/skills".into(), skill_id: "pdf".into(), folder_url: Some(address.into()), folder_path: None }));
        assert_eq!(installed.agents, ["claude", "codex", "antigravity"]);
        let folder = workspace.join(".agents/skills/pdf");
        assert!(folder.join("SKILL.md").exists());
        assert!(folder.join("scripts").is_dir(), "the files below the folder are downloaded");
        assert!(folder.join(ORIGIN_FILE).exists());
        let compare = || skillsCompare(
            "workspace".into(), cwd_of(&workspace), "pdf".into(), "anthropics/skills".into(), Some(address.into()), None,
        );
        assert_eq!(compare().await.map(|comparison| comparison.isSame), Ok(true));
        std::fs::write(folder.join("old-template.txt"), "leftover file").unwrap();
        assert_eq!(compare().await.map(|comparison| comparison.isSame), Ok(false));
        assert!(workspace.join(".agents/skills/.pdf.installing").exists() == false);
        let _ = std::fs::remove_dir_all(&workspace);
    }

    /// Runs against GitHub: a branch name with a slash, and the folders that GitHub does not give.
    #[tokio::test]
    #[ignore]
    async fn skills_live_folder_branch_with_a_slash_and_missing_folders() {
        let slash = "https://github.com/anthropics/skills/tree/klazuka/doc-skills/skill-creator";
        assert!(skills_preview_folder(slash.into()).await.unwrap().starts_with("---"));
        let workspace = temp_folder("live-folder-slash");
        let installed = skills_install_folder("workspace".into(), cwd_of(&workspace), slash.into(), vec!["codex".into()]).await.unwrap();
        assert_eq!(installed.name, "skill-creator");
        let _ = std::fs::remove_dir_all(&workspace);
        let missing = "https://github.com/anthropics/skills/tree/main/skills/does-not-exist";
        assert_eq!(skills_preview_folder(missing.into()).await.unwrap_err(), "skills_folder_not_found: anthropics/skills/main/skills/does-not-exist");
        let private = "https://github.com/anthropics/this-repository-does-not-exist-xyz/tree/main/skills/pdf";
        assert!(skills_preview_folder(private.into()).await.unwrap_err().starts_with("skills_folder_not_found"));
        let empty = temp_folder("live-folder-missing");
        let failed = skills_install_folder("workspace".into(), cwd_of(&empty), missing.into(), vec!["codex".into()]).await;
        assert!(failed.unwrap_err().starts_with("skills_folder_not_found"));
        assert!(empty.join(".agents/skills").exists() == false || std::fs::read_dir(empty.join(".agents/skills")).unwrap().count() == 0);
        let _ = std::fs::remove_dir_all(&empty);
    }

    /// Runs against GitHub: `cargo test skills_live_nested -- --ignored`.
    #[tokio::test]
    #[ignore]
    async fn skills_live_nested_skill_folder() {
        let client = http_client().unwrap();
        let (dir, text) = find_skill(&client, "mattpocock/skills", "grill-me").await.unwrap();
        assert_eq!(dir, "skills/productivity/grill-me");
        assert!(text.starts_with("---"));
        let workspace = temp_folder("live-nested");
        let cwd = workspace.display().to_string();
        let installed = skills_install("workspace".into(), Some(cwd), "mattpocock/skills".into(), "grill-me".into(), vec!["codex".into()]).await.unwrap();
        assert_eq!(installed.name, "grill-me");
        assert!(workspace.join(".agents/skills/grill-me/SKILL.md").exists());
        assert!(workspace.join(".agents/skills/grill-me/agents/openai.yaml").exists());
        let _ = std::fs::remove_dir_all(&workspace);
    }

    /// Runs against GitHub: the skill `vercel-react-best-practices` is in the folder `react-best-practices`.
    #[tokio::test]
    #[ignore]
    async fn skills_live_skill_with_another_folder_name() {
        let client = http_client().unwrap();
        let (dir, text) = find_skill(&client, "vercel-labs/agent-skills", "vercel-react-best-practices").await.unwrap();
        assert_eq!(dir, "skills/react-best-practices");
        assert_eq!(parse_name(&text).as_deref(), Some("vercel-react-best-practices"));
    }

    /// Runs against skills.sh and GitHub: `cargo test skills_live -- --ignored`.
    #[tokio::test]
    #[ignore]
    async fn skills_live_search_preview_and_install() {
        let results = skills_search("pdf".into()).await.unwrap();
        let found = results.iter().find(|r| r.source == "anthropics/skills" && r.skill_id == "pdf").expect("pdf in the results");
        assert!(found.installs > 0);
        let text = skills_preview(found.source.clone(), found.skill_id.clone()).await.unwrap();
        assert!(text.starts_with("---"));
        let workspace = temp_folder("live");
        let cwd = workspace.display().to_string();
        let installed = skills_install("workspace".into(), Some(cwd.clone()), found.source.clone(), found.skill_id.clone(), vec!["claude".into(), "codex".into()]).await.unwrap();
        assert_eq!(installed.origin, Some(SkillOrigin { source: "anthropics/skills".into(), skill_id: "pdf".into(), folder_url: None, folder_path: None }));
        assert!(workspace.join(".agents/skills/pdf/SKILL.md").exists());
        assert!(workspace.join(".agents/skills/pdf").join(ORIGIN_FILE).exists());
        let link = workspace.join(".claude/skills/pdf");
        assert!(std::fs::symlink_metadata(&link).unwrap().file_type().is_symlink());
        assert!(link.join("SKILL.md").exists());
        let listed = skills_list(Some(cwd.clone()));
        let pdf = listed.iter().find(|s| s.name == "pdf" && s.level == "workspace").expect("pdf is listed");
        assert_eq!(pdf.agents, ["claude", "codex", "antigravity"]);
        let again = skills_install("workspace".into(), Some(cwd), "anthropics/skills".into(), "pdf".into(), vec!["claude".into()]).await;
        assert!(again.unwrap_err().starts_with("skills_already_installed"));
        let _ = std::fs::remove_dir_all(&workspace);
    }
}
