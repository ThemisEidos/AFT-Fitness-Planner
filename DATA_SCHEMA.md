# DATA SCHEMA

Purpose: define one standard exercise object format for `src/data/exercises.json`.

## 1) Required Fields
- `id` (string): stable unique id, lowercase, no spaces.
- `name` (string): exercise display name.
- `category` (string): broad body area or training family.
- `subcategory` (string): narrower grouping inside category.
- `primaryMuscles` (string[]): primary target muscles.
- `trainingAttributes` (string[]): approved capability tags.
- `equipment` (string[]): approved equipment tags.
- `difficulty` (string): approved difficulty label.
- `aftEvents` (string[]): related AFT event ids.
- `movementPattern` (string): approved movement tag.
- `description` (string): plain-language purpose/how it helps.

## 2) Optional Fields
- `secondaryMuscles` (string[]): supporting muscles.
- `unilateral` (boolean): `true` if single-side dominant, else `false`.
- `explosive` (boolean): `true` if speed/power emphasis, else `false`.
- `coachingNotes` (string[]): short practical cues.

## 3) Naming Conventions
- Use `camelCase` keys.
- Keep arrays lowercase tag values from approved vocabularies.
- Keep `name` in readable title case.
- Keep `id` short and stable; never reuse old ids for new exercises.

## 4) Category Structure
- `category` answers: "Where does this mostly belong?"
- `subcategory` answers: "What subgroup inside that area?"
- Keep categories practical and field-readable, not scientific.

## 5) Compatibility With Current Data
Current file uses:
- `muscle_group` -> maps to `category`
- `subsection` -> maps to `subcategory`

During migration, preserve existing ids and names.

## 6) Example Object
```json
{
  "id": "upperback7",
  "name": "Single Arm Dumbbell Row",
  "category": "upper_back",
  "subcategory": "horizontal_pull",
  "primaryMuscles": ["lats", "mid_back"],
  "secondaryMuscles": ["biceps", "rear_delts", "grip"],
  "trainingAttributes": ["strength", "grip", "stability"],
  "equipment": ["dumbbell", "bench"],
  "difficulty": "beginner",
  "aftEvents": ["mdl", "sdc"],
  "movementPattern": "pull",
  "unilateral": true,
  "explosive": false,
  "description": "Builds upper-back pulling strength and grip for carries and deadlift support.",
  "coachingNotes": [
    "Keep torso braced and flat.",
    "Pull elbow toward hip."
  ]
}
```
