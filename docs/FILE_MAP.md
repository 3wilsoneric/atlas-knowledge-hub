## Backend Files
- `/src/lib/data.ts` — seeded procedures, documents, knowledge files
- `/src/lib/types.ts` — shared app and demo types
- `/src/lib/utils.ts` — lightweight helpers
- `/src/lib/supabase/*` — Supabase client/server scaffolding
- `/src/middleware.ts` — middleware entry

## Key Modules
- `/src/app/page.tsx` — suite-level router shell
- `/src/components/views/HomeView.tsx` — presentation home
- `/src/components/views/CommonplaceAppView.tsx` — Commonplace shell
- `/src/components/assist/ClinicalAssist.tsx` — scenario guidance surface
- `/src/components/walkthrough/WalkthroughRunner.tsx` — step runner
- `/src/app/documents/page.tsx` — repository, intake, processing
- `/src/components/documents/KnowledgeWorkspace.tsx` — knowledge graph workspace
- `/src/components/views/IncidentCenterView.tsx` — Lighthouse demo
- `/src/components/demo/EldermarkReplica.tsx` — Sidecar/ElderMark demo shell

## Purpose
- Product shell: route between suite surfaces
- Knowledge/guidance: Commonplace and procedure flows
- Incident demo: Lighthouse
- EHR helper demo: Sidecar + ElderMark replica
- Teaching layer: `/docs/*` and `/wiki/*`
