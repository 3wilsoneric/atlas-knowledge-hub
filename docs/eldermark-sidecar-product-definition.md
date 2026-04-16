# Eldermark Sidecar Product Definition

## What It Is

The Eldermark sidecar is not a second charting product.

It is a lightweight EHR/eMAR workflow helper that sits beside Eldermark and does three things:

1. `Orient`
- tell the user where they are
- tell the user whether that is the right place

2. `Direct`
- tell the user the next action to take in Eldermark
- keep that instruction short and specific

3. `Guard`
- tell the user what they must not miss before leaving the screen
- surface policy or knowledge-base help only when needed

That is the product.

It should feel like:

- a tooltip layer
- a workflow coach
- a high-confidence guide

It should not feel like:

- a second dashboard
- a giant knowledge panel
- a separate documentation workspace

---

## What The Current Demo Does

Right now the demo does a few useful things, but the product definition is still blurry.

It currently:

- tracks fake Eldermark screens
- maps the current screen to a workflow step
- shows whether the user is on path or off path
- suggests a next action
- shows some supporting context
- shows helper details and a helper chat panel

What it does not yet do well:

- make the next action feel operationally essential
- clearly separate core guidance from optional supporting knowledge
- behave like a tight tooltip/helper instead of a mini-app
- show specific completion gates tied to the current screen

So the current version is:

- a decent context-aware sidecar shell
- not yet a sharply grounded EHR/eMAR helper

---

## What It Should Do In The Demo

For the demo, the sidecar should have one job:

`Help a staff member move through Eldermark correctly for one operational workflow.`

That means the visible flow should be:

1. `Detected screen`
- tiny status line
- example: `Detected screen: MAR`

2. `Next action`
- the most prominent card
- example: `Record the refusal reason before leaving MAR`

3. `What must be captured`
- 2-3 short bullets
- example:
  - refusal reason
  - agitation during prompting
  - supervisor notification status

4. `Ask helper`
- optional, secondary
- the place to ask:
  - what does this field mean
  - why is this required
  - what policy supports this

5. `Knowledge basis`
- hidden behind expand/click
- only shown when the user wants supporting SOP/policy context

This is much tighter than the current sidecar.

---

## Product Principle

The sidecar should answer:

- `Where am I?`
- `What do I do next?`
- `What do I need before I leave this screen?`
- `If I’m unsure, what does policy say?`

In that order.

That means:

- software guidance first
- workflow guardrails second
- enterprise knowledge third

Not the reverse.

---

## Recommended Demo Workflow

The best first workflow is still:

`Medication refusal with agitation`

Because it clearly demonstrates:

- chart navigation
- eMAR interaction
- required documentation
- policy-sensitive follow-up

### Demo steps

1. user opens resident chart
2. sidecar says:
   - `Detected screen: Resident chart`
   - `Next action: Open MAR`
3. user opens MAR
4. sidecar says:
   - `Detected screen: MAR`
   - `Next action: Record refusal reason`
   - `Before leaving this screen: reason, behavior, follow-up`
5. user opens notification note
6. sidecar says:
   - `Detected screen: Notification note`
   - `Next action: Log supervisor notification`
7. user completes review
8. sidecar shows:
   - workflow complete
   - saved guidance / case memory concept

This is grounded, useful, and easy to narrate.

---

## Throughput Build Plan

Build this in order.

### Phase 1. Tighten the sidecar shape

Goal:

- make it a helper, not a second app

Changes:

- keep `Detected screen` tiny
- make `Next action` the dominant block
- replace verbose cards with short “before leaving this screen” bullets
- keep `Ask helper` visible but secondary
- hide policy/SOP support behind expandable details

Files:

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
- `src/components/demo/eldermark-sidecar/CurrentTaskCard.tsx`
- `src/components/demo/eldermark-sidecar/HelperDetailsPanel.tsx`
- `src/components/demo/eldermark-sidecar/HelperChatPanel.tsx`
- `src/components/demo/eldermark-sidecar/ScreenContextBanner.tsx`

### Phase 2. Add screen-exit requirements

Goal:

- tie the helper to the real operational risk

Changes:

- each step defines:
  - next action
  - required before leaving
  - escalation trigger

Examples:

- MAR:
  - refusal reason
  - behavior note
  - follow-up plan
- Notification note:
  - supervisor name
  - time
  - direction received

Files:

- `src/components/demo/eldermark-sidecar/eldermarkSidecarData.ts`
- `src/components/demo/eldermark-sidecar/eldermarkSidecarTypes.ts`

### Phase 3. Add completion-state awareness

Goal:

- make the sidecar react to missing items, not just screens

Changes:

- add fake completion flags per screen
- show:
  - `missing`
  - `captured`
  - `ready to continue`

Files:

- `src/components/demo/eldermark-sidecar/eldermarkWorkflowState.ts`
- `src/components/demo/EldermarkReplica.tsx`

### Phase 4. Make helper chat useful

Goal:

- make the chat feel like enterprise knowledge support, not just UI decoration

Allowed questions:

- what do I need before leaving this screen
- why is this required
- what policy supports this
- when do I escalate

Not:

- generic chatbot behavior
- broad open-ended assistant behavior

Files:

- `src/components/demo/eldermark-sidecar/HelperChatPanel.tsx`
- `src/components/demo/eldermark-sidecar/eldermarkSidecarData.ts`

### Phase 5. Collapse optional knowledge

Goal:

- keep SOP/policy help available without overwhelming the operator

Changes:

- show policy basis only on demand
- keep it tied to the current screen or question

Files:

- `src/components/demo/eldermark-sidecar/HelperDetailsPanel.tsx`

---

## Good Demo Definition

This sidecar is demo-good when:

- it feels like a software helper first
- it clearly drives one operational workflow
- it tells the user what to do next in Eldermark
- it tells the user what must be captured before leaving
- it only reveals enterprise knowledge when needed
- it never feels like a second charting application

That is the bar.
