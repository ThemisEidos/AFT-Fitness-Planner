# PHASE 2B DATASET EXPANSION

## Purpose
Phase 2B expands the operational exercise explorer from a small representative set to a broader AFT-relevant catalog while preserving canonical runtime structure.

## Dataset Standards
Each exercise record in `src/data/exercises.json` must include:
- `id`
- `canonical_name`
- `exercise_category`
- `movement_pattern`
- `performance_attributes`
- `aft_events`
- `equipment`
- `difficulty`
- `description`

## Expansion Priorities
1. AFT transfer first (`MDL`, `SPT`, `HRP`, `SDC`, `PLK`, `2MR`).
2. Compound and operational movement patterns before isolation work.
3. Bodyweight and minimal-equipment coverage for constrained environments.
4. Progressive difficulty distribution for beginner-to-advanced users.

## Equipment Philosophy
The dataset must support realistic access levels:
- No equipment/bodyweight only
- Limited equipment (bands, dumbbells, kettlebells, pull-up bar)
- Standard gym equipment (barbell, trap bar, sled, medicine ball)
- Field-improvised tools (ruck, sandbag, ammo can, towel, log)

## Inclusion Criteria
Include exercises when they:
- map to one or more AFT events,
- reinforce operational performance attributes,
- can be executed safely with clear setup,
- provide practical transfer for Soldiers.

Exclude exercises when they:
- are novelty/gimmick driven,
- overfit bodybuilding isolation with low AFT relevance,
- require uncommon specialty equipment without operational value.

## Operational Environment Support
The Phase 2B catalog intentionally supports training in:
- Gyms
- Motor pools
- Field environments
- Limited-access conditions

This is implemented through direct inclusion of bodyweight substitutions, ruck-compatible movements, sandbag/ammo-can options, and minimal-equipment conditioning drills.
