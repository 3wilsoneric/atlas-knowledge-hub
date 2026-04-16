# Eldermark Context-Aware Sidecar Build Plan

## Goal

Turn the current Eldermark helper demo from a static sidecar into a context-aware workflow coach that can:

- infer where the user is in Eldermark
- map that screen to the right workflow step
- guide the next action in real time
- recover when the user is on the wrong screen or misses a required field

This plan is split into:

- `Built now`
- `Next demo-critical steps`
- `Real product steps`

---

## Product Model

The sidecar should work as four layers:

1. `Workflow brain`
- structured workflows
- expected screens
- expected fields
- completion conditions
- branch logic

2. `Screen understanding`
- determine current Eldermark screen
- determine whether the user is on-path, ahead, behind, or off-path

3. `Guidance layer`
- show current location
- show next action
- show field-level guidance
- show what is missing

4. `Session memory`
- resident context
- current workflow state
- what was already completed
- unresolved follow-ups

---

## Built Now

These pieces are already in the codebase.

### 1. Screen-state model

Done in:

- `src/components/demo/eldermark-sidecar/eldermarkScreenTypes.ts`
- `src/components/demo/eldermark-sidecar/eldermarkScreenState.ts`

This now provides:

- explicit screen ids
- helper-facing labels and details
- a shared screen vocabulary across the demo

### 2. Workflow engine

Done in:

- `src/components/demo/eldermark-sidecar/eldermarkWorkflowEngine.ts`

This now resolves:

- current screen
- current step
- next step
- expected screen
- `on_path`
- `off_path`
- `complete`

It also correctly handles repeated screens like multiple MAR steps.

### 3. Screen-aware Eldermark demo surface

Done in:

- `src/components/demo/EldermarkReplica.tsx`

This now includes:

- explicit `currentScreen` state
- screen changes tied to row clicks, card clicks, and tab changes
- a lightweight detected-screen simulator for the demo
- live sidecar updates from the workflow engine

### 4. Reactive sidecar

Done in:

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
- `src/components/demo/eldermark-sidecar/ScreenContextBanner.tsx`
- `src/components/demo/eldermark-sidecar/ClickpathChecklist.tsx`
- `src/components/demo/eldermark-sidecar/OffPathRecoveryCard.tsx`

This now shows:

- current detected screen
- current helper status
- recovery state when the user is off-path
- expected next screen in the clickpath
- completion state

---

## What You Can Demo Right Now

A believable demo path already exists:

1. open the ElderMark helper demo
2. click a resident or workflow card
3. open the sidecar
4. use the detected-screen pills to move through the charting path
5. show the sidecar change from normal guidance to recovery or completion

The strongest specific things to point to are:

- `Screen context` changes as the Eldermark screen changes
- `Recovery needed` appears when the user lands off-path
- the clickpath highlights the active step and expected screen
- the footer advances the simulated workflow

---

## Next Demo-Critical Steps

These are the best next steps for a stronger demo.

### 5. Replace obvious simulator controls with in-surface actions

Right now the detected-screen pills are useful, but obviously “demo UI.”

Next, the main Eldermark surface should drive the flow through more believable actions:

- `Open chart`
- `Open MAR`
- `Open notification note`
- `Review complete`

Goal:

- reduce reliance on the pills
- make the user feel the helper is responding to the app, not to debug controls

Files:

- `src/components/demo/EldermarkReplica.tsx`

### 6. Add stronger screen-specific surfaces

The charting surface still looks too generic.

Build small, obvious views for:

- resident chart
- MAR
- wound section
- notification note
- orders

Each should look different enough that the sidecar reaction feels justified.

Files:

- `src/components/demo/EldermarkReplica.tsx`
- optionally split into:
  - `src/components/demo/eldermark-screens/ResidentChartView.tsx`
  - `src/components/demo/eldermark-screens/MARView.tsx`
  - `src/components/demo/eldermark-screens/NotificationNoteView.tsx`
  - `src/components/demo/eldermark-screens/WoundSectionView.tsx`
  - `src/components/demo/eldermark-screens/OrdersView.tsx`

### 7. Add field-completion awareness

The next real “computer-use-like” step is not autonomous clicking. It is knowing whether a required field is done.

Add demo state for:

- refusal reason entered
- supervisor notification logged
- wound photo attached
- provider callback status captured

Then let the sidecar react:

- `missing`
- `partially complete`
- `ready to continue`

Files:

- `src/components/demo/eldermark-sidecar/eldermarkWorkflowState.ts`
- `src/components/demo/EldermarkReplica.tsx`
- `src/components/demo/eldermark-sidecar/DocumentationChecklist.tsx`
- `src/components/demo/eldermark-sidecar/FieldGuideCard.tsx`

### 8. Make the helper explain why it changed

The sidecar should be a little more explicit about what it is reacting to.

Add a small panel like:

- `Detected from current screen`
- `Resident chart open`
- `MAR tab active`
- `Notification note incomplete`

This makes the intelligence legible.

Files:

- `src/components/demo/eldermark-sidecar/DetectedScreenPill.tsx`
- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`

### 9. Polish one scenario until it feels airtight

The best first scenario is still:

- `Medication refusal with rising agitation`

It should feel coherent end to end:

1. select resident
2. helper recognizes the chart context
3. helper moves to MAR
4. helper tracks refusal entry
5. helper requires notification note
6. helper lands on completion

Files:

- `src/components/demo/eldermark-sidecar/eldermarkSidecarData.ts`
- `src/components/demo/EldermarkReplica.tsx`

---

## Recommended Build Order From Here

This is the cleanest sequence.

### Phase A

- replace simulator pills with in-surface actions
- add clearer screen-specific mock views

Why:

- biggest demo improvement
- makes the helper feel tied to Eldermark itself

### Phase B

- add field-completion state
- make the sidecar react to missing or completed fields

Why:

- this is the first real step toward “almost computer-use-level help”

### Phase C

- add detection explanation
- polish one full scenario

Why:

- better pitch value
- easier to narrate

---

## Good Enough For Demo

The sidecar is “demo good” when all of this is true:

- selecting a resident changes helper context
- changing Eldermark screens changes helper guidance
- helper can say `you are here`
- helper can say `next do this`
- helper can say `this is the wrong screen`
- helper can detect at least one missing field
- one scenario runs start to finish without confusion
- the panel feels like a live companion, not a static notes rail

This is the minimum convincing version.

---

## Real Product Steps

These come after the demo feels strong.

### 10. Add confidence scoring

Every detected screen match should carry:

- confidence score
- matched anchors
- fallback if uncertain

Files:

- `src/components/demo/eldermark-sidecar/eldermarkDetectionTypes.ts`
- `src/components/demo/eldermark-sidecar/eldermarkDetectionEngine.ts`

### 11. Add screen-anchor metadata

Each workflow step should reference:

- expected window title
- expected tab label
- expected visible keywords
- expected fields

This becomes the future real detection layer.

Files:

- `src/components/demo/eldermark-sidecar/eldermarkDetectionConfig.ts`

### 12. Add session memory

Persist:

- resident
- workflow
- completed steps
- unresolved actions
- timestamp

Files:

- `src/lib/demoMemory.ts`

### 13. Add constrained computer-use hooks

Only after the workflow engine and detection model are stable:

- observe current screen
- suggest next click
- validate required fields

Not yet:

- broad autonomous clicking
- open-ended navigation

This should be the last layer, not the first.
