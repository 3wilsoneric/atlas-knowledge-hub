# ProForma: workforce and onboarding role family

**Status:** proposed work model, 15 November 2026. This is an application-informed design, not a reviewed HR policy, role-library revision, personnel connector, or active Ally automation.

## What the applications establish

- **Alamo Workforce** owns private staff, position, applicant, credential and clearance records. It has open roles, a three-phase applicant process, `onboarding`/`active`/`leave`/`separated` staff status, credential requirements and scheduling-block rules. Manual entry and validated spreadsheet import exist. Its Azure pilot is owner-only and contains placeholder data. Direct Paylocity sync is not built. Its `hr_cases` table exists without case endpoints.
- **Platform** receives only an aggregate Workforce summary: counts by community/role, openings, applicant phases, credential coverage and grouped expiring requirements. That feed explicitly excludes staff and applicant identities. A Platform summary is not an HR case workspace or authority to see personal records.
- **ProForma** owns reviewed role descriptions, procedures, publication, guidance, practice and learning evidence. Reading acknowledgement and fictional practice do not prove competence, an employment assignment, a license, or system permission.
- **Pipeline** owns referral and assessment work. Its assessor/coordinator/admin permissions, active assessment assignment and training are distinct from HR employment status. **Carelog** owns point-of-care work and clinical records; an HR status does not grant access to a client chart or certify task readiness.
- **Entra and each app** own actual sign-in and role grants. Workforce labels, ProForma role names and Ally recommendations cannot confer them.

The current sources do **not** establish an automatic candidate-to-staff conversion, an end-to-end onboarding case, a live personal HR connector for Ally, a direct Paylocity feed, or an approved cross-app readiness decision. The work model below makes those joins explicit instead of calling the current aggregate page “complete HR.”

## The joined employee journey

**Need a person → approve a position → recruit and communicate → interview → make a human hiring decision → record a hire → create/verify the staff record → gather requirements → assign the real job and community → teach and assess the work → grant the right application access → confirm scheduling eligibility → support first shifts → maintain credentials, learning and coverage → manage leave/changes → separate and revoke.**

At every transition, Ally should know the source record, current owner, due date, missing evidence and next legitimate action. It can coordinate work across apps without becoming a parallel HR database. The employee can have one comprehensible onboarding view; the underlying applicant, employment, credential, learning and access facts remain separately owned.

## ProForma responsibilities Ally should cover

These are work roles, not a proposed organization chart or a collection of independent chatbots. One HR partner may own several; one Ally engine can run separately scoped responsibilities.

| Responsibility | Ally's useful work | Human/source decision |
| --- | --- | --- |
| **Workforce planner** | Compare community staffing and open positions with approved coverage needs; show vacancy age and upcoming demand | Approve positions, budgets, staffing standards and schedule trade-offs |
| **Recruiting coordinator** | Keep requisitions and applicants current, prepare communications, collect missing process evidence, surface stalled handoffs | Decide whom to interview or hire; handle candidate communications under approved policy |
| **Hiring administrator** | Prepare offer/clearance checklist and preserve the candidate-to-employee handoff, including whether an employee record was created | Approve offer, employment terms, hire and start date |
| **Employee onboarding coordinator** | Maintain the new hire's joined case across Workforce, ProForma, Entra, Pipeline/Carelog and the community; identify the exact blocker to day-one work | Confirm actual employment, role, site, supervisor and start readiness |
| **Credentialing and clearance coordinator** | Track requirement evidence, expiry and verification state; warn about a shift block before it happens; route renewals | Verify a credential or clearance, determine applicable requirements and exceptions |
| **Learning and competency coordinator** | Match the assigned job to current ProForma procedures and app training; prepare walkthroughs and fictional practice; show stale guidance | Attest competence, approve clinical/task-specific qualification and sign-off |
| **Access provisioning coordinator** | Compare approved job/assignment with current app access, prepare least-privilege grant or revocation requests, verify completion | Grant or remove Entra and source-app permissions through authorized administrators |
| **Scheduling and coverage coordinator** | Surface eligible staffing, expiry-related blocks, handoff gaps and coverage scenarios to the right manager | Publish schedules and make safety-sensitive staffing decisions |
| **Employee relations and leave coordinator** | Keep approved case steps, dates, handoffs and required follow-up visible within private HR scope | Decide accommodation, discipline, leave and sensitive case outcomes |
| **Performance and retention analyst** | Analyze vacancies, time to fill, onboarding delays, early attrition, training friction and workload patterns at approved grain | Interpret individual performance and make employment decisions |
| **Offboarding coordinator** | Coordinate source-recorded separation, outstanding work handoff, access revocation, equipment/document return and retention obligations | Approve separation and the final HR/legal disposition |
| **Workforce data steward** | Reconcile Paylocity/spreadsheet/Workforce identities and status changes; detect duplicates, stale records and mismatched role labels | Approve ambiguous person matches, source precedence and personal-data correction |

The current draft `workforce-coordinator` in the role library is a sensible umbrella for a first standing responsibility. `procedure-training-owner`, `application-administrator`, community and shift leaders already model key handoffs. Preserve their stable IDs while reviewing this fuller family with HR, clinical leadership and operations; do not turn the table into approved roles automatically.

## First-shift readiness must be an evidence map

“Ready” should be a typed, inspectable conclusion, not one green badge. A useful new-hire view shows separately:

1. **Employment:** staff record, effective job/site/supervisor and start date in Workforce.
2. **Requirements:** each applicable credential/clearance, verification, expiry and whether it blocks scheduling in Workforce.
3. **Learning:** relevant ProForma publication version, acknowledgement, practice and human competence decision where required.
4. **Access:** actual Entra and app grants, scoped to the assigned community and task.
5. **Operational handoff:** schedule, orientation, buddy/supervisor and the first tasks in the source apps.

Ally can detect and explain a gap, assemble the evidence, and route the next action. It cannot convert training completion into clinical competence, a role label into a login grant, or an applicant outcome into a verified employee record.

## An Ally onboarding team in practice

A new hire entering Workforce should trigger a durable onboarding case **only after the source supplies a trustworthy hire event and identity link**. Ally then composes the applicable checklist from the current ProForma role and site, checks Workforce requirements, asks each app for actual access state, tracks the reviewed learning path, and opens work items for owners. It should finish a step only after the owning system confirms it. The new hire sees a short “what I need next” view; the supervisor sees day-one readiness and blockers; HR sees the private case; the executive sees only appropriate aggregates.

The first useful automation is not applicant ranking. It is **no new hire lost between systems**: every recorded hire has an owned staff record or a named unresolved handoff, a correct community/role, a requirement state, an access state and a first-shift disposition. Measure time from accepted offer to first eligible shift, missing requirements discovered late, duplicate entry, time spent chasing people, and first-month support burden. Do not use protected traits or opaque scores to decide whom to hire or how to treat an employee.

## Customer onboarding is a different team

When another operator buys the suite, their company onboarding should have its own ProForma role family: implementation lead, source/integration mapper, data/identity steward, workflow and SOP designer, migration/reconciliation lead, training/adoption lead, and go-live support owner. Ally can inventory their systems, draft mappings, run migration checks, prepare role-specific training and track acceptance. A customer implementation never reuses Alamo employee records, app grants or procedures as if they were universal. Its first proof is a working, measured journey in that operator's own environment.

## Sequence to make this real

1. Validate the employee journey and named decision owners with HR, community directors, clinical leadership and IT. Define which requirements truly block a shift for each job and site.
2. Build the candidate-to-staff handoff and a private, versioned onboarding case in Workforce. Keep personal HR details out of Platform's aggregate feed.
3. Connect effective job/site assignment to ProForma's reviewed role tasks and learning requirements. Treat acknowledgement, practice, competence and credential as different evidence.
4. Add source-owned access/readiness checks for Entra, Pipeline and Carelog. Start with read/prepare/verify; let authorized owners approve grants and clinical qualification.
5. Run Ally's first standing workforce loop: detect a new hire or expiring requirement, assemble the case, chase the owning handoff, verify completion, and produce a concise view for the right person.
6. Expand to recruiting, scheduling, leave, performance and offboarding after the HR case and source contracts exist. Measure missed handoffs and human effort before adding more automation.
