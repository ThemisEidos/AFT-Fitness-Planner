# PHASE 2 ROADMAP

Purpose: define implementation order and boundaries before advanced systems are built.

## Phase 2A - Foundational Interactive Systems
Objective: stabilize core interactive behavior and data usage discipline.

Included systems:
- refined filtering controls (still client-side)
- exercise detail readability improvements
- validation-aligned data loading safeguards
- UI state consistency checks for existing views

Dependencies:
- canonical schema and tags finalized
- validation checklist and governance in active use

Risks:
- hidden data inconsistencies causing unstable UI behavior
- scope creep into planning/recommendation features

Acceptance criteria:
- existing views stay stable under full dataset
- filtering behavior is consistent and predictable
- no new advanced decision logic added

Intentionally NOT included:
- calculators
- recommendations
- workout generation
- account systems
- backend/APIs

## Phase 2B - Performance Tracking
Objective: add disciplined local tracking structures without prediction logic.

Included systems:
- structured local progress logging model
- consistent tracking UI patterns for completed work
- local data reset/review controls

Dependencies:
- Phase 2A stability complete
- persistence conventions documented
- metadata quality verified

Risks:
- accidental expansion into scoring/prediction logic
- inconsistent data records without clear tracking schema

Acceptance criteria:
- tracking data can be stored/retrieved locally in a stable format
- tracking entries align to exercise IDs and AFT event IDs
- no score computation included

Intentionally NOT included:
- score calculator
- score prediction
- benchmarking analytics dashboards

## Phase 2C - Guided Planning
Objective: introduce guided structure only after tracking and metadata are reliable.

Included systems:
- rule-based workout planning scaffolds
- movement-balance checks based on approved metadata
- guided plan templates (manual/explicit logic)

Dependencies:
- Phase 2B tracking stable
- training logic documented
- metadata confidence improved

Risks:
- weak metadata causing poor planning outputs
- premature “smart recommendation” behavior

Acceptance criteria:
- plan outputs are deterministic and explainable
- planning logic references canonical tags only
- user can inspect why exercises are included

Intentionally NOT included:
- adaptive recommendations
- AI planning
- predictive progression engines

## Phase 2D - Advanced Systems (Future/Deferred)
Objective: reserve advanced capability space without implementation now.

Included systems (deferred candidates):
- score calculators
- recommendation engine
- progression/periodization logic
- export and reporting extensions

Dependencies:
- official standards integration path defined
- validation methodology documented
- user-goal model formally specified

Risks:
- implementing advanced systems before prerequisites
- compounding technical debt from rushed logic

Acceptance criteria (for future entry):
- all gate rules in `FEATURE_GATE_RULES.md` satisfied
- dependency chain checks passed
- scope review approved

Intentionally NOT included now:
- all advanced/deferred systems above

## Priority Order
1. Phase 2A
2. Phase 2B
3. Phase 2C
4. Phase 2D (deferred)
