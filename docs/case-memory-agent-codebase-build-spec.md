# Case Memory Agent — Codebase Build Spec

## Purpose

This document translates the Case Memory Agent product model into implementation primitives for the codebase.

It is the engineering companion to:

- [`/Users/eric/atlas-knowledge-hub/docs/case-memory-agent-product-architecture.md`](/Users/eric/atlas-knowledge-hub/docs/case-memory-agent-product-architecture.md)

Use this as the source document for:

- database schema design
- TypeScript domain types
- Zod contracts
- internal APIs
- event contracts
- workers and projectors
- authorization rules
- read-model design
- implementation sequencing

## Canonical Design Decisions

### Design-First Contracts

Define API and event contracts before handlers.

### Structured Event Backbone

The write model is append-only and event-driven.
Every higher-level feature depends on durable event capture.

### Zod as Runtime Contract Layer

Use Zod for runtime validation and infer TypeScript types from schemas rather than duplicating interfaces.

### Purpose-Built Read Models

Do not mirror the write model blindly.
Build read models around actual screens:

- incident case history
- handoff list
- resume card
- case timeline

### Additive Event Evolution

Prefer versioned, additive event changes.

## Recommended Repository Layout

```text
/apps
  /incident-center
  /knowledge-hub
  /eldermark-helper
/services
  /case-memory
    /src
      /api
        /openapi
        /routes
        /schemas
      /application
        /commands
        /queries
        /services
      /domain
        /cases
        /events
        /action-items
        /compliance
        /guidance
        /handoffs
      /infrastructure
        /db
        /queue
        /auth
        /logging
      /projectors
      /workers
      /policies
      /utils
/packages
  /contracts
    /events
    /api
    /knowledge
  /db
    /migrations
    /generated
  /auth
  /config
  /observability
```

## Canonical Domain Types

### Shared Scalar Aliases

```ts
export type UUID = string
export type TenantId = string
export type ResidentId = string
export type StaffId = string
export type IncidentId = string
export type ISODateTime = string
```

### Enumerations

```ts
export type CaseType =
  | 'incident'
  | 'behavioral'
  | 'medication'
  | 'compliance'
  | 'general'

export type CaseStatus =
  | 'active'
  | 'pending_followup'
  | 'resolved'
  | 'escalated'
  | 'expired'

export type SourceProduct =
  | 'incident_center'
  | 'knowledge_hub'
  | 'eldermark_helper'

export type EventType =
  | 'INCIDENT_OPENED'
  | 'INCIDENT_ESCALATED'
  | 'INCIDENT_RESOLVED'
  | 'GUIDANCE_RETRIEVED'
  | 'GUIDANCE_APPLIED'
  | 'WORKFLOW_STEP_COMPLETED'
  | 'WORKFLOW_STEP_SKIPPED'
  | 'ACTION_ITEM_CREATED'
  | 'ACTION_ITEM_RESOLVED'
  | 'ACTION_ITEM_DELEGATED'
  | 'SHIFT_HANDOFF_GENERATED'
  | 'SUPERVISOR_NOTIFIED'
  | 'COMPLIANCE_FLAG_SET'
  | 'COMPLIANCE_FLAG_CLEARED'
  | 'NOTE_ADDED'
  | 'CASE_STATUS_CHANGED'
  | 'CASE_LINKED_TO_INCIDENT'
  | 'CASE_RESOLVED_CONFIRMED'

export type ActionItemStatus =
  | 'open'
  | 'delegated'
  | 'resolved'
  | 'expired'
  | 'cancelled'

export type ComplianceFlagStatus =
  | 'open'
  | 'cleared'
  | 'expired'
  | 'overridden'

export type KnowledgeDocType =
  | 'sop'
  | 'playbook'
  | 'workflow_guide'
  | 'policy_reference'
  | 'quick_reference'

export type KnowledgeDocStatus =
  | 'draft'
  | 'approved'
  | 'archived'
```

## Core Write-Model Entities

### Case Record

```ts
export interface CaseRecord {
  id: UUID
  tenantId: TenantId
  residentId: ResidentId
  caseType: CaseType
  status: CaseStatus
  linkedIncidentId: IncidentId | null
  openedAt: ISODateTime
  openedBy: StaffId
  lastActivityAt: ISODateTime
  resolvedAt: ISODateTime | null
  resolvedBy: StaffId | null
  priority: string | null
  createdAt: ISODateTime
  updatedAt: ISODateTime
}
```

### Case Event Record

```ts
export interface CaseEventRecord {
  id: UUID
  tenantId: TenantId
  caseId: UUID
  residentId: ResidentId
  linkedIncidentId: IncidentId | null
  eventType: EventType
  eventVersion: number
  sourceProduct: SourceProduct
  sourceEventId: string
  idempotencyKey: string
  actorId: StaffId
  actorRole: string
  occurredAt: ISODateTime
  ingestedAt: ISODateTime
  payloadJson: unknown
  summaryText: string | null
  summaryStatus: 'pending' | 'generated' | 'failed' | null
  createdAt: ISODateTime
}
```

### Action Item Record

```ts
export interface ActionItemRecord {
  id: UUID
  tenantId: TenantId
  caseId: UUID
  sourceEventId: UUID
  description: string
  category: string | null
  createdBy: StaffId
  createdAt: ISODateTime
  assignedTo: StaffId | null
  assignedRole: string | null
  dueAt: ISODateTime | null
  resolvedAt: ISODateTime | null
  resolvedBy: StaffId | null
  status: ActionItemStatus
  resolutionNote: string | null
  updatedAt: ISODateTime
}
```

### Additional Write-Model Tables

Define similar persistent records for:

- `ComplianceFlagRecord`
- `GuidanceReferenceRecord`
- `ShiftHandoffRecord`
- `KnowledgeDocumentRecord`

## Database Model

### PostgreSQL Core Tables

- `cases`
- `case_events`
- `action_items`
- `guidance_references`
- `shift_handoffs`
- `compliance_flags`
- `knowledge_documents`
- `knowledge_document_versions`
- `outbox_events`

### Database Principles

- use append-only event storage for `case_events`
- partition `case_events` by time when needed
- enforce tenant scoping in every table
- carry `resident_id` and `linked_incident_id` on hot-path tables for read efficiency
- use idempotency keys for ingestion safety

### Supporting Infra

- `Redis`
  for ephemeral active session context and handoff draft state

- `pgvector` or external vector store
  only after core structured memory exists

## Event Model

### Event Contract Requirements

Every event should include:

- `eventType`
- `eventVersion`
- `sourceProduct`
- `sourceEventId`
- `idempotencyKey`
- `tenantId`
- `caseId` or enough linkage to resolve one
- `residentId`
- `occurredAt`
- actor metadata
- typed payload

### Event Ingestion Pattern

Use asynchronous event publishing with an outbox pattern.

Products emit:

- Incident Center events
- Knowledge Hub guidance events
- ElderMark Helper workflow events

Case Memory consumes them and updates write tables and projections.

### Product Emitters

- `IncidentCenterEmitter`
  emits incident open, escalate, resolve, route

- `KnowledgeHubEmitter`
  emits guidance retrieved and guidance applied

- `EldermarkHelperEmitter`
  emits workflow step completed, skipped, warning surfaced, case resumed

## Internal API Surfaces

### Write APIs

- `POST /internal/case-memory/events`
  ingest normalized product events

- `POST /internal/case-memory/cases`
  create a case when a product needs an explicit case shell

- `POST /internal/case-memory/action-items`
  create manual action items

- `POST /internal/case-memory/action-items/:id/resolve`
  resolve an action item

### Read APIs

- `GET /case-memory/resident/:id/active-case`
  resume-card payload

- `GET /case-memory/staff/:id/handoff-view`
  shift handoff list

- `GET /case-memory/case/:id/timeline`
  full event log with resolved/open state

- `GET /case-memory/case/:id/guidance`
  guidance provenance for case

- `GET /case-memory/case/:id/open-items`
  unresolved actions and compliance windows

## Read Models

Build read models explicitly for these consumers.

### Incident Case History Read Model

Supports:

- recent events
- open items
- related incidents
- guidance references
- compliance deadlines

### Handoff List Read Model

Supports:

- active cases by team/staff scope
- urgency ordering
- top unresolved items
- latest activity timestamp

### Resume Card Read Model

Supports:

- open items
- last worked timestamp
- recent guidance pulled
- last known workflow state

### Guidance Provenance Read Model

Supports:

- already retrieved indicator
- which SOP was last used
- who retrieved it and when, subject to authorization

## Services

### Core Services

- `CaseMemoryService`
  create/update cases, append events, query case state

- `HandoffService`
  generate and publish structured handoffs

- `ComplianceWindowService`
  derive, scan, expire, and clear compliance flags

- `MemoryRetrievalService`
  assemble resume and timeline read models

- `SummaryGenerationService`
  async event summaries and handoff narratives

### Support Services

- `AuthorizationPolicyService`
- `KnowledgeProvenanceService`
- `EventNormalizerService`
- `OutboxPublisherService`

## Authorization Rules

### Principles

- every record is tenant-scoped
- only role-appropriate users see case details
- supervisor/lead views can see more than frontline views
- generated summaries never reveal more than underlying events allow

### Minimum Matrix

- frontline staff:
  - can see active-case context for assigned or relevant residents
  - can see action items tied to their scope

- supervisors:
  - can see full case timeline in their unit/scope
  - can see compliance flags and action-item delegation state

- compliance/ops leads:
  - can see cross-case handoff and deadline views

## Knowledge Base Requirements

### Minimum Viable Knowledge Corpus

Start small and governed.

Recommended first document groups:

- incident response SOPs
- behavioral escalation playbooks
- compliance follow-up procedures
- ElderMark workflow guides
- shift handoff standards
- role-specific quick references

### Knowledge Metadata

Every document should have:

- `doc_id`
- `title`
- `doc_type`
- `status`
- `owner`
- `approver`
- `effective_date`
- `review_due_date`
- `version`
- `tags`
- `role_scope`

## Build Sequence

### Phase 1

Build:

- `cases`
- `case_events`
- `action_items`
- `compliance_flags`
- Incident Center event ingestion
- handoff read model

Goal:

- prove event backbone and handoff value

### Phase 2

Build:

- `guidance_references`
- Knowledge Hub event ingestion
- already-retrieved indicator

Goal:

- prove knowledge provenance is useful

### Phase 3

Build:

- ElderMark Helper event ingestion
- resume card
- case-memory retrieval into helper

Goal:

- prove cross-suite continuity

### Phase 4

Build:

- summary generation
- semantic retrieval
- supervisor-oriented summary surfaces

Goal:

- add convenience without weakening trust

## Testing Strategy

### Required Test Types

- unit tests for event normalization
- unit tests for compliance deadline derivation
- unit tests for case-state projection
- integration tests for ingestion → projection flow
- idempotency tests for duplicate events
- authorization tests for read surfaces
- fixture-backed tests for handoff rendering

### Acceptance Scenarios

- incident created → case appears in handoff view
- action item created → visible in case history and handoff list
- guidance retrieved → visible as provenance on case
- duplicate emitter event → no duplicate case events or items
- expired compliance flag → changes urgency state
- resident with active case → resume card returns expected payload

## What To Build First

Build the Incident Center handoff and deadline layer first.

Why:

- highest operational pain
- lowest trust risk
- no LLM dependency in critical path
- creates the data substrate the rest of the suite needs

Do not start with:

- semantic search
- giant knowledge migration
- LLM-first summaries
- broad agent behavior
