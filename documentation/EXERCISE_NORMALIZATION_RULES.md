# Exercise Normalization Rules

## Objective
Standardize exercise language for a performance-oriented AFT system.

## Naming Conventions
- Use `Title Case`.
- Use movement and implement terms first: `Trap Bar Deadlift`, `Hand-Release Push-Up`.
- Use optional qualifier only when needed for clarity: `Farmer Carry (Heavy)`, `Tempo Run (2MR Pace)`.
- Keep names concise; avoid instructional sentences inside names.

## Canonical Naming Structure
`[Implement/Context] + [Movement Family] + [Specific Variation/Qualifier]`

Examples:
- `Trap Bar Deadlift`
- `Dumbbell Split Squat`
- `Medicine Ball Rotational Throw`
- `Hand-Release Push-Up`

## Preferred Terminology
- Movement patterns: `Horizontal Push`, `Hip Hinge`, `Carry`, `Sprint`.
- Performance attributes: `Max Strength`, `Explosive Power`, `Muscular Endurance`.
- Outcome terms: `AFT Event Transfer`, `Work Capacity`, `Core Stability`.
- Category labels: `Deadlift Variation`, `Loaded Carry`, `Unilateral Squat`.

## Prohibited Terminology
- Body-part segmentation for categories: `Outer Chest`, `Inner Chest`, `Peak Biceps`.
- Aesthetic intent labels: `Shred`, `Tone`, `Burnout`, `Pump`.
- Ambiguous slang: `Leg Blaster`, `Killer Finisher`, `Mass Builder`.
- Anatomy-head isolation labels as primary taxonomy: `Long Head Focus`, `Lower Chest Focus`.

## Duplicate Handling Rules
- One movement = one canonical exercise record.
- Store aliases in an `aliases` array when needed; do not create duplicate exercise objects.
- Keep a single canonical spelling and punctuation form.
- Merge singular/plural duplicates (`Dip` vs `Dips`) into one canonical name.
- Legacy slang aliases are compatibility-only and cannot replace canonical names.

## Classification Rules
- Each exercise must include:
  - `canonical_name`
  - `movement_pattern` (primary)
  - `exercise_category`
  - `performance_attributes` (1+)
  - `aft_events` (1+)
- If classification is unclear, default to movement pattern and AFT transfer, not muscle group.

## Language Shift Examples
Bad -> Better
- `Outer Chest` -> `Horizontal Push`
- `Peak Biceps` -> `Elbow Flexion Pull Variation`
- `Lower Chest Burnout` -> `Muscular Endurance Push Variation`
- `Triceps Long Head Focus` -> `Elbow Extension Push Variation`

## Migration Compatibility Note
- Use `documentation/TERMINOLOGY_CROSSWALK.md` for legacy-to-canonical alias mapping.
- Use `documentation/DEPRECATION_STRATEGY.md` for phased term retirement.
- New taxonomy records must pass `documentation/TAXONOMY_VALIDATION_RULES.md`.
