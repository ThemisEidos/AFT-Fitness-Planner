# User Flow

## Goal
Guide a Soldier from entry to workout creation in a repeatable way.

## Primary Flow
1. Enter planner at `index.html`.
2. Review AFT events and event purpose.
3. Choose target event(s) to improve.
4. View exercises linked to selected event(s).
5. Filter exercises by difficulty and equipment.
6. Select exercises and build a session.
7. Save or review planned workout.

## Decision Points
- Event-first path: start from AFT event.
- Exercise-first path: start from known exercise, then map to event.

## Flow Rules
- One action per step.
- Always show event-to-exercise relationship.
- Keep labels plain and military-practical.

## Output of Flow
- A clear workout plan tied to specific AFT event outcomes.
