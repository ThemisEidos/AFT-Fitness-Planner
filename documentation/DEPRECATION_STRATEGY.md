# Deprecation Strategy

## Objective
Phase out legacy taxonomy terms while preserving short-term compatibility during migration.

## Migration Principles
- Canonical terminology is authoritative for all new and updated records.
- Legacy terms are accepted only as aliases during transition.
- Deprecation must be documented, reversible, and reviewable.
- No runtime-breaking renames during planning phase.

## Term Lifecycle
1. `active_legacy`: currently present in runtime or source data.
2. `mapped`: has approved canonical mapping.
3. `deprecated`: disallowed in new records; kept only as alias.
4. `retired`: removed from active datasets in a future implementation phase.

## Alias Handling Rules
- Keep aliases in compatibility references, not primary taxonomy fields.
- One canonical term may have many legacy aliases.
- One legacy alias cannot map to multiple canonical terms without `review_required`.
- Canonical names must remain stable once published.

## Deprecated Terminology Examples
| Deprecated Term | Approved Replacement |
|---|---|
| `Outer Chest` | `Horizontal Push Variation` |
| `Peak Biceps` | `Elbow Flexion Pull Variation` |
| `Lower Chest Burnout` | `Muscular Endurance Push Variation` |
| `Long Head Focus` | `Elbow Extension Push Variation` or `Supinated Pull Variation` |
| `Leg Blaster` | `Sprint and Power Development Circuit` |

## Validation Expectations for Future Data
- Reject new records using deprecated terms as primary fields.
- Require canonical fields: `canonical_name`, `movement_pattern`, `performance_attributes`, `aft_events`, `exercise_category`.
- Warn if alias list includes terms not present in the approved crosswalk.

## Governance Notes
- Source documents: `TERMINOLOGY_CROSSWALK.md`, `LEGACY_MIGRATION_MAP.md`, `TAXONOMY_VALIDATION_RULES.md`.
- Any new legacy alias requires documented mapping before use.
