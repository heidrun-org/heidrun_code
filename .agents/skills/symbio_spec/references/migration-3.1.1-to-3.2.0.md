# Symbiospec format conversion from 3.1.1 to 3.2.0

## 1. Forward conversion

Read the [3.1.1 definition](format-v3.1.1.md) and the [3.2.0 definition](format-v3.2.0.md). Follow the [shared migration procedure](versioning.md#4-prepare-and-apply-migration), including inventory, proposal inspection, a verified snapshot, the interruption marker, and atomic version replacement.

Project Intent is optional. This migration creates no Project Intent folder, navigation, product statements, or approvals. If the project already uses `project_intent/` for custom material, preserve the material and its links. Report any differences from [the Project Intent definition](format-v3.2.0.md#6-project-intent) and confirm sources and approval before adopting the material as Project Intent in a separate authorized update.

Verify the existing inventory and all content bytes, including decisions, approvals, coverage, drafts, indexes, and local changes. There are no obsolete content paths or required link replacements. After verification, change only the version field in `format-version.md` from `3.1.1` to `3.2.0` and retain the other metadata. Verify the saved version, inventory, and bytes before removing the interruption marker.

## 2. Reverse conversion and limits

On a separate verification copy without Project Intent created or adopted under `3.2.0`, change only the version field back to `3.1.1`. Verify the recovered inventory and bytes against the source snapshot. Pre-existing custom material preserved by the forward conversion can remain in place.

If Project Intent has been created or adopted under `3.2.0`, stop reverse conversion before changing any files. Format `3.1.1` gives the folder no defined role in the specification or in guiding open choices. Retain the content and its references under `3.2.0` unless the maintainer separately authorizes a preservation plan. If adoption status is unclear, stop before changing the version and confirm the status.

## 3. Verification

Exercise a disposable `3.1.1` folder with a linked approved requirement, decision, and unresolved proposal. Verify the forward inventory and byte comparison, the absence of newly created Project Intent content, and the exact recovery of the original data on a separate verification copy. Exercise a second folder with pre-existing custom material at `project_intent/` and verify that migration preserves the material without adopting it. Verify that reverse conversion stops with no file changes after the project adopts Project Intent. Verify that an interruption marker blocks normal work even after the version has changed.
