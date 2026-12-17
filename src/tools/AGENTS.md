# AGENTS.md

This file applies to everything under `src/tools/`.

Follow the root `AGENTS.md` and `src/AGENTS.md` first.
This file adds strict rules for tool implementation.

## Tool Model

Tools are isolated modules inside a registry-driven system.

Every tool must:

- be registered in the central registry
- use shared helpers and normalized account data
- remain independent from other tools

## Hard Rules

Tools must not:

- import other tools directly
- access `localStorage` directly
- parse raw pasted JSON directly
- duplicate account parsing or normalization logic

Tools should rely on:

- centralized state
- centralized parsing
- shared helpers
- registry-provided metadata

## Tool Page Expectations

Each tool page must have:

- a shared header
- a flexible custom body

The shared header should show:

- title
- description
- world and/or tags
- optional updated date

Do not force one rigid layout across all tools.

## Account Data

Idleon account data is:

- stored in global state
- persisted centrally
- parsed once in a central layer

Inside tools:

- reuse normalized data
- use helper functions
- handle missing data gracefully

Do not:

- parse account data inside the tool
- depend on raw JSON in the UI
- introduce tool-specific storage layers unless explicitly requested

## When Adding or Editing a Tool

1. make the minimal required change
2. follow existing tool patterns
3. update the registry if metadata or routing changes
4. keep the tool isolated
5. validate with `vp check` and `vp test`

## Common Failure Modes

Avoid these mistakes:

- forgetting to register a tool
- importing one tool into another
- bypassing centralized parsing
- reading or writing `localStorage` directly
- duplicating registry metadata inside the tool
