# Project Structure

## Purpose
Define a simple folder layout that scales without changing the app architecture.

## Top-Level Structure
```text
AFT-Fitness-Planner/
├─ README.md
├─ documentation/
│  ├─ PROJECT_STRUCTURE.md
│  ├─ USER_FLOW.md
│  ├─ INFORMATION_ARCHITECTURE.md
│  ├─ EXERCISE_CLASSIFICATION_STANDARD.md
│  ├─ AFT_ATTRIBUTE_FRAMEWORK.md
│  └─ CODEX_RULES.md
├─ data/
├─ assets/
├─ styles/
├─ scripts/
├─ future/
│  ├─ phase-2/
│  ├─ experiments/
│  └─ archive/
├─ src/
│  ├─ data/
│  ├─ assets/
│  ├─ css/
│  └─ js/
└─ index.html
```

## Folder Roles
- `documentation/`: architecture and planning documents.
- `data/`: future canonical data files for standards and mappings.
- `assets/`: shared media files (images/icons) outside app code.
- `styles/`: future global style files if app grows beyond single-page structure.
- `scripts/`: future utility scripts for data checks and validation.
- `future/`: controlled expansion area; no active feature code in Phase 1.
- `src/`: current runnable web app foundation.

## Phase 1 Rule
- Keep `src/` functional.
- Add architecture around the app before changing app behavior.
