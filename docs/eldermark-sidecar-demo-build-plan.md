# Eldermark Sidecar Demo Build Plan

This document maps the next build wave for the Eldermark sidecar demo inside `Atlas Knowledge Hub`, now that the Eldermark replica surface exists in the codebase.

The goal is not to build full real integration yet.

The goal is to build a believable, polished sidecar helper layered onto the replica so the demo clearly shows:

- a user is in Eldermark
- the helper knows the current workflow context
- the helper shows what to do now
- the helper shows where to click and what to document
- the helper can hand off back to Knowledge Hub workflow context

## Product Goal

Turn the Eldermark replica into the execution surface for a behavioral health workflow sidecar.

The sidecar should feel like:

- a calm right-side helper
- aware of the current scenario and resident
- grounded in procedure and documentation requirements
- useful even before real computer-use integration exists

This build should optimize for demo clarity, not automation depth.

## Demo Story

The intended story is:

1. A clinical situation is identified in Knowledge Hub.
2. The workflow is matched and clarified.
3. The user moves into Eldermark.
4. The sidecar shows exactly where to go, what to enter, and what not to miss.
5. The user can complete or confirm the documentation path.

## Scope

In scope:

- sidecar UI on top of the Eldermark replica
- scenario-aware workflow content
- resident-aware context header
- ElderMark clickpath guidance
- field-level documentation helper
- source / SOP basis summary
- simple completion state for demo purposes
- lightweight transitions between replica state and sidecar state

Out of scope:

- real ElderMark integration
- browser extension
- desktop automation
- OCR / screen detection
- autonomous clicking
- real backend persistence

## UX Principles

- Keep the Eldermark replica recognizable and primary.
- Make the sidecar feel assistive, not obstructive.
- Show only the most relevant next step at the top.
- Separate clinical guidance from charting guidance.
- Keep source authority visible but secondary.
- Reduce reading load with checklists, pills, and short labels.
- Make the sidecar easy to collapse and reopen.

## Build Sequence

### Day 1: Create the Sidecar Frame and State

Goal:
Establish the structural shell for the sidecar on the Eldermark page.

Files to create:

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
  What it will contain:
  The main right-side panel wrapper, open/close behavior, width handling, high-level section layout, and shared state plumbing for the demo helper.

- `src/components/demo/eldermark-sidecar/EldermarkSidecarHeader.tsx`
  What it will contain:
  The top of the sidecar with resident name, workflow title, urgency, role context, and helper status copy.

- `src/components/demo/eldermark-sidecar/EldermarkSidecarToggle.tsx`
  What it will contain:
  A compact reopen/collapse control so the helper never traps or covers the replica awkwardly.

Files to modify:

- `src/components/demo/EldermarkReplica.tsx`
  What it will contain after update:
  The replica shell plus a mounted sidecar area, local state for selected resident/workflow, and simple demo state transitions.

### Day 2: Add Structured Demo Workflow Content

Goal:
Create a content model that drives the sidecar without hardcoding everything directly in the UI.

Files to create:

- `src/components/demo/eldermark-sidecar/eldermarkSidecarData.ts`
  What it will contain:
  Structured demo scenarios, resident mappings, workflow summaries, clickpath steps, documentation requirements, warnings, and source references.

- `src/components/demo/eldermark-sidecar/eldermarkSidecarTypes.ts`
  What it will contain:
  Types for sidecar workflow context, clickpath steps, required fields, completion state, and source-backed guidance blocks.

Files to modify:

- `src/components/demo/eldermarkReplicaData.ts`
  What it will contain after update:
  Any resident or workflow metadata needed to associate the existing replica data with the new sidecar demo content.

### Day 3: Build the Main Sidecar Sections

Goal:
Render the core helper output in a way that is fast to understand in a demo.

Files to create:

- `src/components/demo/eldermark-sidecar/CurrentTaskCard.tsx`
  What it will contain:
  The top priority guidance block with the immediate next action and a short explanation.

- `src/components/demo/eldermark-sidecar/ClickpathChecklist.tsx`
  What it will contain:
  Step-by-step Eldermark navigation guidance such as chart, MAR, refusal entry, and supervisor note.

- `src/components/demo/eldermark-sidecar/DocumentationChecklist.tsx`
  What it will contain:
  A short charting checklist with required fields, expected note details, and who must be notified.

- `src/components/demo/eldermark-sidecar/SourceBasisPanel.tsx`
  What it will contain:
  A compact summary of the SOP, policy, form, or tutorial basis behind the guidance.

Files to modify:

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
  What it will contain after update:
  The assembled card stack and section ordering for the main demo flow.

### Day 4: Add Contextual Visual Guidance

Goal:
Make the helper look more clearly connected to the Eldermark surface.

Files to create:

- `src/components/demo/eldermark-sidecar/ScreenContextBanner.tsx`
  What it will contain:
  A small banner that says where the user is in the simulated Eldermark flow, such as `Residents`, `Workflow`, or `MAR entry`.

- `src/components/demo/eldermark-sidecar/FieldGuideCard.tsx`
  What it will contain:
  Short field-by-field guidance for what the user should enter in the current step.

- `src/components/demo/eldermark-sidecar/DoNotMissCard.tsx`
  What it will contain:
  High-risk omissions, shift deadlines, or notification reminders.

Files to modify:

- `src/components/demo/EldermarkReplica.tsx`
  What it will contain after update:
  Better visual coordination between the main replica pane and the sidecar, including selected-row state or active workflow highlighting.

### Day 5: Add Demo Interaction and Completion

Goal:
Give the sidecar a believable progression instead of being a static panel.

Files to create:

- `src/components/demo/eldermark-sidecar/SidecarProgressFooter.tsx`
  What it will contain:
  `Back`, `Next`, `Mark complete`, or `Need help` controls for the demo progression.

- `src/components/demo/eldermark-sidecar/CompletionSummaryCard.tsx`
  What it will contain:
  A simple completion state showing what was documented, what was confirmed, and what follow-up remains.

Files to modify:

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
  What it will contain after update:
  Internal step progression and completion handling.

- `src/app/demo/page.tsx`
  What it will contain after update:
  A later handoff into the Eldermark surface as the final chapter of the overall demo flow.

### Day 6: Polish for Demo Readability

Goal:
Make the whole Eldermark + sidecar experience easier to present live.

Files to create:

- `src/components/demo/eldermark-sidecar/ResidentContextPill.tsx`
  What it will contain:
  Reusable small chips for unit, role, urgency, or workflow category.

- `src/components/demo/eldermark-sidecar/SidecarEmptyState.tsx`
  What it will contain:
  A clean placeholder state for when no resident or workflow is selected yet.

Files to modify:

- `src/app/globals.css`
  What it will contain after update:
  Any sidecar-specific animation, subtle emphasis, and reusable support styles if needed.

- `src/components/demo/EldermarkReplica.tsx`
  What it will contain after update:
  Final spacing, responsiveness, and demo readability improvements.

## Recommended First Demo Scenario

Build the first sidecar path around:

- resident refused evening insulin
- agitation escalated during prompting
- refusal must be documented in MAR
- supervisor notification must be logged
- follow-up monitoring must be captured before end of shift

This scenario connects cleanly to what already exists in `Clinical Assist` and `Walkthrough`.

## Recommended Interaction Model

The first sidecar version should behave like this:

- click a resident row or workflow card
- sidecar opens with the matched workflow
- top section says what to do now
- next section says where to go in Eldermark
- next section says what to document
- final section shows source basis and completion controls

This is the best first bet because it is:

- easy to demo
- understandable under time pressure
- faithful to the future product direction
- not dependent on deep integration yet

## Definition of Done for the First Sidecar Demo

The demo is good enough when:

- the Eldermark replica still looks believable on its own
- the sidecar can be opened and collapsed cleanly
- selecting a resident or workflow updates the helper context
- the helper shows immediate action, clickpath, documentation, and source basis
- the user can progress through at least one full charting flow
- the final state looks intentional enough to present live

## Summary

The immediate build is:

- keep the Eldermark replica as the main surface
- add a right-side workflow helper
- drive it from structured mock content
- make it resident-aware and scenario-aware
- support one polished charting flow first
- connect it into the broader demo after the sidecar itself feels solid
