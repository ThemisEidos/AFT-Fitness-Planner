# Exercise Classification Standard

## Objective
Provide a standardized, performance-oriented taxonomy for all exercises.

## Required Tags
- `exercise_id`
- `canonical_name`
- `aliases`
- `aft_events`
- `performance_attributes`
- `movement_pattern`
- `exercise_category`
- `equipment`
- `difficulty`

## Canonical Taxonomy Order
`AFT Event -> Performance Attribute -> Movement Pattern -> Exercise Category -> Exercise`

## Allowed Value Sets
- `equipment`: `none`, `basic`, `gym`, `field`
- `difficulty`: `beginner`, `intermediate`, `advanced`

## Minimal Record Template
```json
{
  "exercise_id": "MDL-HNG-001",
  "canonical_name": "Trap Bar Deadlift",
  "aliases": ["Trap Deadlift"],
  "aft_events": ["MDL", "SDC"],
  "performance_attributes": ["Max Strength", "Core Stability"],
  "movement_pattern": "Hip Hinge",
  "exercise_category": "Deadlift Variation",
  "equipment": "gym",
  "difficulty": "intermediate"
}
```

## Standard Rules
- Use AFT event names and terms from `documentation/reference/`.
- Assign one primary movement pattern from `documentation/MOVEMENT_PATTERN_STANDARD.md`.
- Use performance attributes from `documentation/PERFORMANCE_ATTRIBUTE_STANDARD.md`.
- Keep labels human-readable and consistent.
- Use canonical naming rules from `documentation/EXERCISE_NORMALIZATION_RULES.md`.
- Do not duplicate exercises under different names; map synonyms to `aliases`.
