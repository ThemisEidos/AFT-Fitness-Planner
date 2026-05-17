# FILTERING STANDARD

Purpose: keep filtering/search terminology consistent and simple.

## 1) Filter Keys
Approved filter keys:
- `category`
- `subcategory`
- `primaryMuscles`
- `trainingAttributes`
- `equipment`
- `difficulty`
- `aftEvents`
- `movementPattern`

## 2) Search Vocabulary Rules
- Search should match `name` first.
- Secondary matching may include `subcategory` and `description`.
- Do not search hidden/internal notes.

## 3) Normalization Rules
- Store canonical tags in lowercase with underscores.
- Display labels can be title case (UI-only), but source data remains canonical.
- One concept = one term.

## 4) Backward Compatibility Note
Current filtering targets canonical keys:
- `category`
- `subcategory`

Temporary fallback support may read:
- `muscle_group`
- `subsection`

Rule: use canonical keys for all new data. Keep fallback only until legacy data is fully retired.
