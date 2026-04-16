# Case Memory Agent — Product & Architecture Spec

## Purpose

The Case Memory Agent is the cross-suite operational memory for the behavioral health platform.

Its core job is simple:

`Preserve continuity of work across incidents, guidance, charting, supervision, and shift changes.`

It answers:

- What happened?
- What guidance was retrieved?
- What was done?
- What is still open?
- What does the next person need to know?

This is not an EHR, not a chatbot, and not a shadow chart.

## Product Definition

### What It Is

A persistent, queryable memory layer shared by:

- `Incident Center`
- `Knowledge Hub`
- `ElderMark Helper`

It records operational work, not legal charting.

It should know:

- what incident or situation triggered work
- what SOPs, policies, or workflow guides were retrieved
- what workflow steps were completed, skipped, or deferred
- what action items and follow-ups remain open
- which deadlines or compliance windows are approaching
- who worked the case and when

### What It Is Not

It must not become:

- a second clinical record
- an EHR replacement
- a generic AI assistant
- an auto-documentation engine
- a passive surveillance system
- a system that closes cases or clears compliance items without a human

### Core Boundary

The most important distinction is:

- `System of record` = ElderMark / EHR / eMAR
- `Memory of work` = Case Memory Agent

The EHR knows what was charted.
The Case Memory Agent knows what was worked.

## Why This Matters in Behavioral Health

Behavioral health operations have unusually high continuity risk because:

- incidents are often behavioral, not just clinical
- de-escalation context is person-specific and easily lost
- shift changes are frequent
- PRN and agency staff may be unfamiliar with the resident
- supervisor review and compliance deadlines often cross multiple shifts

Common failures this should reduce:

- same SOP pulled repeatedly because no one knows it was already used
- unresolved incident follow-up disappearing across shifts
- supervisors stepping into escalations with no context
- staff not knowing what was already tried with a resident
- compliance-sensitive items missed because they were not carried forward

## Cross-Suite Role

### Incident Center

Incident Center starts the operational thread.

It should emit:

- incident opened
- incident escalated
- incident resolved
- action items created from routing

It should receive:

- open case context
- prior related incidents
- unresolved items
- compliance window state

### Knowledge Hub

Knowledge Hub provides guidance provenance.

It should emit:

- guidance retrieved
- guidance applied
- SOP or policy referenced

It should receive:

- already retrieved for this case
- prior guidance used in the same case
- relevant guidance context for an active incident

### ElderMark Helper

ElderMark Helper provides workflow continuity inside the operational system.

It should emit:

- workflow step completed
- workflow step skipped
- missing required step or field warning
- session resumed for an active case

It should receive:

- resume context
- unresolved items for the resident or case
- last guidance applied
- active follow-up expectations

## Product Principles

### Preserve the EHR Boundary

Never compete with or silently write into the legal chart.

### Record First, Interpret Later

Reliable event capture matters more than clever AI summaries.

### Structured Before Generative

Anything that drives urgency, routing, filtering, compliance, or handoff should be structured data first.

### Show Provenance and Freshness

Users should always be able to see:

- where something came from
- when it happened
- whether it is still current

### Human Confirmation for Consequential Actions

The agent may summarize, surface, suggest, and remind.
It must not autonomously:

- resolve a case
- clear a compliance obligation
- assign blame
- write to the EHR

## Memory Model

### Core Entities

- `Case`
  One operational thread for a resident/workflow/incident context.

- `CaseEvent`
  Append-only event log; the spine of memory.

- `ActionItem`
  A structured unresolved or assigned task tied to a case.

- `GuidanceReference`
  A record of which SOP, policy, or workflow guide was retrieved or applied.

- `ShiftHandoff`
  A materialized snapshot for continuity at shift boundaries.

- `ComplianceFlag`
  Typed deadline-bearing follow-up obligations.

### What Should Be Structured

- case status
- incident linkage
- event type
- source product
- action items
- deadlines
- guidance references
- completion state

### What Can Be Narrative

- shift handoff summaries
- event summaries
- de-escalation context notes
- free-text staff notes

## User Experience

### Primary Surfaces

- `Incident Center`
  Case history panel, open items, deadline state, guidance provenance.

- `Knowledge Hub`
  “Already retrieved for this case” and “guidance already applied” indicators.

- `ElderMark Helper`
  Resume card for active case context.

- `Handoff View`
  Dedicated unresolved-case overview by urgency and shift relevance.

### Resume Experience

The resume experience should answer:

- what is open
- what was done
- what deadline is closest
- what the next person should continue

### Handoff Experience

The handoff experience should:

- surface only the most urgent unresolved items first
- default to three or fewer key items per case
- make deadlines explicit
- avoid noisy nav badges or omnipresent alerts

## Agentic Behavior

### Good Agentic Behavior

- generate handoff summaries on request or at shift boundary
- append event summaries asynchronously
- surface resume context when a staff member opens an active case
- flag upcoming compliance windows
- remind the user what remains unresolved

### On-Demand Only

- generate a full case narrative
- search related historical cases
- assign an action item
- resolve a case
- share a handoff

### Avoid

- constant proactive interruption
- hidden inference of clinical state
- auto-documenting into the EHR
- staff-performance monitoring behavior

## Knowledge Layer Relationship

The full system is both:

- a `knowledge layer`
- a `memory layer`

### Knowledge Layer

The knowledge layer answers:

`What is the approved guidance for this kind of situation?`

Minimum viable knowledge corpus should start with:

- incident response SOPs
- de-escalation playbooks
- compliance follow-up procedures
- ElderMark workflow guides
- handoff standards
- role-specific quick guides

### Memory Layer

The memory layer answers:

`What happened in this specific case, what guidance was used, and what is still open?`

### Why Both Matter

Without knowledge, memory lacks guidance provenance.
Without memory, knowledge has no continuity.

## Recommended Initial Scope

### Best First Release

Start with `Incident Center` and solve:

`Incident follow-up continuity with deadline visibility and handoff support.`

That means:

- case entity
- append-only event log
- action items
- compliance flags
- incident case timeline
- handoff view
- minimal knowledge links

### Do Not Start With

- giant wiki migration
- LLM summaries in the critical path
- semantic search first
- broad automation
- autonomous case management

## MVP to Beta Path

### V1

Incident Center only.

Build:

- cases
- case events
- action items
- compliance flags
- incident event ingestion
- incident handoff view

### V1.5

Add Knowledge Hub provenance.

Build:

- guidance references
- guidance retrieval events
- already-retrieved indicators

### Beta

Add cross-suite continuity.

Build:

- ElderMark Helper resume context
- generated handoff summaries
- handoff publishing
- basic semantic search over case history

## Risks

- summaries may be wrong if structured memory is weak
- stale case state will destroy trust quickly
- deadline derivation errors can create operational risk
- event ingestion gaps can create silent continuity failures
- scope creep into clinical decision support is dangerous

## Recommendation

Build the structured event and handoff layer first.

Do not start with the LLM summary.
Do not start with the giant knowledge migration.

First prove:

- the event model is right
- the action item model is right
- the deadline model is right
- staff actually use handoff and resume context
