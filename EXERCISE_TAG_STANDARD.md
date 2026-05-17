# EXERCISE TAG STANDARD

Purpose: one approved vocabulary for exercise metadata tags.

## 1) Training Attributes (approved)
- `strength`
- `power`
- `endurance`
- `anaerobic`
- `aerobic`
- `stability`
- `mobility`
- `core`
- `grip`

Rule: do not create synonyms for the same concept.

## 2) Equipment Tags (approved)
- `bodyweight`
- `barbell`
- `dumbbell`
- `kettlebell`
- `medicine_ball`
- `sled`
- `trap_bar`
- `pullup_bar`
- `bench`
- `band`
- `cardio_machine`

## 3) Movement Pattern Tags (approved)
- `push`
- `pull`
- `squat`
- `hinge`
- `carry`
- `lunge`
- `rotation`
- `anti_rotation`
- `locomotion`
- `isometric`

Use one primary `movementPattern` per exercise object.

## 4) Muscle Group Tags (approved)
- `chest`
- `shoulders`
- `triceps`
- `biceps`
- `upper_back`
- `lower_back`
- `core`
- `quads`
- `hamstrings`
- `glutes`
- `calves`
- `forearms_grip`
- `full_body`

## 5) Difficulty Labels (approved)
- `beginner`
- `intermediate`
- `advanced`

## 6) Conditioning Labels (approved)
- `aerobic_base`
- `anaerobic_capacity`
- `sprint_power`
- `work_capacity`

## 7) AFT Event Ids (approved)
- `mdl`
- `spt`
- `hrp`
- `sdc`
- `plk`
- `2mr`

## 8) Normalization Rules
- All tag values are lowercase.
- Multi-word tags use underscore.
- Avoid near-duplicate terms.
- If a new term is needed, add it here first, then use it in data.
