# Future Migration Workflow

## Purpose
Define a controlled path for migrating legacy exercise data into canonical taxonomy.

## Workflow Steps
1. Audit legacy records
- Identify legacy categories, slang, duplicates, and ambiguous labels.
- Mark each record with migration status (`ready`, `review_required`, `deprecated`).

2. Map to canonical structure
- Use `LEGACY_MIGRATION_MAP.md` and `TERMINOLOGY_CROSSWALK.md`.
- Assign canonical fields: `canonical_name`, `movement_pattern`, `performance_attributes`, `aft_events`, `exercise_category`.

3. Validate taxonomy
- Apply `TAXONOMY_VALIDATION_RULES.md`.
- Reject records with prohibited primary terminology or missing canonical fields.

4. Approve migration batch
- Review ambiguous mappings manually.
- Approve only records with clear event transfer and no duplicate canonical names.

5. Plan runtime replacement
- Stage canonical dataset alongside legacy runtime data.
- Replace runtime sources only in a future implementation phase after validation pass.

## Anti-Drift Controls
- Canonical standards are immutable during a migration batch.
- Any new alias requires crosswalk entry before acceptance.
- No direct import of legacy category names into canonical fields.

## Minimal Deliverables Per Batch
- Migration mapping sheet (legacy -> canonical).
- Validation report (`pass`, `warning`, `fail`).
- Approved record list ready for implementation phase.
