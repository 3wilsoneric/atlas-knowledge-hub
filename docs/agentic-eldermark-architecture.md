# Agentic ElderMark Architecture Notes

This is a short reference for the practical, low-hype direction for making the ElderMark helper more agentic inside the Knowledge Hub product.

## Top 3 Things

### 1. Per-user workflow memory

Do not treat this as a permanently running autonomous agent per user.

Instead, give each user a lightweight persistent context record that stores:

- role
- unit or location
- common workflows
- recent SOPs used
- recent documentation tasks
- unresolved follow-ups
- personal workflow preferences when useful

This creates continuity without the cost, fragility, or unpredictability of a long-running live agent.

### 2. Task-scoped agents

Use agents for bounded jobs, not for everything.

Examples:

- help me handle this medication refusal
- guide me through ElderMark charting
- tell me what documentation is still missing
- summarize what needs to be handed off

The agent should run for the task, produce output, update user context, and stop.

### 3. Structured workflow engine first

The core of the product should be deterministic before it is agentic.

That means the following should be driven by structured logic and content:

- scenario matching
- SOP retrieval
- ElderMark clickpaths
- documentation checklists
- escalation rules
- role-specific workflow expectations

The agent should sit on top of this layer to interpret, summarize, adapt, and guide, but not invent the workflow backbone.

## Four Implementation Phases

### Phase 1: Sidecar + workflow engine + retrieval + per-user memory

Start with a sidecar experience that works on its own.

Core pieces:

- sidecar UI in the app
- deterministic workflow engine
- retrieval over SOPs, policies, forms, and ElderMark tutorial content
- per-user memory and workflow history

This phase should already provide real value without computer use or deep automation.

### Phase 2: Task-scoped agent on top

Once the workflow backbone is stable, add an agent layer that can:

- reason over the current scenario
- summarize next actions
- adapt guidance to role and context
- help with documentation framing
- help identify missing work

This keeps the agent useful while preventing it from becoming the source of truth.

### Phase 3: Limited computer use for screen awareness

Add constrained computer-use capabilities only after the sidecar and workflow logic are solid.

Good early uses:

- detect what ElderMark screen the user is on
- confirm where the user is in a workflow
- update the helper panel based on the current page or screen
- guide the user to the next step

The goal here is awareness and guidance, not broad autonomy.

### Phase 4: Carefully constrained action-taking

Only after the earlier phases are working reliably should the system take actions on the user’s behalf.

If action-taking is added, it should be narrow and explicitly constrained:

- limited to specific stable flows
- observable and reversible where possible
- never the only path to completing required work
- introduced gradually in low-risk areas first

The safest model is:

- deterministic workflow backbone
- agent-guided reasoning
- optional computer-use awareness
- selective action-taking only where justified

## Summary

The right architecture is not “one magical agent per user.”

It is:

- persistent user context
- task-scoped agents
- deterministic workflow logic
- retrieval-backed guidance
- optional, constrained computer use

That is the most practical way to build something useful, maintainable, and safe for ElderMark-oriented behavioral health workflows.
