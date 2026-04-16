# Agentic ElderMark Engineering Checklist

This checklist turns the architecture direction into practical engineering work we can execute in phases.

## Phase 1: Sidecar, Workflow Engine, Retrieval, Memory

### Product and UX

- Define the sidecar surfaces:
  - `What to do now`
  - `ElderMark steps`
  - `Documentation`
  - `Policy basis`
- Define the minimum user roles for first implementation.
- Define the minimum workflow types for first implementation.
- Define the core handoff states in the workflow lifecycle.

### Data Modeling

- Create structured scenario models for common BH situations.
- Create structured ElderMark clickpath models.
- Create structured documentation checklist models.
- Create structured escalation and notification rule models.
- Create a per-user workflow memory schema.
- Create a workflow session schema for active and recent tasks.

### Knowledge Layer

- Normalize SOP content into retrieval-friendly chunks.
- Normalize policy and form references into retrieval-friendly chunks.
- Normalize ElderMark tutorial content into structured step content.
- Add source metadata so every answer can point back to authoritative material.
- Add retrieval filters for role, workflow type, and urgency.

### Workflow Engine

- Implement deterministic scenario-to-workflow matching.
- Implement deterministic SOP and policy linking.
- Implement deterministic role-aware next-step generation.
- Implement deterministic documentation checklist generation.
- Implement workflow state transitions for assist to walkthrough to completion.

### Memory Layer

- Persist recent workflows per user.
- Persist preferred role/unit context per user.
- Persist unresolved follow-ups or incomplete documentation tasks.
- Build helper functions to read and update user context safely.

### UI

- Build or refine the sidecar result layout in the app.
- Add structured panels for immediate actions, ElderMark steps, and documentation.
- Add a clear workflow summary and next-step CTA.
- Ensure the UI can render retrieval-backed source references cleanly.

### Validation

- Test common workflows end to end with mock structured content.
- Verify that output is consistent for the same scenario.
- Verify that the sidecar remains useful even with no automation or overlay support.

## Phase 2: Task-Scoped Agent Layer

### Agent Boundaries

- Define the exact tasks agents are allowed to perform.
- Define which tasks remain deterministic and non-agentic.
- Ensure every agent task starts from structured workflow context, not raw chat alone.

### Agent Inputs

- Pass in:
  - current workflow state
  - user role and memory
  - retrieved SOP/policy/tutorial context
  - documentation requirements
- Keep prompts bounded to the specific task.

### Agent Outputs

- Require structured outputs for:
  - summary of situation
  - next recommended actions
  - missing documentation
  - handoff summary
  - ElderMark guidance summary
- Add validation so freeform outputs do not override core workflow rules.

### Safety and Controls

- Prevent agents from inventing unsupported policy or workflow steps.
- Require source-backed reasoning for clinical and documentation guidance.
- Log agent outputs with workflow context for debugging and review.

### UI

- Show when content is rule-based versus agent-assisted.
- Keep the sidecar easy to scan even when agent summaries are present.
- Add clear user affordances for “show sources” or “show why.”

## Phase 3: Limited Computer Use for Screen Awareness

### Integration Scope

- Decide whether the first awareness layer is web, desktop, or both.
- Identify the lowest-risk stable screens to detect first.
- Define what “screen awareness” means operationally.

### Allowed Capabilities

- Detect current page or screen.
- Detect likely workflow position.
- Suggest the next click or form area.
- Update the sidecar based on observed context.

### Not Allowed Yet

- Broad autonomous clicking.
- Unbounded navigation.
- Silent writing into important fields.
- Any action that bypasses the deterministic workflow logic.

### Engineering

- Build a screen/page context adapter interface.
- Build a mapper from detected screen to workflow step.
- Add confidence handling when the observed screen is ambiguous.
- Add fallback behavior when screen detection fails.

### UX

- Show screen-awareness hints as assistance, not hard control.
- Make it obvious when the helper is inferring current context.
- Never block manual workflow completion if detection is wrong.

## Phase 4: Carefully Constrained Action-Taking

### Preconditions

- Workflow engine must be stable.
- Agent output quality must be acceptable.
- Screen awareness must be reliable enough in narrow cases.
- Audit logging must already exist.

### Candidate Actions

- Fill low-risk draft text fields.
- Prepare note content for user review.
- Open a known destination screen.
- Advance within a stable clickpath only after confirmation.

### Guardrails

- Require user confirmation for important actions.
- Keep action scopes tightly bounded.
- Make actions observable and reversible where possible.
- Log all automated actions with context.

### Rollout

- Start with one or two stable workflows only.
- Limit usage to internal users first.
- Expand only after workflow review and support validation.

## Cross-Cutting Engineering Work

- Add audit logging for workflow guidance and completion.
- Add analytics for drop-off points and repeated confusion.
- Add test fixtures for common BH scenarios.
- Add regression tests for workflow state transitions.
- Add retrieval evaluation for source quality and ranking.
- Add role-based authorization rules if user identities become real.
- Add environment and deployment setup for staged rollout.

## First Implementation Order

If we want the most practical build order, do this:

1. Structured workflow and content models.
2. Retrieval-backed sidecar output.
3. Per-user memory and workflow session state.
4. Task-scoped agent summaries on top.
5. Limited screen awareness.
6. Narrow action-taking.

## Definition of “Good Enough” Before Moving Forward

Do not move to the next phase until:

- the current phase is useful on its own
- the deterministic parts are trustworthy
- the UI is understandable under time pressure
- workflow transitions are stable
- failures degrade gracefully

## Summary

The engineering strategy is:

- build the sidecar first
- make workflows deterministic first
- add memory next
- layer task-scoped agents on top
- add awareness before autonomy
- add action-taking only when justified
