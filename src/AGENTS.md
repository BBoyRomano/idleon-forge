# AGENTS.md

This file applies to everything under `src/`.

Follow the root `AGENTS.md` first. This file adds implementation rules for app code.

## Source Structure

Use and preserve these directories:

- `app/`
- `pages/`
- `tools/`
- `components/`
- `store/`
- `data/`
- `lib/`

Guidelines:

- keep responsibilities clear
- match existing naming patterns
- do not reorganize folders without strong reason

## Implementation Principles

- prefer explicit code over abstraction
- prefer modifying existing code over creating parallel systems
- prefer local, predictable logic over magic or hidden conventions
- keep behavior stable unless intentionally changing it

## UI Rules

- single fixed dark forge-inspired theme
- no theme switching
- clean, readable, lightly stylized UI
- use metadata consistently between overview cards and entry headers

The overview page must support:

- search
- world filter
- sorting by latest updated by default

## State and Data

- use centralized state and helpers
- keep parsing and normalization centralized
- pass normalized data down instead of re-deriving it in multiple places
- avoid duplicating derived logic across pages or components

## Error Handling

Do:

- validate user input
- handle invalid or partial data safely
- use fallbacks for undefined or invalid values
- show useful empty or error states

Do not:

- throw uncaught errors from user input
- assume data always exists
- let malformed data crash the UI

Prefer partial rendering over total failure.

## Change Safety

- follow existing patterns before introducing new ones
- keep changes small and focused
- avoid broad refactors without a clear benefit
