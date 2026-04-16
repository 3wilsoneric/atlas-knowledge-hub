## System Overview
- Next.js app router application
- Primary surfaces: suite home, Commonplace, Lighthouse, Sidecar
- Source of seeded data: `/src/lib/data.ts`
- Strategic direction: move from system of record screens toward system of outcomes workflows

## Core Modules
- App shell: `/src/app/page.tsx`
- Commonplace shell: `/src/components/views/CommonplaceAppView.tsx`
- Views: `/src/components/views/*`
- Documents + workspace: `/src/app/documents/page.tsx`, `/src/components/documents/KnowledgeWorkspace.tsx`
- Sidecar demo stack: `/src/components/demo/eldermark-sidecar/*`

## Data Flow
- Route/page state -> view component -> seeded data
- Procedures -> walkthrough launch context -> walkthrough runner
- Documents repository -> knowledge workspace overlay
- Demo surfaces are mostly local state, inferred
- Long-term suite flow: intake -> guidance -> in-system execution -> continuity

## Agent Loop
- Current state: demo/supporting scaffolds only
- Guidance/helper patterns live in Commonplace + Sidecar demos
- Case memory / agent workflow docs exist under `/docs/*`
- Target pattern: small teams of specialist agents aligned to one case or operational objective
- Human oversight modes: human in the loop, human in the lead, higher-autonomy only inside guardrails

## Outcome Model
- Commonplace: guidance and interpretation
- Lighthouse: intake, triage, routing, review
- Sidecar: in-system execution help
- Case memory: continuity across the suite
- Strategic goal: agents embedded in product workflows, not bolted-on chat

## Workflow Roles
- Architect: shape docs and boundaries
- Planner: keep `CURRENT_TASK` and backlog aligned
- Builder: implement scoped changes
- Critic: review accuracy, regressions, and doc drift
