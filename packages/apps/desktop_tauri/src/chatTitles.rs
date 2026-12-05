//! Observes saved coding chat titles without sending a command to any chat.
#![allow(non_snake_case, non_upper_case_globals)]

use serde::Serialize;
use serde_json::Value;
use std::collections::{HashMap, HashSet};
use std::fs::{self, File};
use std::io::{BufRead, BufReader, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::sync::Mutex;
use std::time::SystemTime;
use tauri::{AppHandle, Emitter, State};

use crate::file_watch::FileWatcher;

const titleFilesChanged: &str = "chat-title-files-changed";

#[derive(Clone, Copy)]
enum TitleSource {
    Codex,
    Claude,
}

/// Reads only new, complete lines after the first visit to a file.
#[derive(Default)]
struct TitleFile {
    position: u64,
    created: Option<SystemTime>,
    titles: HashMap<String, String>,
    generated: HashMap<String, String>,
}

impl TitleFile {
    fn update(&mut self, path: &Path, source: TitleSource) -> std::io::Result<()> {
        let file = File::open(path)?;
        let metadata = file.metadata()?;
        let created = metadata.created().ok();
        if metadata.len() < self.position || created != self.created {
            *self = Self { created, ..Default::default() };
        }
        let mut reader = BufReader::new(file);
        reader.seek(SeekFrom::Start(self.position))?;
        let mut line = Vec::new();
        loop {
            line.clear();
            let bytes = reader.read_until(b'\n', &mut line)?;
            if line.last() != Some(&b'\n') {
                break;
            }
            self.position += bytes as u64;
            if let Some((identifier, title, isGenerated)) = titleRecord(&line, source) {
                let titles = if isGenerated { &mut self.generated } else { &mut self.titles };
                if title.is_empty() {
                    titles.remove(&identifier);
                } else {
                    titles.insert(identifier, title);
                }
            }
        }
        Ok(())
    }
}

/// A terminal line unrelated to naming does not need to be parsed as JSON.
fn titleRecord(line: &[u8], source: TitleSource) -> Option<(String, String, bool)> {
    let text = std::str::from_utf8(line).ok()?;
    let (identifierKey, titleKey, isGenerated, record) = match source {
        TitleSource::Codex if text.contains("thread_name") => {
            ("id", "thread_name", false, serde_json::from_str::<Value>(text).ok()?)
        }
        TitleSource::Claude if text.contains("custom-title") || text.contains("ai-title") => {
            let record: Value = serde_json::from_str(text).ok()?;
            match record.get("type")?.as_str()? {
                "custom-title" => ("sessionId", "customTitle", false, record),
                "ai-title" => ("sessionId", "aiTitle", true, record),
                _ => return None,
            }
        }
        _ => return None,
    };
    Some((
        record.get(identifierKey)?.as_str()?.to_owned(),
        record.get(titleKey)?.as_str()?.trim().to_owned(),
        isGenerated,
    ))
}

#[derive(Default, Serialize)]
pub struct ChatTitles {
    codex: HashMap<String, String>,
    claude: HashMap<String, String>,
}

#[derive(Default)]
pub struct ChatTitleState(Mutex<ChatTitleObserver>);

#[derive(Default)]
struct ChatTitleObserver {
    files: HashMap<PathBuf, TitleFile>,
    claudePaths: HashMap<String, PathBuf>,
    watched: HashSet<PathBuf>,
    watcher: Option<FileWatcher>,
}

impl ChatTitleObserver {
    fn claudePaths(&mut self, projects: &Path, identifiers: &[String]) {
        self.claudePaths
            .retain(|identifier, path| identifiers.contains(identifier) && path.is_file());
        let missing: Vec<_> = identifiers
            .iter()
            .filter(|identifier| {
                identifier.is_empty() == false
                    && identifier.len() <= 64
                    && identifier.bytes().all(|byte| byte.is_ascii_alphanumeric() || byte == b'-')
                    && self.claudePaths.contains_key(*identifier) == false
            })
            .collect();
        if missing.is_empty() {
            return;
        }
        let folders: Vec<_> = fs::read_dir(projects)
            .into_iter()
            .flatten()
            .flatten()
            .map(|entry| entry.path())
            .collect();
        for identifier in missing {
            if let Some(path) = folders
                .iter()
                .map(|folder| folder.join(format!("{identifier}.jsonl")))
                .find(|path| path.is_file())
            {
                self.claudePaths.insert(identifier.clone(), path);
            }
        }
    }

    fn read(
        &mut self,
        index: &Path,
        projects: &Path,
        codex: &[String],
        claude: &[String],
    ) -> ChatTitles {
        self.claudePaths(projects, claude);
        let mut paths: HashSet<_> = self.claudePaths.values().cloned().collect();
        if codex.is_empty() == false && index.is_file() {
            paths.insert(index.to_path_buf());
        }
        self.files.retain(|path, _| paths.contains(path));
        let mut titles = ChatTitles::default();
        for path in paths {
            let source = if path == index { TitleSource::Codex } else { TitleSource::Claude };
            let file = self.files.entry(path.clone()).or_default();
            if file.update(&path, source).is_err() {
                continue;
            }
            match source {
                TitleSource::Codex => {
                    for identifier in codex {
                        if let Some(title) = file.titles.get(identifier) {
                            titles.codex.insert(identifier.clone(), title.clone());
                        }
                    }
                }
                TitleSource::Claude => {
                    if let Some(identifier) = path.file_stem().and_then(|name| name.to_str()) {
                        if let Some(title) =
                            file.titles.get(identifier).or_else(|| file.generated.get(identifier))
                        {
                            titles.claude.insert(identifier.to_string(), title.clone());
                        }
                    }
                }
            }
        }
        titles
    }

    fn syncWatches(&mut self, app: AppHandle) {
        if self.files.is_empty() == false && self.watcher.is_none() {
            self.watcher = FileWatcher::new(move |_| {
                let _ = app.emit(titleFilesChanged, ());
            })
            .ok();
        }
        let Some(watcher) = self.watcher.as_mut() else {
            return;
        };
        self.watched.retain(|path| {
            if self.files.contains_key(path) {
                return true;
            }
            watcher.unwatch(&path.to_string_lossy());
            false
        });
        for path in self.files.keys() {
            if self.watched.contains(path) == false
                && watcher.watch(&path.to_string_lossy(), path.clone()).is_ok()
            {
                self.watched.insert(path.clone());
            }
        }
    }
}

/// Returns titles keyed by native chat identifier and observes the active files for subsequent changes.
#[tauri::command(async)]
pub fn chatTitles(
    app: AppHandle,
    state: State<'_, ChatTitleState>,
    codex: Vec<String>,
    claude: Vec<String>,
) -> ChatTitles {
    let mut observer = state.0.lock().unwrap_or_else(|error| error.into_inner());
    let titles = observer.read(
        &crate::usage::codex_home().join("session_index.jsonl"),
        &crate::claude::claude_dir().join("projects"),
        &codex,
        &claude,
    );
    observer.syncWatches(app);
    titles
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Write;

    #[test]
    fn reads_renames_for_the_requested_chats_and_retries_partial_lines() {
        let folder = tempfile::tempdir().unwrap();
        let index = folder.path().join("session_index.jsonl");
        let project = folder.path().join("project");
        fs::create_dir(&project).unwrap();
        let session = project.join("claude-id.jsonl");
        fs::write(&index, "{\"id\":\"codex-id\",\"thread_name\":\"First name\"}\n{\"id\":\"other\",\"thread_name\":\"Other chat\"}\n").unwrap();
        fs::write(
            &session,
            "{\"type\":\"ai-title\",\"sessionId\":\"claude-id\",\"aiTitle\":\"Initial title\"}\n",
        )
        .unwrap();
        let mut observer = ChatTitleObserver::default();
        let codex = ["codex-id".to_owned()];
        let claude = ["claude-id".to_owned()];
        let first = observer.read(&index, folder.path(), &codex, &claude);
        assert_eq!(first.codex, HashMap::from([("codex-id".into(), "First name".into())]));
        assert_eq!(first.claude["claude-id"], "Initial title");

        let mut indexWriter = fs::OpenOptions::new().append(true).open(&index).unwrap();
        write!(indexWriter, "{{\"id\":\"codex-id\",\"thread_name\":\"New name\"}}").unwrap();
        let partial = observer.read(&index, folder.path(), &codex, &claude);
        assert_eq!(partial.codex["codex-id"], "First name");
        writeln!(indexWriter).unwrap();
        let mut sessionWriter = fs::OpenOptions::new().append(true).open(&session).unwrap();
        writeln!(
            sessionWriter,
            "{}",
            r#"{"type":"custom-title","sessionId":"claude-id","customTitle":"New Claude title"}"#
        )
        .unwrap();
        writeln!(
            sessionWriter,
            "{}",
            r#"{"type":"ai-title","sessionId":"claude-id","aiTitle":"Later generated title"}"#
        )
        .unwrap();
        let renamed = observer.read(&index, folder.path(), &codex, &claude);
        assert_eq!(renamed.codex["codex-id"], "New name");
        assert_eq!(renamed.claude["claude-id"], "New Claude title");
        assert!(observer.read(&index, folder.path(), &[], &[]).codex.is_empty());
        assert!(observer.files.is_empty());
    }
}
