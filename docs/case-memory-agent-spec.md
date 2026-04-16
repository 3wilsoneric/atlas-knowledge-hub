# Case Memory Agent — Product & Engineering Spec

## Executive Summary

The Case Memory Agent is a cross-suite context layer that answers one question every shift:

`What do I need to know to continue this work without starting over?`

It is not a chatbot, not an AI assistant, and not a replacement for the EHR. It is a structured, queryable memory that captures what happened, what guidance was applied, what was decided, and what is still open, tied to specific residents, incidents, and operational workflows.

## 1. Product Definition

### What It Is

A persistent, cross-product operational memory that tracks the state of active cases across Incident Center, Knowledge Hub, and ElderMark Helper. It knows:

- What incident or situation triggered work
- What guidance was retrieved and applied
- What EHR steps were completed or skipped
- What is unresolved, delegated, or awaiting follow-up
- Who did what, and when

### What User Problem It Solves

Behavioral health operations run on shift-based teams with high staff turnover and complex, multi-day cases. The problem is not that staff do not know what to do. It is that when a shift changes, or an incident spans three days, or a supervisor picks up a case mid-stream, the operational context evaporates. What was documented lives in the EHR. What was worked, what guidance was pulled, what was attempted, what failed, what is pending, lives nowhere.

Specific pain points:

- Night shift does not know what daytime staff already tried
- Supervisors called in for escalation have no context without a phone call
- Staff re-pull the same Knowledge Hub guidance because they do not know it was already applied
- Follow-up actions from incident reports go untracked between shifts
- De-escalation context, what worked and what did not, is not accessible to the next person on shift

### Why Behavioral Health Specifically

BH operations are distinct from general healthcare in several ways that make this harder and more important:

- Incidents are often behavioral, not clinical. What happened yesterday directly predicts risk today: aggression patterns, triggers, escalation history
- Regulatory follow-up windows are tight. Incident reports often require supervisor sign-off, state notification, or care plan updates within 24–72 hours
- De-escalation is a learned, contextual skill. What works for a specific resident is institutional knowledge that currently lives in individual staff heads
- Staffing volatility is high. PRN and agency staff regularly work with residents they have never seen before
- Supervision and compliance are intertwined. Clinical supervisors need visibility into what happened and what was done about it

### What It Should Do

| Do | Don’t Do |
|---|---|
| Record what guidance was retrieved and from where | Write to the EHR autonomously |
| Track open action items from incidents | Interpret clinical findings |
| Surface unresolved items at shift start | Send notifications without user context |
| Summarize case state in plain language | Create or close incident records |
| Link incident → guidance → EHR workflow steps | Replace supervisor judgment |
| Flag compliance follow-up windows approaching | Store PHI beyond what the session requires |
| Allow a supervisor to see full case timeline | Auto-escalate without a human trigger |

## 2. Cross-Product Role

### The System-of-Record vs. Memory-of-Work Distinction

This is the most important framing decision in the architecture.

System of record = ElderMark (the EHR/eMAR). What is documented there is legally authoritative. The Case Memory Agent does not compete with it, shadow it, or duplicate it.

Memory of work = Case Memory Agent. What staff did within the suite, what they looked up, what guidance they applied, what workflow steps they took, what they flagged, what they left open, is what the agent captures.

The EHR knows what was charted. The Case Memory Agent knows what was worked.

### How Each Product Connects

```text
Incident Center ──────────────────────────────────────────────┐
  emits: incident created, routed, escalated, resolved        │
  receives: open items list, prior incident context           │
                                                              ▼
Knowledge Hub ────────────────────────────────────────────► Case Memory Agent
  emits: guidance retrieved, SOP referenced, policy applied  (cross-suite context layer)
  receives: "what guidance was already pulled for this case"  ▲
                                                              │
ElderMark Helper ─────────────────────────────────────────────┘
  emits: workflow step completed, field warned, step skipped
  receives: "what's still unresolved in this resident's case"
```

### What Is Shared Across the Suite

- Resident case state: active cases, open actions, recent incidents
- Guidance provenance: which SOPs were pulled for which situations
- Unresolved item list: what was flagged but not completed
- Shift handoff summaries: structured snapshot of what needs to continue
- Compliance windows: follow-up deadlines from incidents

## 3. Memory Model

### Core Entities

```text
Case
  ├── resident_id (reference, not PHI storage)
  ├── case_type: incident | behavioral | medication | compliance | general
  ├── status: active | pending_followup | resolved | escalated
  ├── opened_at, opened_by
  ├── last_activity_at
  ├── compliance_window_deadline (nullable)
  └── linked_incident_id (nullable, FK to Incident Center)

Event (append-only log, the spine of memory)
  ├── case_id
  ├── event_type: (see taxonomy below)
  ├── actor: staff_id + role
  ├── source_product: incident_center | knowledge_hub | eldermark_helper
  ├── timestamp
  ├── structured_payload (typed JSON per event_type)
  └── summary_text (human-readable, 1–2 sentences, generated)

ActionItem
  ├── case_id
  ├── description
  ├── created_by, created_at
  ├── assigned_to (nullable)
  ├── due_at (nullable)
  ├── status: open | resolved | delegated | expired
  └── source_event_id

GuidanceReference
  ├── case_id
  ├── knowledge_hub_doc_id
  ├── doc_title, section_ref
  ├── retrieved_by, retrieved_at
  └── applied: bool

ShiftHandoff (materialized snapshot)
  ├── case_id
  ├── generated_at, generated_by (system or staff)
  ├── shift_end
  ├── summary (generated narrative, 3–6 sentences)
  ├── open_action_items: ActionItem[]
  ├── compliance_flags: string[]
  └── last_known_state (structured)
```

### EventType Taxonomy

- `INCIDENT_OPENED`
- `INCIDENT_ESCALATED`
- `INCIDENT_RESOLVED`
- `GUIDANCE_RETRIEVED` (which SOP, which version, which query triggered it)
- `GUIDANCE_APPLIED` (staff confirmed they applied it)
- `WORKFLOW_STEP_COMPLETED` (ElderMark Helper step)
- `WORKFLOW_STEP_SKIPPED` (with reason if captured)
- `ACTION_ITEM_CREATED`
- `ACTION_ITEM_RESOLVED`
- `ACTION_ITEM_DELEGATED`
- `SHIFT_HANDOFF_GENERATED`
- `SUPERVISOR_NOTIFIED`
- `COMPLIANCE_FLAG_SET`
- `COMPLIANCE_FLAG_CLEARED`
- `NOTE_ADDED` (free text, staff-authored)

### Structured vs. Unstructured

| Structured | Unstructured |
|---|---|
| Action items with due dates | Handoff narrative summaries |
| Compliance window deadlines | “What happened” case description |
| Event type + source product | De-escalation context notes |
| Incident linkage | Staff free-text notes |
| Guidance doc references | Session summaries |

### Ephemeral vs. Persistent

| Ephemeral (session-scoped) | Persistent (retained) |
|---|---|
| What the user is currently looking at | Case events log |
| Live ElderMark workflow state | Action items |
| Real-time incident feed | Handoff snapshots |
| Unconfirmed guidance retrieval | Compliance flags |

## 4. User Experience

### Where Users See Memory

- `Incident Center`
  A `Case History` panel on any incident record showing prior related incidents for that resident, guidance already pulled, and open follow-up items from prior incidents.

- `Knowledge Hub`
  A subtle `Already retrieved for this case` indicator when a staff member pulls a doc that was already applied in the current case context. Prevents re-pulling and signals continuity.

- `ElderMark Helper`
  A `Resume` card at session start for any resident with an active case. Shows what is unresolved and what workflow steps were last taken.

- `Dedicated Handoff View`
  A shift-boundary screen, can live in any product or as a standalone route, showing all active cases with unresolved items, organized by urgency.

### Shift Handoff Flow

`15–30 min before shift end, or on demand`

```text
Staff opens Handoff View →

Active Cases (3)
─────────────────────────────────────────────────────
RESIDENT A  │ Incident: Behavioral escalation yesterday
            │ Status: Awaiting supervisor sign-off (due in 4 hrs)
            │ Open items: (2) Med refusal documented, PRN not yet charted
            │ Last guidance: Agitation protocol SOP-BH-14 applied
            │ [View full case]  [Add note]
─────────────────────────────────────────────────────
RESIDENT B  │ Incident: Elopement attempt (resolved)
            │ Status: Compliance follow-up window closes in 18 hrs
            │ Open items: (1) State notification not yet confirmed
            │ [View full case]
─────────────────────────────────────────────────────
RESIDENT C  │ Routine case: medication reconciliation in progress
            │ Open items: (1) Pharmacist callback pending
            │ [View full case]

[Generate Handoff Summary]  →  Creates a ShiftHandoff record
                               Optionally shares with incoming shift lead
```

### “Resume This Case” Flow

When a staff member opens ElderMark Helper for a resident with an active case:

```text
┌─────────────────────────────────────────────────────────┐
│  Active Case — Resident A                              │
│  Opened: Yesterday 2:14 PM by J. Torres                │
│                                                         │
│  Last worked: Last night 11:42 PM (Day shift handoff)  │
│                                                         │
│  What's open:                                          │
│  • PRN administration not yet charted                  │
│  • Supervisor sign-off pending (due 6:00 AM)           │
│                                                         │
│  What was done:                                        │
│  • Agitation protocol applied (SOP-BH-14)              │
│  • Incident report filed, routed to clinical supervisor│
│                                                         │
│  [Continue where we left off]  [View full timeline]    │
└─────────────────────────────────────────────────────────┘
```

### Presenting Unresolved Items Without Overwhelming

Key design rules:

- Maximum 3 items surfaced by default, with a `show all` expand
- Urgency ordering: compliance deadlines first, then delegated items, then general open items
- Suppress resolved-adjacent items. If a supervisor signed off, do not show the item as open
- No badge counts on nav. Do not add red dots to everything. Surface context on entry to relevant screens only
- Distinguish `needs action` from `in progress` with color or label coding, not just a list

## 5. Agentic Behavior

### What It Should Actively Do (Safe + High-Value)

| Behavior | Trigger | Value |
|---|---|---|
| Generate shift handoff summary | Shift boundary or staff request | Continuity |
| Surface `Resume` card in ElderMark Helper | Opening a resident with active case | Continuity |
| Append guidance retrieval to case automatically | Knowledge Hub doc opened in case context | Provenance |
| Flag approaching compliance windows | Time-based, tied to incident type | Compliance |
| Mark action item created when incident is routed | Incident Center routing event | Reduces manual tracking |

### What It Should Only Do On Demand

| Behavior | Why On-Demand Only |
|---|---|
| Generate full case narrative | May be wrong; staff should request it |
| Assign action items to specific staff | Requires human judgment |
| Mark a case resolved | Consequential; needs explicit confirmation |
| Send handoff to incoming shift | Staff should control what is shared |
| Retrieve related historical incidents | Contextual, not always relevant |

### What to Avoid

| Behavior | Why |
|---|---|
| Proactively messaging staff about open items | Noisy; undermines attention |
| Auto-creating EHR notes | Never touch the system of record |
| “Watching” staff activity and annotating in real-time | Creepy; undermines trust |
| Inferring clinical status from behavioral notes | Outside scope; liability |
| Flagging staff by name for missed actions | HR/liability minefield |
| Learning from behavior without transparency | Trust-destroying if discovered |

## 6. Behavioral Health Specifics

### How This Differs from Generic Healthcare Memory

Generic healthcare memory systems track clinical state: diagnoses, medications, care plans. The Case Memory Agent tracks operational state: what was worked, who worked it, what guidance was applied, what is open.

In BH specifically:

- Incidents are first-class objects, not just clinical events. A behavioral incident creates a multi-day operational workflow that spans documentation, supervision, state reporting, and care plan review. The memory model must treat this workflow as a unit.
- De-escalation context is operationally critical and currently lives nowhere. If staff know that Resident A escalates when their routine is disrupted, but that person-level knowledge is not captured in the operational layer, every agency or PRN staff member starts blind.
- Supervision is compliance-linked. In BH, supervisor review of incidents is not just best practice, it is often a regulatory requirement with a time window. The memory model must track this explicitly.

### BH-Specific Continuity Problems This Solves

| Problem | How Agent Addresses It |
|---|---|
| Night shift unaware of daytime behavioral incident | Resume card + handoff view |
| PRN staff have no behavioral context | De-escalation notes surfaced in ElderMark Helper |
| Compliance follow-up missed across shift change | Compliance window tracking with expiry flags |
| Supervisor called in blind | Full case timeline available on demand |
| Same SOP pulled multiple times per case | Guidance provenance tracking |
| Action items from incident reports disappear | Structured `ActionItem` entity with status |

### Compliance-Sensitive Handling

- Compliance windows are typed, for example `state notification within 24 hrs` or `supervisor sign-off within 72 hrs`, and derived from incident type at creation time
- The agent flags but does not complete. It never marks a compliance item resolved without explicit staff action
- Events log is append-only and timestamped, suitable for audit trail export
- No PHI is stored in memory, only resident identifiers and operational references

## 7. Engineering Architecture

### Data Model Summary

```text
PostgreSQL (primary store)
├── cases                    (core case entity)
├── case_events              (append-only event log, partitioned by created_at)
├── action_items             (FK to case, FK to source event)
├── guidance_references      (FK to case, FK to knowledge_hub doc)
├── shift_handoffs           (materialized snapshots)
└── compliance_flags         (FK to case, typed, with deadline)

Redis (ephemeral)
├── active_session_context   (current user + resident + case context, TTL 4hr)
└── handoff_drafts           (in-progress handoff generation, TTL 24hr)

Vector store (pgvector or Pinecone)
└── case_event_embeddings    (for semantic search: "what happened with this resident last month")
```

### Services / Components

```text
CaseMemoryService (core)
├── createCase()
├── appendEvent()
├── resolveActionItem()
├── getActiveCases(staffId, shiftContext)
├── getCaseTimeline(caseId)
└── getResumptionContext(residentId) → ShiftHandoff-like snapshot

HandoffService
├── generateHandoffSummary(caseIds[]) → LLM-assisted narrative
├── publishHandoff(handoffId, recipients[])
└── archiveHandoff(handoffId)

ComplianceWindowService
├── onIncidentCreated(incident) → derive + persist compliance flags
├── scanExpiringWindows() → cron, returns flags due in next 4hrs
└── clearComplianceFlag(flagId, resolvedBy)

EventEmitter integrations (one per product)
├── IncidentCenterEmitter → listens to IC webhooks/events
├── KnowledgeHubEmitter  → listens to guidance retrieval events
└── EldermarkHelperEmitter → listens to workflow step events

MemoryRetrievalService
├── getGuidanceProvenance(caseId) → what SOPs were used
├── searchCaseHistory(residentId, query) → semantic search over events
└── getUnresolvedItems(caseId | staffId | shiftId)

SummaryGenerationService (LLM-backed)
├── summarizeEvent(event) → 1–2 sentence human-readable description
├── generateHandoffNarrative(caseId) → 3–6 sentence handoff text
└── generateResumptionCard(caseId) → structured "here's where you are"
```

### Memory Lifecycle

```text
CREATE:  Product event → EventEmitter → CaseMemoryService.appendEvent()
                                     → SummaryGenerationService.summarizeEvent() (async)
                                     → ComplianceWindowService check (if incident type)

UPDATE:  Staff action (resolve item, add note, confirm guidance applied)
         → appendEvent() with RESOLUTION event type
         → ActionItem status updated

SUMMARIZE: On demand or at shift boundary
           → HandoffService.generateHandoffSummary()
           → LLM call with structured case context (not raw PHI)
           → Stored as ShiftHandoff record

RETRIEVE: Staff opens relevant screen
          → MemoryRetrievalService.getResumptionContext()
          → Returns typed snapshot: open items + recent events + compliance flags
          → Rendered as Resume card or Handoff view

EXPIRE:   ComplianceWindowService cron
          → Flags past deadline with EXPIRED status
          → Surfaced differently than open items (historical, not actionable)
```

### Integration Pattern

Each product integrates via thin event emission. They do not call Case Memory directly in the request path. They emit events asynchronously. Case Memory consumes them and updates state. This keeps the memory layer decoupled and prevents it from becoming a latency dependency.

```text
Knowledge Hub:   POST /internal/case-memory/events  (guidance_retrieved)
Incident Center: POST /internal/case-memory/events  (incident_opened, escalated, resolved)
ElderMark Helper: POST /internal/case-memory/events  (workflow_step_completed, skipped)

Case Memory → responds to GET queries from each product:
  GET /case-memory/resident/:id/active-case    → Resume card data
  GET /case-memory/staff/:id/handoff-view      → Shift handoff list
  GET /case-memory/case/:id/timeline           → Full event log
```

## 8. MVP to Beta Path

### V1 — Narrowest Useful Thing (4–6 weeks)

Scope: Incident Center only. One product. Real value, low risk.

Build:

- Case, Event, ActionItem entities
- IncidentCenterEmitter — listen to incident created, escalated, resolved
- ComplianceWindowService — derive deadlines from incident type
- Static handoff view inside Incident Center — list of active incidents with open action items and compliance windows
- Manual action item creation by staff

What you learn:

- Do staff actually use the handoff view?
- Are compliance windows derived correctly?
- Is the action item model the right shape?

Do not build:

- LLM summaries
- Cross-product integration
- Semantic search
- Resume card

### V1.5 — Add Knowledge Hub Provenance (2–3 weeks)

Build:

- KnowledgeHubEmitter — append guidance retrieval events when docs are opened in incident context
- GuidanceReference entity
- `Already retrieved` indicator in Knowledge Hub
- Guidance provenance panel in Incident Center case view

What you learn:

- Is context-linking actually useful?
- Do staff notice when guidance was already applied?

### Beta — Full Cross-Suite + Handoff Summaries (6–8 weeks)

Build:

- ElderMarkHelperEmitter + Resume card in ElderMark Helper
- HandoffService with LLM-generated summaries
- ShiftHandoff record + publishable handoff view
- MemoryRetrievalService with basic semantic search
- Compliance flag expiry + escalation (flag → visual urgency change)

What you learn:

- Does LLM-generated summary quality meet clinical/operational bar?
- Does the Resume card change behavior in ElderMark sessions?
- Is cross-product continuity felt by staff?

### Later (Post-Beta)

- De-escalation context notes (structured, resident-specific)
- Historical incident pattern surfacing (`Resident A has had 3 behavioral incidents in the last 30 days`)
- Supervisor-specific dashboard (cross-resident case status view)
- Audit trail export for compliance review
- Mobile-optimized handoff view for Incident Center mobile

## Risks and Failure Modes

| Risk | Likelihood | Impact | Mitigation |
|---|---:|---:|---|
| LLM summaries contain errors that affect care decisions | Medium | High | Summaries clearly labeled as generated; staff always see source events |
| Staff distrust the memory layer if it surfaces stale data | High | High | Show timestamps everywhere; make staleness visible |
| Compliance window derivation logic is wrong | Medium | High | Validate with compliance team before V1 launch; allow manual override |
| Event emission failures cause gaps in memory | Medium | Medium | Events are fire-and-forget with dead-letter queue; gaps visible in timeline |
| PHI handling mistakes in LLM summary calls | Low | Critical | Summaries generated from structured event types + identifiers only, not clinical text |
| Staff use memory layer as a substitute for EHR documentation | Low but possible | Critical | Explicit, permanent UI language: `This is not a clinical record` |
| Scope creep into clinical decision support | Medium | High | Hard product boundary: operational memory only, never clinical inference |

## Recommendation: What to Build First

Build the Incident Center handoff view with compliance window tracking.

Why this is the right first cut:

- It solves a known, specific pain point. Compliance follow-up from behavioral incidents is the highest-stakes gap in shift handoffs
- It requires no LLM in the critical path. The V1 handoff view is a structured query against typed data, not a generative summary
- It generates real data. The event log you build for V1 becomes the substrate for everything else: semantic search, summaries, resume cards
- It has a clear success metric. Compliance windows flagged vs. missed; action items resolved before expiry
- It is low trust-risk. Staff see it as a list, not an AI system, which means adoption friction is lower

Do not start with the LLM handoff summary. That is a polish feature on top of a data layer that does not exist yet. Build the data layer first, prove it has the right shape, then generate summaries from it.
