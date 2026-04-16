# Agentic Suite — Next 7 Days Plan

## Goal

Over the next 7 days, build the minimum real foundation for agentic behavior across the suite without drifting into vague chatbot work.

The priority order is:

1. context
2. memory
3. tools
4. grounded agent surfaces
5. evaluation

This follows the right pattern:

- structured context first
- retrieval and memory second
- agent behavior on top
- evals before more autonomy

## Working Principles

- Keep docs and structured data as the system of record
- Keep agent prompts small and high-signal
- Retrieve only the context needed for the current job
- Prefer purpose-built tools over generic wrappers
- Keep agents mostly embedded in product UX, not separate chatbots
- Add human confirmation before consequential actions

## Day 1 — Lock the Context Model

### Objective

Define the context objects every agent surface will rely on.

### Build

- Create a shared suite context model for:
  - resident context
  - incident context
  - workflow context
  - guidance context
  - case memory context
- Define what each app can contribute and consume
- Define the minimal context needed for:
  - incident interpretation
  - guidance explanation
  - ElderMark help
  - case continuity

### Suggested files

- `src/lib/agent-context.ts`
- `src/lib/agent-types.ts`
- `docs/agent-context-model.md`

### Definition of done

- one shared TS model exists
- every future agent surface can point to a typed input shape
- context is explicitly smaller than “entire app state”

## Day 2 — Build the Memory Substrate

### Objective

Set up the local/demo version of cross-suite memory.

### Build

- Create demo data shapes for:
  - case
  - case events
  - action items
  - guidance references
  - handoff summary
- Seed one end-to-end resident case shared across the suite
- Add helper functions to retrieve:
  - active case by resident
  - unresolved items by case
  - prior guidance by case
  - recent event timeline

### Suggested files

- `src/lib/case-memory-types.ts`
- `src/lib/case-memory-data.ts`
- `src/lib/case-memory-service.ts`

### Definition of done

- Incident Center, Knowledge Hub, and ElderMark Helper can all reference the same fake case
- the suite has one shared continuity thread

## Day 3 — Build the Tool Layer

### Objective

Create a small set of high-value “agent tools” as plain functions/services.

### Build

- Implement narrow tools for:
  - `getActiveCaseContext(residentId)`
  - `getGuidanceProvenance(caseId)`
  - `getIncidentSummary(incidentId)`
  - `getUnresolvedItems(caseId)`
  - `getEldermarkHelp(screenId, workflowId)`
- Keep outputs structured and concise
- Do not build a generic tool kitchen sink

### Suggested files

- `src/lib/agent-tools.ts`
- `src/lib/agent-tool-results.ts`

### Definition of done

- there are 4–6 clear tools
- each returns exactly the context one UI agent surface needs

## Day 4 — Add the First Agent Surfaces

### Objective

Embed small, grounded agent outputs in the products.

### Build

- `Incident Center`
  - add an agent interpretation panel:
    - key facts
    - severity
    - next operational actions
- `Knowledge Hub`
  - add a `Why this guidance` block:
    - why the SOP applies
    - what it means operationally
- `ElderMark Helper`
  - make the helper modal answer:
    - how do I do this here?
    - what do I need before leaving this screen?

### Suggested files

- `src/components/views/IncidentCenterView.tsx`
- `src/components/views/DemoView.tsx`
- `src/components/demo/eldermark-sidecar/HelperChatPanel.tsx`
- optionally:
  - `src/components/agents/IncidentAgentPanel.tsx`
  - `src/components/agents/GuidanceAgentPanel.tsx`

### Definition of done

- each product has one embedded agent moment
- none of them feel like a generic chatbot

## Day 5 — Add Case Continuity UI

### Objective

Show how the suite remembers work across products and shifts.

### Build

- Add a `Resume case` or `What’s open` card in ElderMark Helper
- Add a `Previously retrieved for this case` indicator in Knowledge Hub
- Add a `Case memory` or `Open follow-up` section in Incident Center

### Suggested files

- `src/components/demo/eldermark-sidecar/EldermarkSidecar.tsx`
- `src/components/views/IncidentCenterView.tsx`
- `src/components/views/DemoView.tsx`
- `src/components/case-memory/ResumeCaseCard.tsx`

### Definition of done

- the user can feel one case moving across the suite
- continuity is visible, not just described

## Day 6 — Add an Eval Harness

### Objective

Create scenario-driven tests for the agent layer before adding more autonomy.

### Build

- Define 5–10 evaluation scenarios:
  - incident with compliance follow-up
  - behavioral escalation
  - medication refusal
  - repeated guidance retrieval
  - ElderMark wrong-screen help
- For each scenario, define expected outputs:
  - correct severity
  - correct SOP match
  - correct unresolved items
  - correct next-step guidance
- Build a simple local eval harness around the structured tool outputs

### Suggested files

- `docs/agent-eval-scenarios.md`
- `src/lib/agent-evals.ts`
- `src/lib/agent-eval-fixtures.ts`

### Definition of done

- you can run a basic scenario suite
- agent changes can be judged against expected workflow outcomes

## Day 7 — Tighten the Demo Story

### Objective

Turn the technical foundation into a coherent demo.

### Build

- Ensure one resident/case appears across:
  - Incident Center
  - Knowledge Hub
  - ElderMark Helper
- Add consistent `Agent` treatment across surfaces
- Add one final continuity callback:
  - what happened
  - what guidance was used
  - what remains open
- Script the click path and narration

### Suggested files

- `docs/agentic-demo-script.md`
- `src/components/views/HomeView.tsx`
- `src/components/views/IncidentCenterView.tsx`
- `src/components/views/DemoView.tsx`
- `src/components/demo/EldermarkReplica.tsx`

### Definition of done

- the suite demos as one connected operational loop
- the agent layer feels practical, not theatrical

## What Not To Build This Week

- fully autonomous EHR interaction
- giant knowledge migration
- broad semantic search
- omnipresent agent chat
- always-on proactive alerts everywhere
- LLM summaries in critical operational paths

## Best Outcome By End Of Week

By the end of the week, the suite should have:

- a shared context model
- a shared demo memory model
- a small tool layer
- three embedded agent moments
- one visible continuity layer
- an eval harness
- a coherent end-to-end demo story

That is enough to make the agent strategy feel real.

## External References

These ideas align with current guidance on:

- context engineering and keeping context small and structured
- docs as the system of record
- purpose-built tools for agents
- human-steered harness design

Helpful references:

- Anthropic: Effective context engineering for AI agents
- Anthropic: Writing effective tools for AI agents
- OpenAI: Harness engineering
- OpenAI cookbook: context engineering / personalization patterns
