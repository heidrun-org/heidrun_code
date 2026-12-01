# Appearance across platforms and renderers

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Platform Support](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Scope of desktop styling, shared mobile status, and renderer constraints.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Desktop, mobile, and native appearance

The shared web styling rules apply to the desktop window. Heidrun Code Mobile keeps its own layout and uses the shared coding agent status colors. The native macOS status item also has its own rendering; its applicable labels, colors, and motion follow the [status dot architecture](../../architecture/status_dot.md). The public website and experiments have their own appearance.

## 2. Desktop renderer constraints

The desktop renderer’s shared scroll bar appearance relies on its custom scroll bar rules. Browser properties that replace those rules can change the appearance. The outer window uses the normal window edge without a reserved scroll bar strip. Terminal and image-generation pipelines require ready-to-use colors for their content. The [engineering guide](../../architecture/web_styling.md#2-implementation-and-exceptions) describes the renderer constraints and exceptions.
