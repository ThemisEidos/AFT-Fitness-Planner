# Exercise Taxonomy

## Canonical Hierarchy
`AFT Event -> Performance Attribute -> Movement Pattern -> Exercise Category -> Exercise`

## Layer Definitions
- `AFT Event`: Official AFT tested event (`MDL`, `SPT`, `HRP`, `SDC`, `PLK`, `2MR`).
- `Performance Attribute`: Capability that drives event success.
- `Movement Pattern`: Primary mechanical pattern used in training.
- `Exercise Category`: Programming bucket for scalable filtering.
- `Exercise`: Canonical movement name.

## Canonical Example Mappings
1. `SDC -> Anaerobic Capacity -> Carry -> Loaded Carry -> Farmer Carry`
2. `MDL -> Max Strength -> Hip Hinge -> Deadlift Variation -> Trap Bar Deadlift`
3. `HRP -> Muscular Endurance -> Horizontal Push -> Push-Up Variation -> Hand-Release Push-Up`
4. `SPT -> Explosive Power -> Power Development -> Throwing Power -> Medicine Ball Chest Throw`
5. `PLK -> Core Stability -> Anti-Rotation -> Trunk Stability Hold -> Side Plank`
6. `2MR -> Aerobic Endurance -> Locomotion -> Running Endurance -> Tempo Run`
7. `SDC -> Explosive Power -> Sprint -> Sprint Development -> 25m Sprint Repeat`
8. `MDL -> Grip Strength -> Carry -> Loaded Carry -> Suitcase Carry`

## Implementation Rules
- One primary value per layer for each exercise.
- Additional relationships allowed as arrays (`aft_events`, `performance_attributes`).
- No direct category based on body-part aesthetics.
- Exercise names must follow `documentation/EXERCISE_NORMALIZATION_RULES.md`.
- Legacy labels may appear only as compatibility aliases during migration planning.

## Migration Governance
- Legacy mapping source: `documentation/LEGACY_MIGRATION_MAP.md`
- Alias compatibility source: `documentation/TERMINOLOGY_CROSSWALK.md`
- Deprecation policy: `documentation/DEPRECATION_STRATEGY.md`
- Validation policy: `documentation/TAXONOMY_VALIDATION_RULES.md`
- Workflow standard: `documentation/FUTURE_MIGRATION_WORKFLOW.md`

## Minimal Taxonomy Record Shape
```json
{
  "canonical_name": "Trap Bar Deadlift",
  "aft_events": ["MDL", "SDC"],
  "performance_attributes": ["Max Strength", "Core Stability"],
  "movement_pattern": "Hip Hinge",
  "exercise_category": "Deadlift Variation"
}
```
