# Codex Rules

## Purpose
Protect architecture quality during development.

## Non-Negotiable Rules
- Phase 1 is architecture only.
- No backend/API/database/auth work.
- No new framework adoption.
- No UI redesign unless explicitly requested.

## Scope Control Rules
- Build structure before adding features.
- Reuse existing files and patterns first.
- Add one change per documented objective.
- Reject features that bypass architecture docs.

## Simplicity Rules
- Prefer plain HTML/CSS/JS patterns.
- Keep module boundaries obvious.
- Keep file names descriptive and consistent.
- Minimize dependencies.

## Maintainability Rules
- Update documentation when structure changes.
- Keep one source of truth per standard.
- Avoid duplicate mappings across files.
- Use predictable folder placement for new files.

## Change Gate
Before merging work, verify:
1. Does it support Soldier AFT outcomes?
2. Does it follow current phase scope?
3. Is architecture documentation still accurate?
4. Is there a simpler way to do it?
