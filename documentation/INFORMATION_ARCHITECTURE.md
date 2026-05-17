# Information Architecture

## Canonical Hierarchy
`AFT Event -> Performance Attribute -> Movement Pattern -> Exercise Category -> Exercise`

## Event Chains
- `MDL -> Max Strength -> Hip Hinge -> Deadlift Variation -> Trap Bar Deadlift`
- `HRP -> Muscular Endurance -> Horizontal Push -> Push-Up Variation -> Hand-Release Push-Up`
- `SDC -> Anaerobic Capacity -> Carry -> Loaded Carry -> Farmer Carry`
- `PLK -> Core Stability -> Anti-Rotation -> Trunk Stability Hold -> Side Plank`
- `2MR -> Aerobic Endurance -> Locomotion -> Running Endurance -> Tempo Run`

## Node Definitions
- `AFT Event`: test event in official Army AFT structure.
- `Performance Attribute`: performance capability needed for event success.
- `Movement Pattern`: mechanical pattern used to train the attribute.
- `Exercise Category`: programming bucket for scalable filtering.
- `Exercise`: canonical movement name assigned to programming.

## Source Documents
- `documentation/reference/AFT_EVENTS.md`
- `documentation/reference/AFT_ATTRIBUTE_MAPPING.md`
- `documentation/reference/AFT_SCORING_STRUCTURE.md`
- `documentation/reference/OFFICIAL_SOURCES.md`
- `documentation/MOVEMENT_PATTERN_STANDARD.md`
- `documentation/PERFORMANCE_ATTRIBUTE_STANDARD.md`
- `documentation/EXERCISE_NORMALIZATION_RULES.md`
- `documentation/EXERCISE_TAXONOMY.md`

## Architecture Rules
- Every exercise must map to at least one AFT event.
- Every exercise must declare one primary movement pattern.
- Attribute labels must match canonical terms in `documentation/PERFORMANCE_ATTRIBUTE_STANDARD.md`.
- Exercise naming must follow `documentation/EXERCISE_NORMALIZATION_RULES.md`.
- No orphan records with missing event context.
- Canonical taxonomy is authoritative; legacy terms are compatibility-only inputs.

## Taxonomy Governance
- Migration planning map: `documentation/LEGACY_MIGRATION_MAP.md`
- Terminology alias crosswalk: `documentation/TERMINOLOGY_CROSSWALK.md`
- Deprecation path: `documentation/DEPRECATION_STRATEGY.md`
- Validation gate: `documentation/TAXONOMY_VALIDATION_RULES.md`
- Migration process: `documentation/FUTURE_MIGRATION_WORKFLOW.md`
