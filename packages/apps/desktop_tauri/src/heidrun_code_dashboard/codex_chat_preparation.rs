//! Creates the chat of a new Codex pane on the shared Codex server, before the pane starts `codex resume <identifier>`, so
//! that Herdr gives the pane its chat identifier at once. The live test is in
//! https://github.com/heidrun-org/heidrun_code/issues/968#issuecomment-6516752765.

#![allow(non_snake_case, non_upper_case_globals)]

use std::path::Path;
use std::process::Stdio;
use std::time::Duration;

use coding_agent_cli::AgentShell;
use serde_json::{json, Value};
use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::process::{ChildStdin, ChildStdout};

use super::codex_connection::{shared_server_socket_path, CodexConnection, CHAT_PREPARATION_METHODS, MAXIMUM_MESSAGE_BYTES};

/// The longest wait for the shared Codex server before trying a temporary process.
pub const PREPARATION_TIMEOUT: Duration = Duration::from_secs(3);

/// The time allowed to start the temporary process, create the chat, and save its name.
const temporaryPreparationTimeout: Duration = Duration::from_secs(4);

/// Creates a chat with `thread/start` and names it with `thread/name/set`. The name saves the empty chat, so that
/// `codex resume` finds it. Gives the chat identifier, or null if neither preparation path can supply it.
#[tauri::command]
pub async fn codex_prepare_chat(cwd: String, name: String, model: Option<String>) -> Option<String> {
    let socket_path = shared_server_socket_path();
    let started = std::time::Instant::now();
    let result = CodexChatPreparation::prepareWithFallback(&socket_path, &cwd, &name, model.as_deref()).await;
    if let Err(error) = &result {
        eprintln!(
            "Heidrun Code: the chat of the new Codex pane was not prepared after {:?}: {error}",
            started.elapsed()
        );
    }
    result.ok()
}

/// Creates and names a chat on the server of `socket_path`, within `timeout`.
#[cfg(test)]
pub async fn prepare_chat(
    socket_path: &Path,
    cwd: &str,
    name: &str,
    model: Option<&str>,
    timeout: Duration,
) -> Result<String, String> {
	CodexChatPreparation::new(cwd, name, model)?
		.prepareOnSharedServer(socket_path, timeout)
		.await
		.map_err(|(message, _)| message)
}

/// The folder, model, and initial name of a Codex chat to prepare.
struct CodexChatPreparation<'a> {
	/// Parameters for the server to start the chat.
	startParameters: Value,
	/// Initial name that asks the server to save the empty chat.
	name: &'a str,
}

impl<'a> CodexChatPreparation<'a> {
	/// Prepares one chat with the shared server, or a temporary process if the server could not start it.
	async fn prepareWithFallback(
		socketPath: &Path,
		folder: &str,
		name: &'a str,
		model: Option<&str>,
	) -> Result<String, String> {
		let preparation = Self::new(folder, name, model)?;
		let sharedError = match preparation.prepareOnSharedServer(socketPath, PREPARATION_TIMEOUT).await {
			Ok(identifier) => return Ok(identifier),
			Err((error, true)) => return Err(error),
			Err((error, false)) => error,
		};
		preparation.prepareInTemporaryProcess().await.map_err(|error| {
			format!("Shared Codex server: {sharedError}. Temporary Codex process: {error}")
		})
	}

	/// Validates the working folder and builds the parameters shared by both preparation paths.
	fn new(folder: &str, name: &'a str, model: Option<&str>) -> Result<Self, String> {
		if folder.is_empty() {
			return Err("The folder of the chat is empty".into());
		}
		let mut startParameters = json!({ "cwd": expand_home(folder) });
		if let Some(model) = model.filter(|model| model.is_empty() == false) {
			startParameters["model"] = json!(model);
		}
		let name = name.trim();
		Ok(Self {
			startParameters,
			name: if name.is_empty() { "Codex" } else { name },
		})
	}

	/// Connects to the shared server and prepares the chat within the deadline.
	/// The error includes whether naming began, since the chat may already be saved at that point.
	async fn prepareOnSharedServer(&self, socketPath: &Path, timeout: Duration) -> Result<String, (String, bool)> {
		let mut didSendName = false;
		let result = tokio::time::timeout(timeout, async {
			let mut connection = CodexConnection::open(socketPath, CHAT_PREPARATION_METHODS).await?;
			let startedChat = connection.request("thread/start", self.startParameters.clone()).await?;
			let identifier = Self::_chatIdentifier(&startedChat)?;
			didSendName = true;
			connection.request("thread/name/set", self._nameParameters(identifier)).await?;
			Ok(identifier.to_string())
		}).await;
		result.unwrap_or_else(|_| Err(format!("The shared Codex server did not answer in {timeout:?}")))
			.map_err(|error| (error, didSendName))
	}

	/// Starts a temporary server using standard input and output, then closes its input after the chat is saved.
	async fn prepareInTemporaryProcess(&self) -> Result<String, String> {
		let shell = AgentShell::login();
		let mut childProcess = shell.command("exec codex app-server --listen stdio:// -c analytics.enabled=false", &[])
			.stdin(Stdio::piped())
			.stdout(Stdio::piped())
			.stderr(Stdio::null())
			.spawn()
			.map_err(|error| error.to_string())?;
		let mut input = childProcess.stdin.take().ok_or("Codex input is not available")?;
		let mut output = BufReader::new(childProcess.stdout.take().ok_or("Codex output is not available")?);
		let result = tokio::time::timeout(temporaryPreparationTimeout, async {
			Self::_request(&mut input, &mut output, 0, "initialize", json!({
				"clientInfo": { "name": "heidrun_code", "version": env!("CARGO_PKG_VERSION") },
			})).await?;
			input.write_all(b"{\"method\":\"initialized\"}\n").await.map_err(|error| error.to_string())?;
			let startedChat = Self::_request(&mut input, &mut output, 1, "thread/start", self.startParameters.clone())
				.await?;
			let identifier = Self::_chatIdentifier(&startedChat)?;
			Self::_request(&mut input, &mut output, 2, "thread/name/set", self._nameParameters(identifier)).await?;
			Ok(identifier.to_string())
		}).await;
		drop(input);
		drop(output);
		// EOF lets the temporary server exit without delaying the launch of the pane.
		tokio::spawn(async move {
			let _ = tokio::time::timeout(Duration::from_secs(2), childProcess.wait()).await;
		});
		result.unwrap_or_else(|_| Err(format!("Codex did not answer in {temporaryPreparationTimeout:?}")))
	}

	/// Reads the identifier from a thread/start reply after checking that it can be passed to Codex resume.
	fn _chatIdentifier(startedChat: &Value) -> Result<&str, String> {
		startedChat.pointer("/thread/id")
			.and_then(Value::as_str)
			.filter(|identifier| is_safe_identifier(identifier))
			.ok_or_else(|| "thread/start: the answer has no valid chat identifier".into())
	}

	/// Builds the request to give the chat its initial name and make it resumable.
	fn _nameParameters(&self, identifier: &str) -> Value {
		json!({ "threadId": identifier, "name": self.name })
	}

	/// Sends one request to the temporary process and reads the matching reply, skipping notifications.
	async fn _request(
		input: &mut ChildStdin,
		output: &mut BufReader<ChildStdout>,
		identifier: u64,
		method: &str,
		parameters: Value,
	) -> Result<Value, String> {
		let request = json!({ "id": identifier, "method": method, "params": parameters });
		input.write_all(format!("{request}\n").as_bytes()).await.map_err(|error| error.to_string())?;
		let mut line = String::new();
		loop {
			line.clear();
			let length = (&mut *output).take(MAXIMUM_MESSAGE_BYTES as u64).read_line(&mut line).await
				.map_err(|error| error.to_string())?;
			if length == 0 {
				return Err(format!("{method}: Codex closed its output"));
			}
			if line.ends_with('\n') == false {
				return Err(format!("{method}: incomplete or oversized Codex reply"));
			}
			let reply: Value = serde_json::from_str(&line).map_err(|error| format!("{method}: {error}"))?;
			if reply.get("id").and_then(Value::as_u64) != Some(identifier) || reply.get("method").is_some() {
				continue;
			}
			if let Some(error) = reply.get("error") {
				let message = error.get("message").and_then(Value::as_str).unwrap_or("Codex request failed");
				return Err(format!("{method}: {message}"));
			}
			return Ok(reply.get("result").cloned().unwrap_or(Value::Null));
		}
	}
}

/// The folder with a starting `~` replaced by the home folder: Codex does not expand it.
fn expand_home(cwd: &str) -> String {
    let Some(home) = dirs::home_dir() else {
        return cwd.to_string();
    };
    if cwd == "~" {
        return home.display().to_string();
    }
    match cwd.strip_prefix("~/") {
        Some(rest) => home.join(rest).display().to_string(),
        None => cwd.to_string(),
    }
}

/// True when the identifier can go on the command line of a shell: letters, digits, and `-` only, as in a UUID.
fn is_safe_identifier(identifier: &str) -> bool {
    identifier.is_empty() == false
        && identifier
            .chars()
            .all(|character| character.is_ascii_alphanumeric() || character == '-')
}

#[cfg(test)]
mod tests {
    use super::super::codex_connection::fake_server;
    use super::*;

	#[tokio::test]
	async fn doesNotCreateAnotherChatAfterSendingTheName() {
		let (socketPath, requests) = fake_server::start("prepare_name_error", |method, _| match method {
			"thread/start" => Ok(json!({ "thread": { "id": "abc-1" } })),
			_ => Err("name refused".into()),
		});
		let error = CodexChatPreparation::prepareWithFallback(&socketPath, "/work", "Tab", None)
			.await.unwrap_err();
		assert_eq!(error, "thread/name/set: name refused");
		assert_eq!(requests.lock().unwrap().len(), 4);
	}

	/// Runs against the real Codex installation. It creates a disposable chat and sends no prompt.
	#[tokio::test]
	#[ignore]
	async fn liveTemporaryCodexPreparationSavesAChatTheSharedServerCanRead() {
		use super::super::codex_connection::READ_ONLY_METHODS;
		let folder = tempfile::tempdir().unwrap();
		let name = "Heidrun Code temporary preparation live test";
		let identifier = CodexChatPreparation::prepareWithFallback(
			&folder.path().join("missing.sock"),
			folder.path().to_str().unwrap(),
			name,
			None,
		).await.unwrap();
		let mut connection = CodexConnection::open(&shared_server_socket_path(), READ_ONLY_METHODS).await.unwrap();
		let result = connection.request("thread/read", json!({
			"threadId": identifier, "includeTurns": false,
		})).await.unwrap();
		assert_eq!(result.pointer("/thread/name").and_then(Value::as_str), Some(name));
		println!("The shared Codex server read the chat {identifier} named {name:?}");
	}

    #[tokio::test]
    async fn a_chat_is_started_in_the_folder_with_the_model_then_named() {
        let (socket_path, requests) = fake_server::start("prepare", |method, _| match method {
            "thread/start" => Ok(json!({ "thread": { "id": "01a18b90-ca10-7083-b5e0-1bd76b17f8d8" } })),
            "thread/name/set" => Ok(json!({})),
            _ => Err("unexpected".into()),
        });
        let identifier = prepare_chat(
            &socket_path,
            "/work",
            "My tab",
            Some("gpt-6.1-sol"),
            PREPARATION_TIMEOUT,
        )
        .await
        .unwrap();
        assert_eq!(identifier, "01a18b90-ca10-7083-b5e0-1bd76b17f8d8");
        let requests = requests.lock().unwrap().clone();
        assert_eq!(
            requests[2],
            (
                "thread/start".to_string(),
                json!({ "cwd": "/work", "model": "gpt-6.1-sol" })
            )
        );
        assert_eq!(
            requests[3],
            (
                "thread/name/set".to_string(),
                json!({ "threadId": identifier, "name": "My tab" })
            )
        );
        assert_eq!(requests.len(), 4);
    }

    #[tokio::test]
    async fn without_a_model_and_a_name_the_chat_has_the_default_model_and_the_name_codex() {
        let (socket_path, requests) = fake_server::start("prepare_default", |method, _| match method {
            "thread/start" => Ok(json!({ "thread": { "id": "abc-1" } })),
            _ => Ok(json!({})),
        });
        prepare_chat(&socket_path, "/work", "  ", None, PREPARATION_TIMEOUT)
            .await
            .unwrap();
        let requests = requests.lock().unwrap().clone();
        assert_eq!(requests[2].1, json!({ "cwd": "/work" }));
        assert_eq!(requests[3].1["name"], json!("Codex"));
    }

    #[test]
    fn a_folder_that_starts_with_a_tilde_is_in_the_home_folder() {
        let home = dirs::home_dir().unwrap();
        assert_eq!(expand_home("~/work"), home.join("work").display().to_string());
        assert_eq!(expand_home("~"), home.display().to_string());
        assert_eq!(expand_home("/work/~"), "/work/~");
    }

    #[tokio::test]
    async fn an_identifier_that_a_shell_could_misread_is_refused() {
        let (socket_path, _) = fake_server::start("prepare_unsafe", |method, _| match method {
            "thread/start" => Ok(json!({ "thread": { "id": "x'; rm -rf ~" } })),
            _ => Ok(json!({})),
        });
        assert!(prepare_chat(&socket_path, "/work", "tab", None, PREPARATION_TIMEOUT)
            .await
            .is_err());
    }

    #[tokio::test]
    async fn a_missing_server_or_an_error_gives_no_identifier() {
        let path = std::env::temp_dir().join(format!("heidrun_code_dashboard_prepare_missing_{}.sock", std::process::id()));
        assert!(prepare_chat(&path, "/work", "tab", None, PREPARATION_TIMEOUT)
            .await
            .is_err());
        let (socket_path, _) = fake_server::start("prepare_error", |_, _| Err("refused".into()));
        assert!(prepare_chat(&socket_path, "/work", "tab", None, PREPARATION_TIMEOUT)
            .await
            .is_err());
    }

    #[tokio::test]
    async fn a_server_that_does_not_answer_stops_after_the_timeout() {
        // A socket path has at most 104 bytes on macOS: the folder `/tmp` is shorter than the temporary folder of the system.
        let folder = std::path::Path::new("/tmp").join(format!("heidrun_code_dashboard_prepare_silent_{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&folder);
        std::fs::create_dir_all(&folder).unwrap();
        let socket_path = folder.join("silent.sock");
        let listener = tokio::net::UnixListener::bind(&socket_path).unwrap();
        tokio::spawn(async move {
            let mut streams = Vec::new();
            while let Ok((stream, _)) = listener.accept().await {
                streams.push(stream);
            }
        });
        let started = std::time::Instant::now();
        let error = prepare_chat(&socket_path, "/work", "tab", None, Duration::from_millis(200))
            .await
            .unwrap_err();
        assert!(error.contains("did not answer"));
        assert!(started.elapsed() < Duration::from_secs(2));
    }
}
