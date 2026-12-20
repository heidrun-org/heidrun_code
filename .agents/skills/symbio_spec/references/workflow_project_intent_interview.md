# Project Intent Interview

Use a Project Intent Interview when a maintainer asks to start, resume, or extend [Project Intent](format.md#6-project-intent) in a repository that already uses Symbiospec. The interview is optional and repeatable. One confirmed principle or statement of purpose is a useful result. Use [Initialization](workflow_initialize.md) when the project needs to establish Symbiospec first.

## 1. Prepare from existing sources

Follow the shared [format check](versioning.md) and receiving repository instructions. Before writing any interview files, prepare the required checkout and follow the receiving repository’s workflow for edits, including a temporary checkout where required. Read the project overview, maintained purpose or principles, existing Project Intent, and a small set of relevant specification documents or decisions. Check the [proposal index](proposal_resolution.md#2-verify-the-active-index) for a saved interview before starting a new draft. If more than one draft might match the request, identify which draft the maintainer wants to resume before editing.

State the agreed scope, what the sources establish, what the maintainer already answered, and which question remains open. Use observed software behaviour to identify questions. Establish intent from the maintainer or confirmed project sources.

## 2. Ask one question and keep a draft

Start with one representative use. Ask “Can you walk me through one thing this project lets someone do?” Draft a short purpose statement naming who or what sends the request, where the work happens if that matters, and what comes back. When a maintained project brief already describes the use, show the relevant passage and ask for the smallest correction. Ask about founding motivation when the answer could explain a priority or help resolve an open choice.

Before asking the next question, identify which purpose statement, principle, or user-visible behaviour could change based on the answer. Follow one request through normal completion and a relevant exception when useful. For example, an operation that finishes with an error, a failure to start, and a caller whose wait ends can produce different outcomes. Discuss one outcome per turn. Leave out questions outside the agreed scope unless there is a concrete reason to revisit them. Keep purpose and principles in Project Intent. Record detailed behaviour in the relevant specification and link the decision.

Ask one substantive question per turn. For a principle, ask which of two reasonable choices the maintainer would favour. Explore exceptions in a later turn. Treat “I don’t know” as an open decision. When the maintainer asks for advice, give one recommendation and its main consequence, then show the proposed wording and ask for confirmation. Use earlier answers instead of repeating questions.

When a maintainer's phrase could lead to different project decisions, ask one focused question about what they mean before proposing a rule or presenting a trade-off. In the FastBrowser trial, “a way I control” could have meant several things. Ask “What do you want to control when the agent uses a website?” before asking about approval for each website change. The maintainer meant that the tool should carry out the requested task and report the outcome.

Once there are useful source notes or a first question, write or update a Markdown proposal under `docs/symbio_spec/proposals/`, such as `project-intent-interview.md`, and link the draft from `proposals/index.md` with its open question. Reuse an existing draft for the same interview. Follow the repository's document conventions. Keep the saved draft available to the maintainer and show the current wording on request.

Give each candidate a stable heading. Keep the maintainer's account, conclusions supported by cited project sources, and the interviewer's proposed wording distinct. Carry corrections through every affected passage. A correction that changes previously confirmed wording goes back for confirmation before replacing the current Project Intent.

Keep names and concrete examples when they explain who does what. In the FastBrowser trial, LinkedIn CLI, Twitter CLI, and WhatsApp CLI named the command-line tools the agent calls directly. A list of actions such as posting and reading messages loses that relationship.

When a claim affects the meaning of a passage, give its status at the first mention. Check the smallest relevant source or command before claiming a feature already works. Record the source or the check and result in the draft or decision record. Mark an unresolved factual claim as open. Label future behaviour as approved only after the maintainer confirms the wording and scope. Mark choices that still need a decision as open.

## 3. Pause and resume

After each substantive exchange, save the state needed to resume without the original conversation. On a stop request, stop asking questions. Exclude withdrawn material from candidate wording, approval evidence, and the proposed next question. On pause, verify the record and tell the maintainer where to find the draft. Include:

- **Scope and sources.** State the interview topic and link to the source passages or maintainer statements used. Keep enough context to identify what the maintainer said.
- **Draft and review status.** Keep the exact current candidate wording and say which passages still need review or have been deferred. Link to the exact wording and approval evidence for confirmed passages already moved into Project Intent.
- **Next unanswered question.** Save one next question when useful. If wording is awaiting confirmation, save the exact wording and the confirmation question. Mark a deferred question and the condition for returning to it if the maintainer gave one.

On resume, open the indexed draft or its supplied path. Read the current candidate wording, source notes, confirmation links, and next question. Check whether the saved question is still open and relevant to the agreed scope. Briefly summarize the saved state and continue with one question when needed. Use any answers or corrections given since the pause. Surface missing or conflicting evidence as a question for the maintainer.

## 4. Confirm and add one useful part

Show the exact wording for the candidate being reviewed. Ask the maintainer to confirm that wording or specify a correction. Apply corrections and show the revised wording before treating the passage as confirmed. Confirm one passage while other questions can remain open. Record the exact confirmed text, the maintainer's response and its scope through the [existing decision procedure](format.md#42-decisions). Reuse existing approval evidence when it covers the exact wording and scope. Capture the displayed draft and response in the record if the source cannot be linked durably.

To replace a confirmed answer, link to the earlier decision, show the exact replacement and its scope, and record the replacement and confirmation before updating the specification. To extend a confirmed passage, link to the existing decision, show the exact proposed addition, and ask the maintainer to confirm the added meaning. If the addition requires edits to the existing wording, show those edits and confirm the resulting passage before replacing the current text. In the FastBrowser trial, the interviewer could link to the confirmed principle that frequent individual tasks warrant dedicated commands and show an addition for confirmation: “Regular use of a website warrants maintaining a capability for the whole website.”

Within the authorized scope, add the confirmed passage to `docs/symbio_spec/project_intent/` or revise the existing passage. Link to the approval evidence, maintain the Project Intent index, and add links from the Symbiospec root overview and root index when creating the folder. Follow [proposal resolution](proposal_resolution.md#1-update-a-proposal-after-a-decision) to preserve review evidence, carry unresolved wording and the next question forward, and retire the active draft when nothing remains open. Putting confirmed wording in the project specification does not authorize committing or publishing the repository.

If a candidate conflicts with an approved requirement, record the conflict and the unresolved choice. Continue following the approved requirement. Use [Update](workflow_update.md#use-project-intent-for-an-open-choice) and the existing decision workflow for any change to the requirement.

## 5. Confirm completion and publish

Show what the maintainer confirmed, what was deferred, and which approved changes still need implementation. Ask “Does this summary complete the agreed Project Intent Interview scope?” If a reply could also mean “continue,” clarify the reply before recording completion. Record the explicit approval and its scope. One confirmed purpose statement or principle can complete the agreed scope.

Record confirmation of wording, approval of repository changes, and publication status separately. When authorized to publish, include the outcome and the update or retirement of the active proposal in the same repository change. Preserve a durable link to the original draft where it supports the decision or review history. Point the tracking issue to the published result. Track approved implementation work using the [existing decision and proposal procedure](proposal_resolution.md#1-update-a-proposal-after-a-decision) and verify the issue links. If the maintainer requested a tracking issue, verify that it exists and is linked to the requested parent before reporting the handoff complete.

## 6. Verify the result

Check that the proposal index leads to any remaining draft and that a fresh reader can recover the confirmation status and next question. Check that the project index leads to the confirmed passage and that the approval evidence supports the exact wording and scope.

In the next practical pilot, give a contributor or agent who did not attend the interview the project sources and one real open project choice. Ask them to find the project purpose and approved requirements, explain which behaviour is planned, and state what still needs judgment. Record whether they could do each of these, the reasoning they used for the open choice, and any gap the trial exposed. Record implementation approval only if it is separately given.

## Example interview and handoff

The following example uses a service that runs reports.

- **Opening.** Ask “Can you walk me through one report request?” The answer leads to this candidate purpose: “Analysts request a report from their client. A worker runs the report inside the reporting service and returns the result to the client.” The worker’s location matters because it determines where the data is accessed. The founding story would matter if it explained a current priority. Who distributes the worker configuration is outside this interview because the decision depends only on which reports the configuration allows.
- **Uncertainty.** Ask “Should the worker keep running when the caller’s wait ends?” If the maintainer says “I don’t know,” leave the choice open. If the maintainer later asks for advice, recommend letting an accepted report finish so a retry does not have to restart the work. On that turn, ask only whether to confirm “An accepted report continues after the caller’s wait ends.”
- **Pause and resume.** If the maintainer says “Stop and forget my last answer” after the topic changes to retries, remove the withdrawn answer and any wording that depends on it. Save the agreed scope, link to the confirmed purpose and its decision, and keep the exact unconfirmed wording about the worker only if it still needs review. A saved next question could be “Can the worker tell when the caller’s wait ends?” if the answer could still change the outcome. A fresh reader follows the proposal index to the draft, reads the linked confirmation, checks the question is still relevant, and asks it on return.
- **Evidence and replacement.** Suppose a source check shows that the client stops waiting after one minute and sends no deadline to the worker. Record the source and result as observed behaviour. Once explicitly approved, record passing a deadline to the worker as future behaviour. Keep retry handling open. If the maintainer later changes the deadline policy, link to the earlier decision, show “An accepted report continues when the caller’s deadline expires,” and confirm that the replacement applies to accepted reports. Record the new approval and the earlier decision it replaces.
- **Completion.** Summarize the confirmed purpose and deadline policy, defer retry handling to a later interview, and identify sending the deadline as implementation work. Ask whether this completes the agreed scope. Record an explicit reply such as “Yes, the interview is complete for report requests and deadlines.” The completion record links to the published Project Intent, the specification and decision for the deadline, the implementation issue, and the historical proposal. If retry handling remains an active question, keep its draft and index entry. If it is outside the scope of any current proposal, retire the active draft when publishing.
