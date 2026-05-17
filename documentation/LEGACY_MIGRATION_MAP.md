# Legacy Migration Map

## Purpose
Map legacy exercise labels to the canonical AFT taxonomy without changing runtime behavior.

## Mapping Principles
- Legacy terms are compatibility inputs, not taxonomy authorities.
- Canonical mapping must follow `AFT Event -> Performance Attribute -> Movement Pattern -> Exercise Category -> Exercise`.
- If a legacy label is aesthetic or body-part-only, remap by movement intent and AFT transfer.

## Legacy Category Mapping
| Legacy Category | Common Legacy Sub-Labels | Architecture Conflict | Canonical Replacement Path |
|---|---|---|---|
| `chest` | `upper`, `lower`, `inner`, `burnout` | Body-part segmentation and aesthetic intent. | `Horizontal Push` -> `Push-Up Variation` / `Press Variation` -> `Muscular Endurance` or `Max Strength` |
| `biceps` | `peak`, `long_head`, `short_head` | Isolation-first logic does not describe event transfer. | `Horizontal Pull` or `Vertical Pull` -> `Elbow Flexion Pull Variation` -> `Grip Strength` / `Max Strength` |
| `triceps` | `long_head`, `medial_head` | Anatomy-head labels are not scalable taxonomy roots. | `Horizontal Push` or `Vertical Push` -> `Elbow Extension Push Variation` -> `Muscular Endurance` / `Max Strength` |
| `shoulders` | `anterior`, `lateral`, `rear`, `traps` | Mixed anatomy and movement classes in one bucket. | `Vertical Push`, `Horizontal Pull`, `Power Development` -> event-linked category |
| `quads` / `glutes` | `squat`, `lunge`, `step_up` | Muscle buckets hide movement pattern and event context. | `Squat` / `Lunge` -> `Unilateral Squat` / `Squat Variation` -> `Max Strength`, `Anaerobic Capacity` |
| `core` / `abs` | `obliques`, `crunch`, `sit-up` | Region-only labels fail to distinguish trunk function. | `Bracing`, `Anti-Rotation`, `Rotation` -> `Trunk Stability Hold` / `Rotational Core` |
| `explosive` | `jump_power`, `power_hop` | Too broad; combines different movement outcomes. | Split into `Power Development`, `Sprint`, `Jump` with event-specific mapping |
| `forearms_grip` | `wrist_flexion`, `neutral_curl` | Mixed isolation + function tags. | `Carry`, `Horizontal Pull`, `Vertical Pull` -> `Loaded Carry` / `Grip Pull Variation` |
| `upper_back` / `lower_back` | `rear_delts`, `hinge`, `posterior_chain` | Region terms and mixed push/pull/hinge logic. | `Horizontal Pull`, `Vertical Pull`, `Hip Hinge`, `Bracing` based on mechanics |

## Legacy Sub-Label Examples
| Legacy Label | Issue | Canonical Mapping |
|---|---|---|
| `Upper Chest` | Aesthetic-region segmentation | `Horizontal Push` + `Press Variation` |
| `Lower Chest Burnout` | Body-part + vague fatigue term | `Horizontal Push` + `Muscular Endurance Push Variation` |
| `Peak Biceps` | Appearance-only label | `Elbow Flexion Pull Variation` + `Grip Strength` support |
| `Explosive` | Overloaded bucket | `Power Development` / `Sprint` / `Jump` based on exercise intent |
| `Core` | Too broad for filtering | `Bracing` / `Anti-Rotation` / `Rotation` |

## Migration Status Guidance
- `ready`: direct, unambiguous map to canonical terms.
- `review_required`: label is broad or mixed and needs manual pattern selection.
- `deprecated`: legacy label should not be used in new records.
