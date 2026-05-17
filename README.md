# AFT Fitness Planner

## Phase
- Current phase: `Phase 2B - Operational UX + Exercise Expansion`
- Priority: `Usable runtime training explorer`

## Mission
- Help Soldiers train directly for AFT event demands.
- Keep exercise discovery practical, equipment-aware, and field-usable.
- Maintain a lightweight, beginner-friendly frontend architecture.

## Runtime Architecture
- Canonical data source: `src/data/exercises.json`
- Data loader: `src/js/data-loader.js`
- Filtering engine: `src/js/filters.js`
- Dynamic rendering: `src/js/render.js`
- Detail panel: `src/js/details.js`
- Runtime orchestration: `src/js/app.js`

## Phase 2B Capabilities
- Expanded canonical exercise catalog (operational coverage across AFT events).
- Event navigation for `MDL`, `HRP`, `SDC`, `PLK`, `2MR`.
- Operational filters:
  - AFT Event
  - Movement Pattern
  - Equipment
  - Difficulty
  - Performance Attribute
- Quick filter actions:
  - Bodyweight Only
  - Limited Equipment
  - Beginner Friendly
  - MDL / SDC / HRP Focus
  - Core Stability
  - Grip Strength

## Equipment-Aware + Field-Expedient Philosophy
- Supports both gym and constrained environments.
- Includes bodyweight, ruck, sandbag, ammo-can, towel, and minimal-equipment options.
- Keeps exercise selection practical for motor pool and field PT contexts.

## Documentation
- Phase 2A implementation: `documentation/PHASE_2A_IMPLEMENTATION.md`
- Phase 2B dataset policy: `documentation/PHASE_2B_DATASET_EXPANSION.md`
