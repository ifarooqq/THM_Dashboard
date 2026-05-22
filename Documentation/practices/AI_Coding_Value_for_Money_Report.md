# AI Coding Models: Value-for-Money Operating Report

Date: April 17, 2026

## 1. Executive Summary

The best way to get strong results from AI coding models is not to ask one large model to "build everything." The highest value comes from a staged workflow:

1. Define the problem clearly.
2. Break work into small, testable phases.
3. Use a cheaper model for drafting and structure.
4. Use a stronger model only for critical design, code review, debugging, and final acceptance.
5. Keep context small and stable so the model spends tokens on solving the problem, not re-learning it.

The most cost-efficient pattern is:

- Cheap model for planning, extraction, formatting, repetitive edits, tests triage, and summarization
- Mid/high model for architecture, tricky bugs, migrations, security-sensitive code, and final review
- Human review at phase boundaries, not after every small prompt

This usually beats the "always use the smartest model" approach on both quality and cost.

## 2. Core Principle

Do not buy intelligence where discipline is enough.

Most token waste comes from:

- vague prompts
- repeating project context
- asking for too much in one turn
- sending whole codebases or long chats every time
- using a premium model for mechanical tasks
- implementing before requirements are audited

## 3. Best Value-for-Money Approach

### A. Use a 3-tier model strategy

#### Tier 1: Cheapest fast model
Use for:

- summarizing files
- generating task lists
- extracting requirements
- converting notes into docs
- writing test case matrices
- small refactors with clear instructions
- commit messages, changelogs, release notes

Goal:
Save premium tokens for places where reasoning quality matters.

#### Tier 2: Strong mid-priced model
Use for:

- feature implementation
- refactoring across a few files
- writing tests
- debugging with logs and stack traces
- API integration work
- code review of normal complexity

Goal:
This should be your default workhorse.

#### Tier 3: Premium model
Use only for:

- architecture decisions
- ambiguous requirements
- security/privacy-sensitive logic
- concurrency/performance issues
- production incidents
- final audit before merge
- resolving repeated failures from cheaper models

Goal:
Escalate only when the expected mistake cost is higher than the model cost.

## 4. Practical Buying Rule

Use this decision rule before each task:

- If the task is repetitive and clearly specified, use the cheapest model.
- If the task affects multiple files or requires reasoning, use the mid-tier model.
- If the task is expensive to get wrong, use the premium model.

Another simple rule:

- Spend more on thinking only where rework would be expensive.
- Spend less where retrying is cheap.

## 5. Current Pricing Snapshot and What It Means

Pricing changes over time, so always re-check before locking in a stack. As of April 17, 2026, official pages show:

- OpenAI API pricing page lists `GPT-5.4` at `$2.50` input and `$15.00` output per 1M tokens, `GPT-5.4 mini` at `$0.75` input and `$4.50` output, and `GPT-5.4 nano` at `$0.20` input and `$1.25` output.
- OpenAI platform pricing page also lists coding-oriented models such as `gpt-5.2-codex` at `$1.75` input and `$14.00` output per 1M tokens.
- Anthropic pricing lists `Claude Sonnet 4` at `$3` input and `$15` output per 1M tokens, and `Claude Haiku 3.5` at `$0.80` input and `$4` output.
- Google pricing lists `Gemini 2.5 Pro` at `$1.25` input and `$10.00` output per 1M tokens for prompts up to 200K tokens, and `Gemini 2.5 Flash` at `$0.30` input and `$2.50` output.

### What this suggests in practice

- Best premium coding/review tier: GPT-5.4, GPT-5.2-codex, Claude Sonnet 4, or Gemini 2.5 Pro depending on workflow fit
- Best value default tier: GPT-5.4 mini or Gemini 2.5 Flash
- Best ultra-cheap support tier: GPT-5.4 nano or similar low-cost flash/light models

Important:
Output tokens are much more expensive than input for most strong models. That means long, verbose answers cost more than many teams realize. The cheapest quality win is often to ask for shorter outputs.

## 6. Recommended Setup by Budget

### Option A: Best overall value

- Default implementation: strong mini/flash model
- Escalation: premium model for architecture and final review
- Cheap assistant: nano/light model for summaries and structured docs

Best for:
small teams, solo builders, startup velocity

### Option B: Lowest possible cost

- Default everything: cheap flash/light model
- Escalate only when blocked twice

Best for:
experiments, internal tools, prototypes, bulk transformations

Risk:
More rework, weaker edge-case handling, weaker code review quality

### Option C: Highest quality with cost discipline

- Planning with cheap model
- Implementation with strong mid-tier model
- Final audit with premium model

Best for:
client work, production systems, regulated workflows, important launches

This is the best balance for most professional software work.

## 7. Steps to Maximize Quality While Minimizing Tokens

### 1. Start with a compact project brief

Every task should begin with:

- objective
- users
- success criteria
- non-goals
- constraints
- risks

If you skip this, the model will invent assumptions and you will pay for corrections later.

### 2. Freeze the scope for the current phase

Only ask the model to solve one phase at a time.

Bad:
"Build the full app."

Good:
"Implement Phase 2: onboarding API and validation, excluding billing and analytics."

### 3. Give source-of-truth inputs

Prefer:

- exact file paths
- exact API contracts
- exact acceptance criteria
- exact error logs
- exact UI screenshots

Avoid narrative context when structured context exists.

### 4. Ask for bounded outputs

Use prompts like:

- "Return only the implementation plan."
- "List top 5 risks only."
- "Patch only these files."
- "Answer in under 10 bullets."
- "Do not explain obvious code."

This directly saves output-token cost.

### 5. Reuse stable context

Create durable reference docs once, then point the model to them instead of rewriting instructions every session.

Examples:

- product brief
- coding standards
- API contracts
- architecture notes
- test strategy

### 6. Audit before implementation

The most valuable prompt is often:

"Critically review this phase for ambiguity, risk, missing edge cases, and hidden dependencies before any code is written."

This reduces rework more than almost any implementation trick.

### 7. Separate roles by prompt

Do not use one conversation for everything.

Use separate sessions or structured stages for:

- requirements
- planning
- implementation
- review
- testing
- release

Mixing all of these in one thread increases noise and token bloat.

### 8. Escalate only on evidence

Move to a better model when:

- same issue fails twice
- bug is architectural
- security/correctness matters heavily
- diff size is large
- requirements are ambiguous

Do not escalate just because the task feels important.

### 9. Make the model verify its own work

Ask for:

- assumptions made
- missing tests
- failure modes
- rollback risks
- edge cases not handled

This is usually cheaper than discovering issues later.

### 10. Keep a human gate at phase completion

AI should prepare and accelerate. Human judgment should approve phase exits.

## 8. Recommended Document Workflow

Yes, your suggested approach is strong, and I would refine it like this:

### Stage 1: Create a Use Cases Document

This document should define:

- user types
- user goals
- core jobs to be done
- happy paths
- edge cases
- failure scenarios
- assumptions
- exclusions

Deliverable:
`01-use-cases.md`

### Stage 2: Convert use cases into a Phase Plan

Break the work into phases such as:

- Phase 0: discovery and constraints
- Phase 1: foundation/setup
- Phase 2: core user journey
- Phase 3: secondary flows
- Phase 4: integrations
- Phase 5: hardening, QA, release prep

Each phase should have:

- objective
- in-scope
- out-of-scope
- dependencies
- acceptance criteria
- risks

Deliverable:
`02-phase-plan.md`

### Stage 3: Create one detailed document per phase

For each phase, create:

- features included
- technical approach
- API/data/UI impact
- test cases
- edge cases
- rollback considerations
- definition of done

Deliverables:

- `phase-1-foundation.md`
- `phase-2-core-flow.md`
- `phase-3-secondary-flows.md`

### Stage 4: Critically audit the phase before coding

Before implementation, run a dedicated audit asking:

- What is unclear?
- What can fail in production?
- What dependencies are hidden?
- What security/privacy issues exist?
- What test cases are missing?
- What assumptions need confirmation?
- What should be removed to keep scope tight?

Deliverable:
`phase-x-audit.md`

### Stage 5: Implement only the audited phase

After audit approval:

- implement
- run tests
- review diff
- compare against acceptance criteria
- fix gaps
- then move to next 

This is much better than jumping from idea straight to code.

## 9. Best Prompt Sequence for Each Phase

Use this sequence:

### Prompt 1: Structure
"Turn these use cases into a phase plan with clear scope boundaries and acceptance criteria."

### Prompt 2: Phase Spec
"Create a detailed implementation spec for Phase 2 only. Include technical approach, files likely affected, edge cases, tests, and non-goals."

### Prompt 3: Critical Audit
"Critically audit this Phase 2 spec. Identify ambiguity, hidden dependencies, risks, security issues, missing tests, and places where implementation may go wrong."

### Prompt 4: Implementation
"Implement only the approved Phase 2 scope. Do not touch out-of-scope items. List assumptions first."

### Prompt 5: Review
"Review the implementation against the Phase 2 acceptance criteria. List failures, risks, and missing tests before suggesting improvements."

### Prompt 6: Closeout
"Summarize what was completed, what remains, and what should be the next smallest safe phase."

## 10. Lean Template Set

If you want maximum leverage with minimum token spend, keep only these documents:

- `01-use-cases.md`
- `02-phase-plan.md`
- `phase-x-spec.md`
- `phase-x-audit.md`
- `phase-x-closeout.md`

That is enough structure for most teams.

## 11. Token/Cost Control Rules That Actually Work

### High impact rules

- Keep prompts structured and short.
- Ask for concise outputs.
- Send only relevant files or excerpts.
- Reuse reference docs instead of repeating context.
- Use cheaper models for drafting and extraction.
- Use expensive models only for high-risk reasoning.
- Stop the model from solving future phases early.
- Ask for diffs, not essays.

### Very high impact rule

Do not let the model design and implement at the same time unless the task is tiny.

Combining both often creates more output, more drift, and more rework.

## 12. Recommended Operating Playbook

For most software teams, the best practical operating pattern is:

1. Use a cheap model to transform raw ideas into a clean Use Cases Document.
2. Use a mid-tier or strong mini model to create the Phase Plan.
3. Use a premium model to audit the riskiest phase specs.
4. Use a mid-tier model to implement one approved phase at a time.
5. Use a premium model for final review on important merges.
6. Store reusable docs so future prompts stay short.

## 13. My Recommendation for You

If your goal is maximum quality per dollar, I recommend this exact workflow:

1. Create `Use Cases Document`
2. Create `Phase Plan`
3. Create `Phase Spec` for one phase only
4. Create `Critical Audit` for that phase
5. Revise the phase spec based on audit
6. Implement the phase
7. Test and review against acceptance criteria
8. Write a short phase closeout
9. Move to the next phase

This is likely the strongest value-for-money approach because:

- it reduces hallucinated assumptions
- it catches issues before code is written
- it keeps prompts smaller
- it prevents scope creep
- it makes model switching easy
- it creates reusable project memory

## 14. Short Recommendation by Scenario

- Prototype or MVP: cheap model first, premium only for blockers
- Startup production app: strong mini/flash for implementation, premium for architecture and final review
- Enterprise or client-critical system: document-first workflow, phased delivery, mandatory audit before coding, premium review at each major boundary

## 15. Sources

- OpenAI API pricing: https://openai.com/api/pricing/
- OpenAI platform pricing: https://platform.openai.com/docs/pricing/
- Anthropic pricing: https://docs.anthropic.com/en/docs/about-claude/pricing
- Google Gemini pricing: https://ai.google.dev/pricing

