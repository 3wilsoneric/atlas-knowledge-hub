# ProForma: the data function Ally can run

**Status:** product and role design, 15 November 2026. This is a proposed operating model, not a published role library revision, a source grant, or a live autonomous job. ProForma owns the reviewed work definitions; Ally executes versioned skills and keeps task state; the governed foundation serves data; each application owns its records and actions.

## The job we are trying to replace

At five communities, the data job is already larger than writing dashboards. Someone has to know whether yesterday's census arrived, why Pipeline and the clinical record disagree on an admission, which incident history is incomplete, whether an LIC 624 is an original or an extracted interpretation, how a county report was calculated, and what changed after a process improvement. The same person is often asked to make a slide, explain an outlier, find the source document, and fix the underlying feed. Making a beautiful answer from an unverified cut would automate the least useful part of that job.

The target is an **operating data function** that runs every day and can answer new questions on demand. It has four promises:

1. Keep an explicit, current account of what data arrived, what it means, and what is missing.
2. Turn that account into comparable measures and investigations without inventing facts.
3. Deliver useful findings as reports, work items, and composed views in the application where a person is working.
4. Learn from corrections and outcomes by changing a reviewed definition, mapping, skill, procedure, or source contract, then measuring whether the change helped.

An Analyst is therefore a **standing responsibility**, not a chat persona. The on-demand visual interface is one of its work products. It should also notice problems before a user asks, maintain open investigations, and issue receipts for work it actually completed. One Ally engine may perform many role-specific responsibilities. The role names below do not imply separate model instances, employees, or autonomous permission grants.

## The Alamo work this function must cover

| Journey | Records and evidence it must connect | Questions it must be able to resolve |
| --- | --- | --- |
| Referral to resident | Pipeline referral, packet, assessment, assignment, planned and actual admit; clinical stay and census | Where did a person wait? How long from intake to assessment and from assessment to actual admit? Was the move-in recorded in both systems? |
| Living in a community | Census, stays, bed days, care observations, incidents, medication administrations given, shift work | What changed for this client or site? Which event needs follow-up? Which totals have complete coverage? |
| Compliance and licensing | State reports, inspection/complaint history, uploaded LIC 624 originals, extracted fields, review decisions and source links | What is new? What is the original wording? Which internal incident, if any, is actually linked? What remains unverified? |
| People and procedure | Workforce source records where authorized; ProForma roles, SOPs, training, handoffs and publication versions | Who was responsible at the time? Was the work done under a reviewed procedure? Did a change reduce rework or delay? |
| Economics and strategy | Contract and county terms, financial feeds when connected, bed-day production, market and competitor research with dated sources | What did a delay cost in bed days? Which contract or market assertion is current? What can the board or county report substantiate? |

These are **coverage requirements**, not a claim that every feed is connected today. Each view and report must carry the exact source set, time period, population and missing coverage. A partial incident extract cannot be called “all incidents ever”; a planned admit date cannot stand in for the actual admit date; an extracted LIC 624 field cannot overwrite its state-created original.

## Functional roles in ProForma

The current role library has one draft `data-quality-analyst`. Keep its stable ID while we review the broader data family. The first execution may combine several duties in one standing assignment, but ProForma should model the duties separately so their evidence, authority and evaluation do not blur. A small operator may assign several duties to one person and one Ally service identity; a larger operator may separate them.

| Responsibility | Work Ally should do routinely | Decision that remains accountable to a person | Artifact and proof |
| --- | --- | --- | --- |
| **Data architect and integration engineer** | Inventory a new operator's systems, draft source contracts and entity mappings, test extraction and replay, trace downstream impact of schema changes | Approve architecture, connector credentials, source authority, retention and customer-specific boundaries | Versioned connector contract, coverage map, integration test and cutover plan |
| **Data operations engineer** | Watch source jobs and watermarks, detect schema drift, check contracts, reconcile counts, retry approved idempotent work, quarantine a known bad cut, verify a safe rebuild | Authorize a new source, material mapping, new repair playbook or change to a clinical record | Source run receipt, freshness/coverage ledger, traced exception, recovery postcheck |
| **Identity and data steward** | Propose cross-system client, stay, site, staff and document matches; surface ambiguity and conflicting values; track effective dates and lineage | Approve ambiguous identity matches, source precedence, sensitive access and correction policy | Reviewed entity crosswalk, definition decision, unresolved-match queue |
| **Analytics engineer** | Maintain tested cohort, event and metric models; compare observed values with published definitions; version calculations and validate denominators | Approve changes to the meaning of census, admission, incident, bed day, medication-given rate, time interval or comparison | Metric contract, reproducible calculation, revision and regression result |
| **Operational analyst** | Investigate changes and outliers, compute distributions and cohorts, compare communities, assemble cited reports and on-demand views, follow open questions to resolution | Approve a consequential recommendation, public claim, or interpretation that lacks a defensible source | Finding with exact query/evidence, visual explanation, limitations and follow-up status |
| **Clinical and compliance analyst** | Relate client events to incident, medication, care and licensing evidence; check whether required reviews are present; prepare a factual case packet | Clinical judgment, care decisions, regulatory response, severity policy and attestation | Source-linked chronology, gap list, reviewer disposition |
| **Research and planning analyst** | Monitor dated external evidence; compare market, county and contract context to internal performance; draft scenario analyses | Choose commercial assumptions, approve board/county communication or a strategic decision | Dated source dossier, assumptions, scenario and sensitivity |
| **Data product and visualization designer** | Choose a fitting explanation pattern, assemble approved components, test readability on phone and desktop, record which answer forms people actually use | Approve the visual language, disclosure rules, new component semantics and high-stakes presentation changes | Component contract, visual atlas example, usability/evaluation evidence |
| **Agent quality and evaluation engineer** | Run source, calculation, composition and workflow evaluations; replay difficult cases; monitor false findings, missed changes, cost and recovery; prepare skill revisions | Approve activation thresholds, model/skill promotion and production rollback decisions | Versioned evaluation set, trace, failure analysis and release decision |

Three **human accountabilities** span this family: an executive data product owner sets priorities and accepts business definitions; source/domain owners resolve the meaning of their records; privacy/security owners set access, disclosure and retention. ProForma records these handoffs. Ally can prepare the evidence, propose a decision and chase its resolution, but a generated role title cannot grant access or sign on anyone's behalf.

This is a map of work, not a request to hire nine people. The most valuable first standing Ally assignment combines **data operations + analytics engineering + operational analysis** behind one daily operating loop. The other responsibilities become reviewed handoffs or narrower skill packs as source coverage and evaluation mature. The evaluation function should remain independent of the particular finding it grades, even when the same small team owns the tooling.

## How the role operates

ProForma should define each responsibility with the same contract: purpose; triggering event or cadence; allowed sources and scope; required definitions; ordered checks; skills; output; completion test; handoff owner; authority tier; cost/time budget; and what happens when evidence is missing. A role definition describes expected work. A staff assignment or service grant comes from the authoritative identity systems. An Ally run records observed work. These three must stay distinct.

One durable daily loop is:

**Collect source receipts → verify freshness, scope and identities → reconcile and publish a governed cut → test measures → investigate important changes → compose a report/view → deliver it to the right people → retain questions and corrections → revise reviewed contracts and evaluate again.**

This loop branches. A failed feed blocks dependent analysis and leaves a visible coverage marker. A known safe retry can run automatically with a postcheck. A new schema meaning creates a steward task. A clinical discrepancy routes to the clinical/source owner. A report can still be produced with partial coverage if the limitation is explicit and its proposed claim remains valid.

### Four levels of authority

| Level | Examples | Release condition |
| --- | --- | --- |
| **Observe and explain** | Read authorized data, check freshness, answer a question, cite records, generate a view | Source and user scope checked at collection and display |
| **Safe bounded maintenance** | Retry an approved job, re-run tests, rebuild a derived projection, mark a cut unavailable | Versioned playbook, idempotency, preconditions, postcheck, rollback/receipt |
| **Prepare for review** | Propose a metric revision, identity match, source fix, report, SOP change or external notice | Exact diff/evidence and accountable reviewer |
| **Consequential source action** | Correct a chart, submit a licensing response, alter access, publish a business definition, send externally | Owning system's authority and source-confirmed outcome; Ally never treats its draft as completion |

The aim is high unattended completion of routine work, with exceptions routed precisely. “Human review” should be concentrated on novel meaning, authority and clinical or external consequences, not every refresh or visualization.

## On-demand UI is the analyst's instrument

A user should be able to ask “why did admissions slow?” and receive the work of an analyst, not a decorated paragraph: the answer, a distribution of intake-to-assessment and assessment-to-actual-admit time, an annotated change point, source and community breakdowns, the clients behind the long tail, missing dates, and the exact record path. The same inquiry may arrive from Ally's own morning investigation rather than a prompt.

The visual system needs a governed metric dictionary, a grammar for fact/change/comparison/distribution/journey/exception/evidence, and approved host-rendered components. The model can choose and arrange an appropriate view from a shortlist. It cannot calculate truth, improvise a denominator, manufacture a clinical classification, or emit arbitrary executable UI. Every generated view should have a dated evidence packet, a text takeaway, exact values, accessible interaction and a useful drill path. A view is a **reproducible answer artifact** that can be reopened after the underlying data changes with its original cut intact.

The candidate [Ally component plan](/Users/eric/CareEngineMain/ally/docs/on-demand-component-library-plan.md) lists 112 semantic components. That inventory is a design exploration. We should first prove a small set of excellent answer compositions against real Alamo questions, then expand the library based on repeated needs. Components for data-health and source conflicts matter as much as charts; otherwise Ally may visualize a broken feed beautifully.

## What “fully automated analyst” should be measured against

Use scorecards by responsibility, not only model response quality:

- **Reliability:** expected cuts received, time to detect and recover, duplicate/missing records, unresolved identity conflicts, proportion of questions answered with adequate coverage.
- **Analytical truth:** recomputation agreement, correct cohorts and periods, source citation validity, false findings, missed material changes, corrected reports.
- **Usefulness:** time from new question to trusted answer, time from source change to useful briefing, human edits, decisions or work completed from a view, abandonment and follow-up resolution.
- **Process improvement:** intake-to-assessment, assessment-to-actual-admit and total intake-to-admit distributions; bed days gained or lost under a stated model; incident follow-up lag; time to integrate a new source or operator.
- **Economics:** human review minutes per accepted finding, model/tool cost per completed work item, percentage of routine cases finished unattended, support burden for each additional customer.

An evaluation case should include missing feeds, wrong identity matches, late corrections, month-to-date versus complete-month comparisons, a state form whose original wording differs from our internal label, and an apparently compelling but false causal story. The accepted result is often “cannot conclude yet,” with the next evidence-gathering step.

## Build order

1. **ProForma work map.** Expand the existing draft role into the responsibility and handoff map above. Keep it draft until Alamo owners review actual daily/weekly duties and definitions. Capture the first source, decision and outcome contract for each duty.
2. **Source and metric inventory.** Enumerate each connected feed, owner, grain, coverage, freshness target and access path. Define the initial canonical client/referral/stay/site identities and a small metric dictionary, starting with admission intervals, census, bed days and incident coverage.
3. **Daily reliability proof.** On the current governed Platform cut, let Ally notice one real source failure or mismatch, perform only an approved safe recovery, and leave a verifiable health receipt. Preserve an unresolved investigation across restarts.
4. **Daily analyst proof.** From that exact cut, produce a short portfolio briefing and one investigated finding with a composed native view. Test with a missing source, a disputed identity, and a user follow-up.
5. **Broaden by journey.** Add licensing and LIC 624, Carelog client history, procedures, contracts, workforce and external research as each source contract and review path is ready. Do not infer complete coverage from the existence of an app screen.
6. **Make it portable.** Test the work model against a second operator with different systems and terms. The role, metric and visual contracts should adapt through reviewed mappings rather than cloning Alamo's code or sharing Alamo data.

This is the product thesis in operational form: ProForma describes how a company works and how its data function should work; the governed foundation makes the evidence available; Ally runs the routine analytical and engineering work; and the applications show the right answer or action at the point of use.
