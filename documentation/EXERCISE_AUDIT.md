# Exercise Language Audit

## Scope
Audit targets current legacy exercise language in:
- `Fitness_Planner2.html`
- `src/data/exercises.json`

## Key Issues
- Bodybuilding-first categories (`chest`, `biceps`, `triceps`, `shoulders`, `quads`) instead of movement taxonomy.
- Duplicate concepts with minor wording differences.
- Inconsistent naming format (sentence-style names, parentheses overload, slang).
- Non-standard classifications (same movement assigned to mismatched categories/subcategories).
- Attribute labels too generic (`strength`, `core`) and not standardized to performance outcomes.

## Problematic Terms and Replacements
| Legacy Term/Pattern | Why It Is Problematic | Normalized Replacement |
|---|---|---|
| `Inner Focus`, `Outer`, `Upper`, `Lower` (chest/head labels) | Aesthetic/body-part segmentation; weak AFT transfer signal. | `Horizontal Push` + category such as `Push-Up Variation` or `Press Variation` |
| `Burnout` | Bodybuilding intent, not measurable performance output. | `Muscular Endurance` qualifier |
| `Skull Crusher` | Slang/colloquial naming; unclear for beginner users. | `Lying Dumbbell Triceps Extension` (if kept) |
| `Peak Biceps` style logic (`long_head`, `short_head`) | Isolation-first naming breaks movement taxonomy. | `Elbow Flexion Pull Variation` |
| `Supports chest performance...` (description pattern) | Muscle-group language instead of event/performance language. | `Supports HRP via Horizontal Push endurance` |
| `isometric` used as broad movement pattern for dynamic lifts | Mixed classification logic reduces filter reliability. | Assign primary pattern from movement standard (e.g., `Hip Hinge`, `Carry`, `Lunge`) |

## Duplicate and Near-Duplicate Findings
| Duplicate Pattern | Current Examples | Proposed Canonical Record |
|---|---|---|
| Same lift repeated with focus labels | `Dumbbell Hex Press (Upper Focus)` and `Dumbbell Hex Press (Inner Focus)` | `Dumbbell Hex Press` with optional tags |
| Singular/plural duplicate | `Dip` and `Dips` | `Dip` |
| Same movement, different shoulder-head labels | `Dumbbell Overhead Press (Anterior Head Focus)` and `(Lateral Head Focus)` | `Dumbbell Overhead Press` |
| Same lift repeated by triceps head labels | `Close-Grip Bench Press (Lateral Head Focus)` and `(Medial Head Focus)` | `Close-Grip Bench Press` |

## Non-Standard Classification Examples
| Current Entry Pattern | Issue | Normalized Direction |
|---|---|---|
| `category: quads` with `movementPattern: hinge` | Category and movement intent conflict. | Classify by pattern: `Hip Hinge` -> `Deadlift Variation` |
| `category: upper_back` with `movementPattern: push` (`Reverse Fly`) | Push/pull mismatch. | `Horizontal Pull` -> `Upper Back Pull Variation` |
| `movementPattern: locomotion` on trunk flexion exercise (`Long-Arm Crunch`) | Pattern assignment is mechanically incorrect. | `Bracing` or `Rotation/Anti-Rotation` depending on intent |

## Recommended Transition Rules
1. Keep existing runtime data untouched for now; treat this as migration guidance.
2. Introduce canonical fields (`canonical_name`, `movement_pattern`, `performance_attributes`, `aft_events`, `exercise_category`) in taxonomy artifacts first.
3. During migration, map legacy aliases to one canonical exercise record.
4. Replace muscle-group top-level filters with movement pattern and performance attribute filters in a future phase.
