# Clinical Assist First Beta Build Plan

This document maps the next few days of product and engineering work for the first beta of the richer `Clinical Assist` workflow inside the Atlas Knowledge Hub app.

The target is not a thin MVP. The target is a polished first beta that feels like a real behavioral health workflow sidecar inside the existing app:

- intake a situation in plain language
- show immediate behavioral health guidance
- show ElderMark-specific clickpath help
- show documentation requirements
- show policy basis and source references
- hand off cleanly into the guided walkthrough

This plan is intentionally file-specific so future implementation work can follow it directly.

## Product Goal

Turn `Clinical Assist` into a decision-support and workflow-orchestration surface for behavioral health staff, while keeping it inside the existing Atlas Knowledge Hub UI shell.

The assist result should feel like:

- `What to do now`
- `Where to go in ElderMark`
- `What to document`
- `Why this guidance applies`
- `Start guided workflow`

The first beta should rely on strong structured content and polished UI/UX, not deep ElderMark integration or overlays yet.

## Beta Scope

In scope:

- richer scenario intake
- more clinical and BH-specific result presentation
- ElderMark clickpath helper panels
- screenshot / tutorial content slots
- role-aware display logic
- structured source references
- smoother handoff into walkthroughs

Out of scope for this phase:

- browser extension
- desktop overlay
- OCR / computer vision
- real ElderMark instrumentation
- production persistence requirements beyond demo-quality local app behavior

## Design Direction

The first beta should behave like a calm sidecar inside the app, not a generic search page.

UX principles:

- orient stressed users quickly
- keep the top of the result actionable
- avoid hiding the next step
- make ElderMark help explicit and separate from policy text
- keep policy authority visible
- avoid dense walls of text
- prefer cards, tabs, and checklists over long documents

## Build Sequence

### Day 1: Restructure the Assist Information Model

Goal:
Create the content and type system needed to support BH guidance, ElderMark clickpaths, and source-backed assist results.

Files to create:

- `src/lib/assist-types.ts`
  What it will contain:
  Types for the first-beta assist system, including scenario intake shape, role-specific guidance, immediate actions, ElderMark clickpath steps, documentation items, source references, warning banners, and screenshot/tutorial assets.

- `src/lib/assist-data.ts`
  What it will contain:
  Structured first-beta mock content for several behavioral health scenarios and SOPs. This should include a richer layer than the current procedure data:
  scenario prompts, action summaries, ElderMark task lists, documentation checklists, note expectations, and source metadata.

Files to modify:

- `src/lib/types.ts`
  What it will contain after update:
  Only shared/global types that still belong in the app-wide type file. It should either reference or coexist with the new assist-specific file without becoming the dumping ground for all beta logic.

- `src/lib/data.ts`
  What it will contain after update:
  Existing generic procedure and document mock data should remain, but some fields may be aligned to support richer assist linking.

- `src/lib/utils.ts`
  What it will contain after update:
  Matching helpers, ranking helpers, scenario reasoning helpers, and utilities for deriving “why this matched,” “what to do first,” and “what to document next.”

### Day 2: Build the New Assist Intake Surface

Goal:
Make the left side of `Clinical Assist` feel like a scenario intake workflow rather than just a search box.

Files to create:

- `src/components/assist/ScenarioComposer.tsx`
  What it will contain:
  The main intake surface for the situation description, scenario guidance, structured prompt chips, urgency/setting/role controls, and common situation shortcuts.

- `src/components/assist/ScenarioQuickPicks.tsx`
  What it will contain:
  Reusable quick-pick cards or rows for common behavioral health situations, possibly grouped by event type.

- `src/components/assist/AssistStateNotice.tsx`
  What it will contain:
  Reusable empty, loading, and no-match states so the assist experience stays visually consistent.

Files to modify:

- `src/components/assist/ClinicalAssist.tsx`
  What it will contain after update:
  A thinner container that manages state, orchestrates the intake and result areas, and stops owning all rendering directly.

### Day 3: Build the New Result Surface

Goal:
Turn the right side of `Clinical Assist` into a richer sidecar result with clearer information architecture.

Files to create:

- `src/components/assist/AssistResultShell.tsx`
  What it will contain:
  The top-level result layout once a scenario is matched. This should manage the high-level layout and tab or section framing.

- `src/components/assist/MatchSummaryCard.tsx`
  What it will contain:
  The top summary block: matched SOP, confidence framing, why it matched, role/department context, and the best next action.

- `src/components/assist/ImmediateActionsCard.tsx`
  What it will contain:
  The clinical/BH “what to do now” list. This is where immediate safety priorities, escalation steps, and de-escalation reminders live.

- `src/components/assist/DocumentationChecklistCard.tsx`
  What it will contain:
  The charting/documentation checklist, including required notes, forms, timestamps, who to notify, and what must be captured before handoff.

- `src/components/assist/SourceBasisCard.tsx`
  What it will contain:
  The policy/procedure/training basis for the guidance. This should make authority visible without overwhelming the user.

Files to modify:

- `src/components/assist/ProcedurePanel.tsx`
  What it will contain after update:
  Either a slimmer SOP detail section used within the new result shell, or a transitional component that is partially decomposed into the new cards above.

### Day 4: Add the ElderMark Helper Layer

Goal:
Introduce the ElderMark-specific UI that makes the beta feel differentiated from a generic SOP viewer.

Files to create:

- `src/components/assist/ElderMarkClickpathCard.tsx`
  What it will contain:
  A clear clickpath helper card that shows where to go in ElderMark, which section/screen to open, and what action is expected at each step.

- `src/components/assist/ElderMarkFieldGuide.tsx`
  What it will contain:
  A field-level helper section: what to enter, what language to use, what not to omit, and which fields are required for the selected workflow.

- `src/components/assist/TutorialPreviewPanel.tsx`
  What it will contain:
  A panel for ElderMark tutorial screenshots or still images with captions, annotations, and “next screen” framing. This prepares the beta for strong training content without requiring overlays.

- `src/components/assist/RoleContextPill.tsx`
  What it will contain:
  Small reusable role-aware UI chips such as `Tech`, `RN`, `Therapist`, `Supervisor`, or `All staff`.

Files to modify:

- `src/lib/assist-data.ts`
  What it will contain after update:
  ElderMark-specific structured content per scenario, including clickpath steps, fields, and tutorial assets.

- `src/components/assist/AssistResultShell.tsx`
  What it will contain after update:
  The assembled `ElderMark steps` section as a first-class part of the result.

### Day 5: Smooth the Workflow Handoff

Goal:
Make the transition from assist to guided walkthrough feel like one continuous workflow.

Files to create:

- `src/components/assist/WorkflowNextStepCard.tsx`
  What it will contain:
  The handoff card that explains when to start the walkthrough, what the walkthrough will capture, and what outcome the user gets at completion.

- `src/components/assist/HandoffSummaryCard.tsx`
  What it will contain:
  A concise “before you begin” summary that can carry scenario context, expected documentation items, and high-priority warnings into the walkthrough launch.

Files to modify:

- `src/app/page.tsx`
  What it will contain after update:
  Any additional assist-to-walkthrough launch context threading needed for the richer beta handoff.

- `src/app/walkthrough/page.tsx`
  What it will contain after update:
  A walkthrough entry surface that can understand richer assist-origin context if needed.

- `src/components/walkthrough/WalkthroughRunner.tsx`
  What it will contain after update:
  Support for beta handoff context such as selected role, selected scenario framing, documentation priorities, or ElderMark-related completion summary content.

### Day 6: Polish, Unify, and Demo-Harden

Goal:
Make the beta feel cohesive rather than stitched together.

Files to create:

- `src/components/assist/AssistTabBar.tsx`
  What it will contain:
  If tabs are chosen instead of stacked cards, this will provide the top navigation for `Actions`, `ElderMark`, `Documentation`, and `Policy Basis`.

- `src/components/assist/AssistEmptyWorkspace.tsx`
  What it will contain:
  A polished empty-state workspace used when no scenario has been started yet. This should feel like product UI, not placeholder copy.

Files to modify:

- `src/app/globals.css`
  What it will contain after update:
  Any assist-specific layout polish, spacing, subtle motions, and reusable surface styling needed for the first beta.

- `src/lib/tokens.ts`
  What it will contain after update:
  Any added spacing, color, surface, or semantic UI tokens needed for consistent assist cards and clickpath surfaces.

- `src/components/layout/Header.tsx`
  What it will contain after update:
  Optional contextual wording that better frames the beta if the assist workflow becomes the main hero experience.

## Proposed First-Beta Information Architecture

The matched assist result should be organized into these primary sections:

- `What to do now`
  Immediate clinical and behavioral-health actions.

- `ElderMark steps`
  Exact system clickpath and field guidance.

- `Documentation`
  What must be charted, what forms are needed, what note details matter.

- `Policy basis`
  SOP, policy, training, and form references.

- `Guided workflow`
  Clear CTA into the walkthrough.

This can be implemented as tabs or as stacked cards. For first beta, stacked cards may be easier to scan under stress, while tabs may feel cleaner if the content grows.

## Recommended File Ownership by Concern

To keep the codebase maintainable, use this separation:

- `src/lib/assist-types.ts`
  Owns assist-specific type definitions.

- `src/lib/assist-data.ts`
  Owns structured assist content and ElderMark helper content.

- `src/lib/utils.ts`
  Owns matching, ranking, and transformation helpers.

- `src/components/assist/ClinicalAssist.tsx`
  Owns orchestration and state, not the whole UI tree.

- `src/components/assist/*Card.tsx`
  Own individual assist surfaces.

- `src/components/walkthrough/*`
  Own the guided execution phase after assist handoff.

## Scenario Content Needed for First Beta

Assuming ElderMark tutorial content is available, first-beta structured content should at minimum cover:

- medication refusal
- behavioral escalation / crisis de-escalation
- suicide/self-harm concern
- elopement / AWOL risk
- restraint / seclusion-related documentation
- general incident documentation

Each scenario should have:

- short scenario framing
- who this is for by role
- immediate actions
- do-not-miss warnings
- ElderMark clickpath
- ElderMark fields / note expectations
- related SOP
- related policy
- related form
- related training

## Interaction Decisions to Finalize Before Building

These should be decided before implementation starts in earnest:

- stacked cards versus tabs for result sections
- whether role is auto-derived or explicitly chosen
- whether urgency is a visible control or inferred from content
- whether tutorial screenshots live inline or in a side panel
- whether walkthrough launch happens from the top summary only or from multiple sections

## Success Criteria for First Beta

The beta is successful if a user can:

- type a realistic behavioral health scenario in normal language
- understand why the matched SOP is the right one
- see what to do immediately
- know exactly where to go in ElderMark
- know what to document
- move into the walkthrough without confusion

## Implementation Note

This document is a planning reference only. It intentionally describes structure, files, and expected responsibilities in words so implementation can happen cleanly later without prematurely locking in code.
