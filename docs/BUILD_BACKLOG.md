## Core Improvements (P0)
- Replace the placeholder `forms` view in `/src/app/page.tsx` and `/src/components/views/CommonplaceAppView.tsx` with a real forms surface.
- Replace the placeholder `settings` view in `/src/app/page.tsx` and `/src/components/views/CommonplaceAppView.tsx` with a real settings surface.
- Turn the stubbed document intake in `/src/app/documents/page.tsx` into a real multi-step flow instead of a single form plus fake processing state.
- Connect document intake outcomes in `/src/app/documents/page.tsx` to the repository and knowledge workspace entry flow.

## Features In Progress / Next Up (P1)
- Add real wiki pages for Commonplace, Lighthouse, and Sidecar under `/wiki/` to match the suite home presentation in `/src/components/views/HomeView.tsx`.
- Add inline source excerpting in `/src/components/documents/KnowledgeWorkspace.tsx` so source badges show more than metadata.
- Add publish state handling to knowledge notes in `/src/components/documents/KnowledgeWorkspace.tsx`.
- Add a consumption preview in `/src/components/documents/KnowledgeWorkspace.tsx` for how a note maps into Commonplace or Sidecar.
- Tighten the route relationship between the suite shell in `/src/app/page.tsx` and the Commonplace shell in `/src/components/views/CommonplaceAppView.tsx`.

## Nice to Have (P2)
- Add graph filtering and neighbor highlighting in `/src/components/documents/KnowledgeWorkspace.tsx`.
- Add lightweight onboarding notes that point new contributors from `/docs/ARCHITECTURE.md` to the key views and demos.
- Split seeded demo data in `/src/lib/data.ts` into clearer product-specific sections.
- Add a small regression checklist for demo routes like `/src/components/views/DemoView.tsx` and `/src/components/views/IncidentCenterView.tsx`.
