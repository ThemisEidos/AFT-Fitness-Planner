# SYSTEM DEPENDENCIES

Purpose: prevent out-of-order implementation.

## Core Dependency Chains

Chain 1 - Data Integrity First
1. Canonical schema stable
2. Tag vocabulary stable
3. Dataset validated
4. Reliable filtering/rendering behavior
5. Planning and recommendation-class systems

Chain 2 - Tracking Before Guidance
1. Local persistence strategy stable
2. Progress tracking data model stable
3. Tracking UI behavior stable
4. Guided planning systems

Chain 3 - Standards Before Calculation
1. Official AFT standards source defined
2. Standards update method documented
3. Validation methodology documented
4. Score calculator implementation

Chain 4 - Metadata Before Recommendations
1. Metadata confidence improved
2. Movement balance rules documented
3. User goal structure defined
4. Recommendation engine implementation

## Dependency Matrix (Simple)
- Filtering enhancements depend on schema + tag stability.
- Tracking depends on stable IDs and persistence conventions.
- Guided planning depends on validated metadata + tracking stability.
- Calculators depend on official standards + validation rules.
- Recommendations depend on filtering stability + goal model + mapping confidence.

## Highest-Risk Order Mistakes
- Building calculators before standards integration.
- Building workout generation before metadata normalization.
- Building recommendations before goal structure and mapping quality.
- Building advanced systems before local tracking and validation discipline.

## Dependency Rule
If a prerequisite is unstable, dependent systems remain blocked.
