# Taxonomy Validation Rules

## Purpose
Define enforceable checks for all future exercise taxonomy additions.

## Required Field Rules
- Every exercise must include `canonical_name`.
- Every exercise must include at least one `aft_event`.
- Every exercise must include at least one `performance_attribute`.
- Every exercise must include one primary `movement_pattern`.
- Every exercise must include one `exercise_category`.

## Terminology Rules
- `canonical_name` must follow `EXERCISE_NORMALIZATION_RULES.md`.
- Performance attributes must match `PERFORMANCE_ATTRIBUTE_STANDARD.md`.
- Movement patterns must match `MOVEMENT_PATTERN_STANDARD.md`.
- Bodybuilding-only taxonomy labels are prohibited as primary classifications.

## Duplicate and Alias Rules
- Canonical exercise names must be unique.
- Alias values must not duplicate existing canonical names.
- Alias-to-canonical mapping must be one-to-one unless marked `review_required`.

## Relevance Rules
- Every exercise must map to AFT performance relevance.
- Event mapping must be defensible by movement and attribute logic.
- Records with unclear event transfer are rejected pending review.

## Validation Outcomes
- `pass`: fully compliant record.
- `warning`: minor compatibility issue, review recommended.
- `fail`: violates canonical requirements; cannot be merged.
