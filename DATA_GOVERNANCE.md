# DATA GOVERNANCE

Purpose: lightweight SOP for maintaining exercise data quality over time.

## 1) Schema Authority
- `DATA_SCHEMA.md` is the canonical structure authority.
- Exercise objects in `src/data/exercises.json` must conform to that schema.
- No undocumented fields in production data.

## 2) Terminology Authority
- `EXERCISE_TAG_STANDARD.md` is the canonical vocabulary authority.
- Tag values must match approved terms exactly.
- No ad hoc synonyms in data files.

## 3) Approval Process for New Tags/Categories
1. Propose the new term with plain-language definition.
2. Confirm no existing approved term already covers the concept.
3. Add term to `EXERCISE_TAG_STANDARD.md`.
4. Apply term in dataset updates.

Rule: documentation first, data second.

## 4) Duplicate Handling Policy
- Prevent exact duplicate names unless intentional.
- For intentional near-duplicates, use one canonical name plus clear focus qualifier.
- Do not create duplicates to improve discoverability.

## 5) Metadata Confidence Guidelines
- Use only high-confidence tags and mappings.
- If uncertain, flag for review in notes or checklist workflow.
- Avoid speculative assignments for `aftEvents`, `movementPattern`, and `difficulty`.

## 6) Migration and Change Logging
- Record schema or vocabulary changes in the same PR/change set as data edits.
- Update related standards docs when data structure or vocabulary changes.
- Keep change notes short and operational: what changed, why, and impact.

## 7) Backward Compatibility Philosophy
- Prefer additive transitions when compatibility is needed.
- Use temporary fallback logic only when required for continuity.
- Remove legacy paths once migration is complete and verified.

## 8) Simplicity-First Enforcement
- Keep governance lightweight and practical.
- Reject process overhead that does not improve consistency or clarity.
- Optimize for maintainability by small teams with field-reference priorities.

## 9) Operational Review Cycle
Use `VALIDATION_CHECKLIST.md` for every data update:
1. Field completeness check.
2. Vocabulary compliance check.
3. Duplicate and naming consistency check.
4. AFT linkage sanity check.
5. Final readability pass.
