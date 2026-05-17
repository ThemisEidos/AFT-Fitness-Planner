# VALIDATION CHECKLIST

Purpose: manual quality-control checklist for any new or edited exercise entry.

## 1) Required Field Check
Confirm each exercise includes:
- `id`
- `name`
- `category`
- `subcategory`
- `primaryMuscles` (array)
- `trainingAttributes` (array)
- `equipment` (array)
- `difficulty`
- `aftEvents` (array)
- `movementPattern`
- `description`

## 2) Naming Rules
- Use readable title case for `name`.
- Use singular form when practical (`Dip`, not `Dips`).
- Use consistent hyphenation (`Push-Up`, `Single-Arm`).
- Avoid duplicate names unless explicitly disambiguated with a focus label.

## 3) Terminology Enforcement
- `category`, `trainingAttributes`, `equipment`, `movementPattern`, and `aftEvents` must use approved terms from `EXERCISE_TAG_STANDARD.md`.
- No ad hoc synonyms in data files.

## 4) Duplicate Prevention
- Check for exact duplicate `name`.
- Check for near-duplicates (same movement, small wording variation).
- If near-duplicate is intentional, use one canonical name and apply a focus qualifier only when needed for clarity.

## 5) Tag Validation
- All tag values are lowercase.
- Multi-word tags use underscores.
- Arrays contain unique values (no repeated tag in same field).

## 6) AFT Mapping Verification
- Each exercise has at least one valid AFT event id.
- `description` explains why the exercise helps AFT performance in plain language.
- Mapping should align with `AFT_EVENT_MAPPING.md`.

## 7) Readability Standard
- Keep `description` short and direct.
- Avoid unexplained jargon.
- Keep naming practical for Soldiers using a field-reference tool.

## 8) Final Review Workflow
1. Validate required fields.
2. Validate tags against standards.
3. Run duplicate/near-duplicate pass.
4. Confirm AFT event linkage is reasonable.
5. Confirm JSON remains valid and human-readable.

## 9) ID Rules
- IDs must be lowercase only.
- IDs use underscore separators (no spaces, no hyphens).
- IDs must be unique across the full dataset.
- IDs are stable long-term and are never repurposed for a different exercise.
- Exercise names may evolve for clarity; IDs should remain stable unless a true record replacement is intentionally documented.

Examples:
- `single_arm_row`
- `weighted_plank`
- `sled_push`

## 10) Metadata Discipline
- Assign only materially relevant tags.
- Avoid tag stuffing.
- Prioritize the primary training effect over edge-case effects.
- Avoid speculative AFT mappings or speculative movement labels.
- Do not assign tags solely to improve search visibility.
- If uncertain, mark for review instead of guessing.

## 11) Schema Change Rules
- New fields must be documented in `DATA_SCHEMA.md` before use.
- New tag vocabularies must be documented in `EXERCISE_TAG_STANDARD.md` before implementation.
- Deprecated fields must be documented with migration notes and removal intent.
- Schema updates must preserve readability, simplicity, and field-manual usability.
- Changes that increase complexity require explicit rationale in governance notes.
