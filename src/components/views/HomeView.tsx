'use client'

import type { NavPage } from '@/lib/types'

interface HomeViewProps {
  onNav: (page: NavPage) => void
}

const APP_CARDS: Array<{
  id: NavPage
  label: string
  appName: string
  title: string
  note: string
  accent: string
}> = [
  {
    id: 'demo',
    label: 'Commonplace Demo',
    appName: 'Commonplace',
    title: 'Clinical guidance into operational next steps',
    note: 'Find the right SOP, supporting policy, and recommended action for the situation in front of staff.',
    accent: 'from-[#EEF3FF] to-[#F8FAFF]',
  },
  {
    id: 'incident_center',
    label: 'Lighthouse',
    appName: 'Lighthouse',
    title: 'Operational intake, severity, routing, and review',
    note: 'Turn raw incident reporting into structured facts, follow-up, and leadership visibility.',
    accent: 'from-[#FFF3E8] to-[#FFF9F3]',
  },
  {
    id: 'eldermark_agent',
    label: 'Sidecar',
    appName: 'Sidecar',
    title: 'In-system EHR and eMAR help at the moment of work',
    note: 'Guide staff through Eldermark screens, common questions, and what must be captured before leaving a screen.',
    accent: 'from-[#EEF8F5] to-[#F7FCFB]',
  },
]

const SUITE_PILLARS = [
  {
    title: 'One operational suite',
    body: 'The products are separate because the work happens in different places, but they are designed to share context and support one case across the full workflow.',
  },
  {
    title: 'Built for behavioral health operations',
    body: 'The focus is not generic healthcare workflow. The focus is incidents, supervision, de-escalation context, shift continuity, and documentation-sensitive follow-through.',
  },
  {
    title: 'Product-first, agent-second',
    body: 'The suite is meant to feel like strong software with embedded intelligence, not a noisy chat persona pasted on top of clinical operations.',
  },
]

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Something happens',
    body: 'A staff member reports a behavioral incident, medication refusal, escalation, or follow-up need.',
    accent: 'blue',
  },
  {
    step: '02',
    title: 'The suite structures it',
    body: 'Lighthouse or Commonplace turns the raw situation into the right case, guidance, urgency, and follow-up path.',
    accent: 'amber',
  },
  {
    step: '03',
    title: 'Staff get guided help',
    body: 'Commonplace explains what applies. Sidecar shows where to go, what to enter, and what not to miss inside the system.',
    accent: 'emerald',
  },
  {
    step: '04',
    title: 'Case continuity improves over time',
    body: 'The longer-term agentic layer preserves what happened, what guidance was used, and what is still open for the next person.',
    accent: 'violet',
  },
]

const AGENT_LAYERS = [
  {
    label: 'Guidance agent',
    title: 'Improves Commonplace',
    body: 'Matches the best SOP and policy context, explains why it applies, and turns knowledge into a clean operational answer.',
  },
  {
    label: 'Context helper agent',
    title: 'Improves Sidecar',
    body: 'Uses screen context and workflow inference to answer “How do I do this here?” with lightweight, reliable, in-system support.',
  },
  {
    label: 'Case memory agent',
    title: 'Connects the whole suite',
    body: 'Carries context across incidents, guidance, and EHR workflow so shift handoff and follow-through stop starting from zero.',
  },
]

const DEMO_STORY = [
  {
    app: 'Lighthouse',
    text: 'Show an incoming incident being structured into severity, facts, and follow-up work.',
  },
  {
    app: 'Commonplace',
    text: 'Show the best-fit SOP and the logic for why that guidance applies to the same operational case.',
  },
  {
    app: 'Sidecar',
    text: 'Show staff calling in help on the current screen, getting the next action, and seeing what must be captured before moving on.',
  },
]

function PlaceholderPreview({ accent, appId }: { accent: string; appId: NavPage }) {
  return (
    <div className={`min-h-[188px] rounded-[22px] border border-[#DCE5F3] bg-gradient-to-br ${accent} p-4`}>
      <div className="mb-3 flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-[#FC8A7E]" />
        <div className="h-2 w-2 rounded-full bg-[#F7C45C]" />
        <div className="h-2 w-2 rounded-full bg-[#71C087]" />
      </div>

      {appId === 'demo' ? (
        <div className="grid gap-3">
          <div className="rounded-[18px] border border-white/70 bg-white/85 px-3 py-3 shadow-sm">
            <div className="grid grid-cols-[62px_1fr] gap-3">
              <div className="space-y-1.5 rounded-[14px] border border-[#E3EAF8] bg-[#F7FAFF] px-2.5 py-2.5">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="h-5 rounded-lg bg-[#EAF0FB]" />
                ))}
              </div>
              <div className="space-y-2">
                <div className="rounded-[14px] border border-[#E3EAF8] bg-[#F8FAFF] px-3 py-3">
                  <div className="mb-1.5 h-1.5 w-24 rounded-full bg-[#D7E3F8]" />
                  <div className="h-1.5 w-5/6 rounded-full bg-[#DCE6F6]" />
                </div>
                <div className="rounded-[14px] border border-[#E3EAF8] bg-white px-3 py-3">
                  <div className="mb-1.5 h-1.5 w-16 rounded-full bg-[#D7E3F8]" />
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="h-11 rounded-lg bg-[#F1F5FC]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {appId === 'incident_center' ? (
        <div className="grid gap-2.5">
          <div className="rounded-[18px] border border-white/70 bg-white/80 px-3 py-3 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <div className="h-1.5 w-20 rounded-full bg-[#F5D8C6]" />
              <div className="rounded-full bg-[#FEDECF] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-[#B4632F]">
                High
              </div>
            </div>
            <div className="mb-1.5 h-1.5 rounded-full bg-[#F6E3D7]" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#F6E3D7]" />
          </div>
          <div className="grid gap-1.5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-[14px] border border-white/70 bg-white/75 px-2.5 py-2.5 shadow-sm">
                <div className="h-7 w-7 rounded-xl bg-[#FCE7DA]" />
                <div className="min-w-0 flex-1">
                  <div className="mb-1 h-1.5 w-16 rounded-full bg-[#F6E3D7]" />
                  <div className="h-1.5 rounded-full bg-[#F6E3D7]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {appId === 'eldermark_agent' ? (
        <div className="grid gap-2">
          <div className="rounded-[18px] border border-white/70 bg-[#435975] px-3 py-3 shadow-sm">
            <div className="mb-2 flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-[#FC8A7E]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#F7C45C]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#71C087]" />
              <div className="ml-1.5 h-1.5 w-14 rounded-full bg-white/35" />
            </div>
            <div className="grid grid-cols-[64px_1fr_104px] gap-2">
              <div className="space-y-1.5 rounded-[14px] bg-white/8 px-2 py-2">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="h-5 rounded-lg bg-white/10" />
                ))}
              </div>
              <div className="rounded-[14px] bg-white/10 px-2.5 py-3">
                <div className="mb-1.5 h-1.5 w-18 rounded-full bg-white/30" />
                <div className="mb-1.5 h-1.5 rounded-full bg-white/22" />
                <div className="mb-2 h-1.5 w-4/5 rounded-full bg-white/18" />
                <div className="h-14 rounded-[14px] bg-white/10" />
              </div>
              <div className="rounded-[14px] border border-[#D7E2FF] bg-white px-2.5 py-2.5 shadow-sm">
                <div className="mb-2 h-1.5 w-12 rounded-full bg-[#D7E3F8]" />
                <div className="space-y-1.5">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="h-1.5 rounded-full bg-[#E0E9F8]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string
  title: string
  body: string
}) {
  return (
    <div className="max-w-[760px]">
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E84BF]">{eyebrow}</div>
      <h2 className="mt-2 font-serif text-[2rem] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
        {title}
      </h2>
      <p className="mt-3 text-[0.95rem] leading-[1.7] text-ink2">{body}</p>
    </div>
  )
}

export default function HomeView({ onNav }: HomeViewProps) {
  return (
    <div className="h-screen overflow-y-auto snap-y snap-mandatory bg-[#F3F6FB] text-ink">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(54,87,214,0.08),_transparent_28%),radial-gradient(circle_at_90%_10%,_rgba(15,157,138,0.05),_transparent_22%),linear-gradient(180deg,_#FBFCFF_0%,_#F3F6FB_100%)]" />
      <div className="relative px-8 py-10">
        <div className="mx-auto w-full max-w-[1140px] space-y-28">
          <section className="min-h-[88vh] snap-start snap-always grid content-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E84BF]">Clinical Operations Suite</div>
              <h1 className="mt-3 max-w-[760px] font-serif text-[4rem] font-semibold leading-[0.9] tracking-[-0.06em] text-ink">
                A connected operations layer for behavioral health teams.
              </h1>
              <p className="mt-5 max-w-[760px] text-[1.02rem] leading-[1.75] text-ink2">
                This suite is meant to connect the three moments operations teams struggle with most: understanding what happened,
                finding the right guidance, and getting through the actual system workflow without losing context.
              </p>
            </div>

            <div className="grid gap-3 rounded-[28px] border border-[#DCE5F3] bg-white/85 p-5 shadow-[0_20px_80px_rgba(22,32,51,0.06)] backdrop-blur-sm">
              {SUITE_PILLARS.map((pillar) => (
                <div key={pillar.title} className="rounded-[18px] border border-[#E9EEF7] bg-[#FBFCFF] px-4 py-4">
                  <div className="text-[0.96rem] font-semibold text-ink">{pillar.title}</div>
                  <div className="mt-1.5 text-[0.82rem] leading-[1.65] text-ink2">{pillar.body}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="min-h-[88vh] snap-start snap-always grid content-center space-y-8">
            <SectionHeading
              eyebrow="Applications"
              title="Three products, one workflow story."
              body="Each application can stand on its own, but the stronger pitch is how they work together. The cards below still launch the demos, but they also anchor the larger operational narrative."
            />

            <div className="grid gap-5 lg:grid-cols-3">
              {APP_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="flex h-full flex-col rounded-[24px] border border-border bg-white p-4 shadow-[0_18px_60px_rgba(22,32,51,0.05)] transition-all hover:border-[#C7D7F6] hover:shadow-[0_24px_70px_rgba(22,32,51,0.08)]"
                >
                  <div className="mb-3">
                    <div className="mb-2 inline-flex rounded-full border border-[#D7E2FF] bg-[#F6F8FF] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#5671BE]">
                      {card.label}
                    </div>
                    <div className="text-[1.15rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{card.appName}</div>
                    <div className="mt-1.5 text-[0.83rem] font-medium leading-[1.4] text-ink">{card.title}</div>
                    <div className="mt-1.5 text-[0.75rem] leading-[1.55] text-ink2">{card.note}</div>
                  </div>

                  <button onClick={() => onNav(card.id)} className="group block w-full flex-1 cursor-pointer text-left">
                    <div className="overflow-hidden rounded-[22px] transition-transform duration-200 group-hover:-translate-y-0.5">
                      <PlaceholderPreview accent={card.accent} appId={card.id} />
                    </div>
                  </button>

                  <button
                    onClick={() => onNav(card.id)}
                    className="mt-3 inline-flex items-center gap-1.5 self-start font-sans text-[12px] font-semibold text-navy transition-colors hover:text-[#2442B8]"
                  >
                    Open {card.appName}
                    <span className="font-mono text-[10px]">→</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="min-h-[88vh] snap-start snap-always grid content-center space-y-8">
            <SectionHeading
              eyebrow="Operational Flow"
              title="What the suite is actually trying to solve."
              body="The pitch is not three disconnected demos. The pitch is a single operational loop: something happens, the suite structures it, staff get the right guidance, and the work continues without starting over."
            />

            <div className="grid gap-4 lg:grid-cols-4">
              {FLOW_STEPS.map((step) => (
                <div key={step.step} className="rounded-[22px] border border-[#DCE5F3] bg-white p-5 shadow-[0_12px_40px_rgba(22,32,51,0.04)]">
                  <div
                    className={`inline-flex rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                      step.accent === 'blue'
                        ? 'bg-[#EEF3FF] text-[#3652A5]'
                        : step.accent === 'amber'
                          ? 'bg-[#FFF3E8] text-[#B4632F]'
                          : step.accent === 'emerald'
                            ? 'bg-[#EEF8F5] text-[#2E7A55]'
                            : 'bg-[#F4EEFF] text-[#6F50B9]'
                    }`}
                  >
                    Step {step.step}
                  </div>
                  <div className="mt-3 text-[1rem] font-semibold leading-tight text-ink">{step.title}</div>
                  <div className="mt-2 text-[0.78rem] leading-[1.6] text-ink2">{step.body}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="min-h-[88vh] snap-start snap-always grid content-center space-y-8">
            <SectionHeading
              eyebrow="Agentic Layer"
              title="What gets smarter next."
              body="The suite already shows the product surfaces. The next build is the agentic layer inside them: better guidance retrieval, better in-system help, and better continuity across shifts and cases."
            />

            <div className="grid gap-5 lg:grid-cols-3">
              {AGENT_LAYERS.map((agent) => (
                <div key={agent.label} className="rounded-[24px] border border-[#DCE5F3] bg-white p-5 shadow-[0_12px_40px_rgba(22,32,51,0.04)]">
                  <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#6E84BF]">{agent.label}</div>
                  <div className="mt-2 text-[1.05rem] font-semibold leading-tight text-ink">{agent.title}</div>
                  <div className="mt-2 text-[0.8rem] leading-[1.65] text-ink2">{agent.body}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="min-h-[88vh] snap-start snap-always grid content-center">
            <div className="grid gap-8 rounded-[30px] border border-[#DCE5F3] bg-white/90 p-7 shadow-[0_18px_70px_rgba(22,32,51,0.06)] lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E84BF]">Demo Narrative</div>
              <h2 className="mt-2 font-serif text-[2rem] font-semibold leading-[0.98] tracking-[-0.04em] text-ink">
                The strongest stakeholder walkthrough is sequential.
              </h2>
              <p className="mt-3 text-[0.92rem] leading-[1.7] text-ink2">
                Start with intake, move into guidance, then end in the system where the work actually happens. That makes the suite feel like one company-wide operations product instead of three unrelated tools.
              </p>
            </div>

            <div className="space-y-3">
              {DEMO_STORY.map((item, index) => (
                <div key={item.app} className="flex gap-4 rounded-[20px] border border-[#E8EDF6] bg-[#FBFCFF] px-4 py-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] font-mono text-[10px] font-semibold text-[#3652A5]">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="text-[0.98rem] font-semibold text-ink">{item.app}</div>
                    <div className="mt-1 text-[0.78rem] leading-[1.6] text-ink2">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
