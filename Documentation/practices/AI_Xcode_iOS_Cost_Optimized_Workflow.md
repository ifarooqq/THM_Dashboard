# AI Workflow for Xcode/iOS Projects

Date: April 17, 2026

## Purpose

This guide defines a practical value-for-money workflow for getting high-quality work from AI coding models in an iOS/Xcode project.

The key idea is:

- premium model for thinking and auditing
- mid-tier model for most implementation
- cheap model for support tasks

This gives better cost efficiency than using a premium model for everything.

## 1. Recommended Model Split

### Premium model

Use for:

- use case document creation
- phase planning
- critical phase audit
- architecture decisions
- security/privacy review
- tricky debugging
- final code review before merge

Use premium when the cost of being wrong is high.

### Mid-tier model

Use for:

- most feature implementation
- SwiftUI/UIKit screen work
- view models and services
- API integration from approved contracts
- unit tests
- refactoring with clear scope
- compile-fix loops
- implementing audited phase specs

This should be the default implementation model.

### Cheap model

Use for:

- summarizing files
- extracting requirements
- formatting documentation
- converting notes to structured docs
- generating checklists
- release notes
- commit messages
- simple repetitive transformations

Do not rely on the cheap model for ambiguous or architecture-heavy implementation.

## 2. What Mid-Tier Models Can Usually Implement Well

A mid-tier model can often do most of the coding in an Xcode project if the premium model has already prepared:

- use case document
- phase plan
- detailed phase spec
- critical audit
- acceptance criteria

This works best when the phase is:

- small
- clearly scoped
- tied to known files or modules
- not blocked by hidden project configuration
- already reviewed for edge cases and risks

## 3. What Should Not Be Delegated to Cheap Models by Default

Avoid giving low-cost models ownership of:

- architecture changes across many modules
- Swift concurrency correctness
- persistence migrations
- app lifecycle edge cases
- navigation bugs across multiple flows
- build setting and target configuration issues
- entitlements/capabilities/signing-sensitive work
- security-sensitive logic
- performance tuning

They may still help with parts of these, but they should not be trusted as the main reasoning engine.

## 4. Best Workflow for an iOS/Xcode Project

### Stage 1: Use Cases

Premium model creates:

- users
- goals
- journeys
- edge cases
- failure paths
- exclusions

Deliverable:
`01-use-cases.md`

### Stage 2: Phase Plan

Premium model turns use cases into:

- phase boundaries
- dependencies
- acceptance criteria
- risks
- out-of-scope items

Deliverable:
`02-phase-plan.md`

### Stage 3: Phase Spec

Premium or strong model creates a spec for one phase only:

- implementation scope
- UI/data/API impact
- likely files/modules
- test cases
- edge cases
- definition of done

Deliverable:
`phase-x-spec.md`

### Stage 4: Critical Audit

Premium model audits the phase before coding:

- ambiguity
- hidden dependencies
- risk areas
- security/privacy concerns
- missing tests
- over-scoped items

Deliverable:
`phase-x-audit.md`

### Stage 5: Implementation

Mid-tier model implements only the audited phase.

It should work in narrow slices, not one huge request.

### Stage 6: Verification

Mid-tier model:

- runs through compile issues
- writes or updates tests
- checks acceptance criteria

Premium model:

- reviews the resulting changes for correctness and risk

### Stage 7: Closeout

Create a short phase closeout:

- what was completed
- what assumptions were made
- what remains
- next smallest safe phase

Deliverable:
`phase-x-closeout.md`

## 5. Best Prompt Sequence

### Prompt 1: Phase Spec

Use with premium model:

> Create a detailed implementation spec for Phase 2 only. Include scope, likely files, technical approach, edge cases, tests, non-goals, and acceptance criteria. Keep it implementation-ready.

### Prompt 2: Audit

Use with premium model:

> Critically audit this Phase 2 spec. Identify ambiguity, hidden dependencies, missing edge cases, security/privacy issues, test gaps, and scope creep. Recommend corrections before implementation.

### Prompt 3: Implementation Slice

Use with mid-tier model:

> Implement only the approved `login view model` and `auth service` work for Phase 2. Touch only these files: `...`. Do not modify navigation, persistence, or analytics. List assumptions first. Keep output concise.

### Prompt 4: Compile/Test Fix

Use with mid-tier model:

> Based on these build errors and failing tests, fix only the issues required for Phase 2 acceptance criteria. Do not expand scope.

### Prompt 5: Final Review

Use with premium model:

> Review this implementation against the Phase 2 spec and audit. List correctness risks, regressions, missing tests, and acceptance-criteria gaps before suggesting improvements.

## 6. Cost-Optimized Implementation Loop

This is the best general loop for iOS work:

1. Premium model prepares the phase and audit.
2. Mid-tier model implements one small slice.
3. Mid-tier model fixes compile/test issues.
4. Human or tool verifies acceptance criteria.
5. Premium model reviews only if:
   - the slice is important
   - the model failed twice
   - the change is architecture-sensitive
   - the code touches security, persistence, or concurrency

This loop keeps premium usage focused where it creates the most value.

## 7. How to Slice Work for Mid-Tier Models

Good slices:

- one screen
- one view model
- one service
- one API integration
- one state-management change
- one test file or test group
- one refactor inside a known module

Bad slices:

- entire app onboarding
- full navigation rewrite
- all authentication changes across the app
- complete project cleanup
- implement Phase 3 end-to-end

If the task spans too many responsibilities, the model will drift and costs will increase.

## 8. Prompt Rules That Reduce Cost

Use these rules consistently:

- specify exact phase
- specify exact files/modules
- include out-of-scope items
- ask for short outputs
- ask for assumptions first
- ask for only the requested diff
- avoid pasting unrelated code
- do not mix planning and implementation in one prompt

Example:

Bad:
> Implement the profile feature in the app.

Better:
> Implement only `ProfileHeaderView` and `ProfileViewModel` for Phase 4. Do not modify routing, persistence, or editing flows. Acceptance criteria: ... Return assumptions first, then make code changes.

## 9. Escalation Rules

Escalate from mid-tier to premium when:

- the same issue fails twice
- the bug appears architectural
- multiple modules interact in subtle ways
- concurrency behavior is uncertain
- performance is degrading
- privacy/security concerns appear
- acceptance criteria are still not met after a normal fix loop

Do not escalate just because the task is "important." Escalate because the risk or ambiguity is high.

## 10. Recommended Task Ownership by Model Tier

### Cheap model

- meeting notes to use cases
- rough checklists
- doc cleanup
- repetitive renaming suggestions
- release notes and summaries

### Mid-tier model

- day-to-day code changes
- UI and view model work
- service layer implementation
- tests
- compile-fix cycles
- scoped refactors

### Premium model

- system design
- audits
- complex debugging
- security review
- migration strategy
- final high-risk review

## 11. Best Operating Practice for Swift/Xcode Repos

- Keep one source-of-truth spec per phase.
- Never ask the implementation model to infer product scope from old chat history.
- Keep changes phase-bounded.
- Review diffs against acceptance criteria, not against vibes.
- Prefer multiple small implementation passes over one giant prompt.
- Reuse the audit output as a checklist during review.

## 12. Recommended Folder Structure for AI-Assisted Delivery

```text
practices/
docs/
  01-use-cases.md
  02-phase-plan.md
  phase-1-spec.md
  phase-1-audit.md
  phase-1-closeout.md
```

You do not need more process than this for most teams.

## 13. Short Answer

Yes, a mid-tier model can do most implementation in an Xcode project if a premium model has already done the thinking:

- use cases
- phase plan
- phase spec
- critical audit

The more complete those inputs are, the more cost-effective the implementation becomes.

The best practical rule is:

- premium for decisions
- mid-tier for execution
- premium again for final critical review

That is usually the highest quality-per-dollar workflow.

