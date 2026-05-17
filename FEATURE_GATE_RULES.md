# FEATURE GATE RULES

Purpose: define strict implementation gates to prevent premature coding.

## Gate Format
- Status: `BLOCKED` or `OPEN`
- A feature is `OPEN` only when all prerequisites are complete and documented.

## Workout Generator
Status: `BLOCKED`

Blocked until:
- exercise schema is finalized and stable
- training logic is documented and approved
- metadata passes validation checklist
- movement balance rules are documented
- dependency checks in `SYSTEM_DEPENDENCIES.md` are satisfied

## Score Calculator
Status: `BLOCKED`

Blocked until:
- official AFT standards are integrated from a trusted source
- standards update process is documented
- validation methodology is documented
- age/sex handling policy is defined
- calculator test scenarios are defined before coding

## Recommendation Engine
Status: `BLOCKED`

Blocked until:
- filtering behavior is stable
- tagging stability is confirmed
- user goals structure is defined
- recommendation transparency rules are documented
- metadata confidence gaps are reviewed

## Progression/Periodization Engine
Status: `BLOCKED`

Blocked until:
- tracking model is stable
- progression rule set is documented
- fatigue/recovery assumptions are documented
- safety and boundary logic is approved

## Advanced Analytics or Dashboards
Status: `BLOCKED`

Blocked until:
- core tracking data model is stable
- reporting requirements are documented
- non-essential scope review approves inclusion

## Accounts / Backend / API Integrations
Status: `BLOCKED`

Blocked until:
- explicit project direction changes
- privacy and architecture implications are formally reviewed

## Gate Enforcement Rules
- No gated feature starts without prerequisite checklist evidence.
- “Partial prerequisites” do not unlock implementation.
- If prerequisite docs change, gate status is re-evaluated before coding continues.
