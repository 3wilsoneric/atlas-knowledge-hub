## Coding Style Rules
- Prefer small edits over rewrites
- Keep mock/demo behavior explicit
- Use existing TypeScript types in `/src/lib/types.ts`
- Keep visual patterns aligned with existing surfaces

## Safety Rules
- Do not replace seeded flows without reason
- Do not let workflow docs override code reality
- Mark uncertain doc claims as `inferred` or `unknown`
- Preserve user-created or unrelated local changes

## Repo-Specific Constraints
- Current app is heavily demo/state driven
- Supabase exists as scaffolding, not primary runtime dependency
- Several product concepts are represented as demos, inferred
- Doc sync should update `/docs` and `/wiki` without changing app logic unless required for accuracy

## Workflow Constraints
- `CURRENT_TASK.md` should reflect the active scoped task
- `BUILD_BACKLOG.md` should stay prioritized, not exhaustive
- Wiki should teach current patterns, not aspirational architecture
