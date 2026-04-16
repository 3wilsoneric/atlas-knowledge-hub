'use client'

import { mockProcedures, REPO_DOCS } from '@/lib/data'
import type { NavPage } from '@/lib/types'
import HR from '@/components/ui/HR'
import Status from '@/components/ui/Status'

const RECENT = mockProcedures.slice(0, 4)
const KB_DOCS = REPO_DOCS.slice(0, 5)
const QUICK_LINKS = [
  { label: 'Guide', page: 'assist' as NavPage },
  { label: 'SOP Walkthrough', page: 'walkthrough' as NavPage },
  { label: 'Documents', page: 'documents' as NavPage },
  { label: 'Training Videos', page: 'training' as NavPage },
]
const FLOW_STRIP = [
  { label: 'Situation', note: 'Plain language in' },
  { label: 'Guidance', note: 'Best-fit SOP and policy' },
  { label: 'Helper', note: 'Practical next actions' },
  { label: 'Summary', note: 'Carry work forward' },
]
const ACTIVITY = [
  { time: '9:14 AM', text: 'PRO-041 walkthrough completed', user: 'S. Chen' },
  { time: '8:52 AM', text: 'POL-015 reviewed and updated', user: 'Dr. K. Patel' },
  { time: 'Yesterday', text: 'TRN-006 video marked watched', user: 'S. Chen' },
  { time: 'Yesterday', text: 'PRO-017 walkthrough completed', user: 'J. Okafor' },
  { time: 'Jan 13', text: 'New document uploaded: PRO-041 v1.7', user: 'S. Chen' },
]

interface DashboardViewProps {
  onNav: (page: NavPage) => void
}

export default function DashboardView({ onNav }: DashboardViewProps) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="overflow-y-auto bg-cream" style={{ height: 'calc(100vh - 72px)' }}>
      <div className="max-w-[1320px] px-10 pb-20 pt-8">
        <div className="mb-8 rounded-[28px] border border-border bg-white px-7 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
          <div className="flex items-start justify-between gap-8">
            <div>
              <div className="mb-2.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6E84BF]">{today}</div>
              <div className="mb-2 inline-flex rounded-full border border-[#D7E2FF] bg-[#F6F8FF] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#5671BE]">
                Commonplace
              </div>
              <h1 className="mb-2 font-serif text-[2.15rem] font-semibold leading-[0.96] tracking-[-0.05em] text-ink">
                Guidance into operational next steps.
              </h1>
              <p className="max-w-[620px] font-sans text-[0.94rem] leading-[1.7] text-ink2">
                Use Commonplace to move from a real situation into the right source material, the right workflow, and the
                right next action without losing context.
              </p>
              <button
                onClick={() => onNav('demo')}
                className="animate-demo-bounce mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CFE0FF] bg-[#EEF3FF] px-3.5 py-2 font-sans text-[12px] font-semibold text-navy shadow-sm transition-colors hover:border-navy"
              >
                Open demo flow
                <span className="font-mono text-[10px]">→</span>
              </button>
            </div>
            <div className="hidden min-w-[360px] grid-cols-3 gap-3 xl:grid">
              {[
                { label: 'Active SOPs', value: mockProcedures.length },
                { label: 'Docs needing review', value: REPO_DOCS.filter((d) => d.status !== 'active').length },
                { label: 'Walkthroughs today', value: 7 },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border bg-light px-4 py-3.5">
                  <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.08em] text-ink3">{stat.label}</div>
                  <div className="font-sans text-[1.55rem] font-semibold tracking-[-0.04em] text-ink">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-2 md:grid-cols-4">
            {FLOW_STRIP.map((item, index) => (
              <div key={item.label} className="rounded-[18px] border border-[#E4EAF5] bg-[#FBFCFF] px-4 py-3">
                <div className="mb-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[#7A8FBF]">0{index + 1}</div>
                <div className="text-[0.9rem] font-semibold text-ink">{item.label}</div>
                <div className="mt-1 text-[0.72rem] leading-[1.55] text-ink2">{item.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-6">
          <div className="min-w-0">
            <div className="mb-6 rounded-[28px] border border-border bg-white px-7 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
              <div className="mb-4 flex items-center justify-between">
                <div className="font-sans text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">Recently updated</div>
                <button
                  onClick={() => onNav('procedures')}
                  className="cursor-pointer border-none bg-transparent font-sans text-[13px] font-medium text-navy"
                >
                  Browse all
                </button>
              </div>
              {RECENT.map((p, i, arr) => (
                <div key={p.id}>
                  <div className="flex items-center gap-4 py-3.5">
                    <span className="w-16 flex-shrink-0 font-mono text-[10px] text-ink3">{p.code}</span>
                    <span className="min-w-0 flex-1 truncate font-sans text-[0.975rem] font-medium text-ink">{p.title}</span>
                    <span className="hidden flex-shrink-0 font-mono text-[9.5px] text-ink3 lg:block">{p.updated_at}</span>
                    <span className="flex-shrink-0">
                      <Status label={p.status} variant={p.status} />
                    </span>
                  </div>
                  {i < arr.length - 1 && <HR />}
                </div>
              ))}
            </div>

            <div className="rounded-[28px] border border-border bg-white px-7 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
              <div className="mb-4 font-sans text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">Commonplace sources</div>
              {KB_DOCS.map((d, i, arr) => (
                <div key={d.id}>
                  <div className="flex items-center gap-4 py-3.5">
                    <span className="w-16 flex-shrink-0 font-mono text-[10px] text-ink3">{d.code}</span>
                    <span className="min-w-0 flex-1 truncate font-sans text-[0.975rem] font-medium text-ink">{d.title}</span>
                    <span className="flex-shrink-0 rounded-full bg-light px-2 py-1 font-mono text-[9px] text-ink3">
                      {d.type}
                    </span>
                  </div>
                  {i < arr.length - 1 && <HR />}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[28px] border border-border bg-white px-7 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
              <div className="mb-4 flex items-center justify-between">
                <div className="font-sans text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">Recommended today</div>
                <button
                  onClick={() => onNav('assist')}
                  className="cursor-pointer border-none bg-transparent font-sans text-[13px] font-medium text-navy"
                >
                  Open guide
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Medication refusal', note: 'Move from the situation into the best-fit protocol and helper flow.' },
                  { label: 'Behavior escalation', note: 'Review immediate actions, source basis, and thresholds before acting.' },
                  { label: 'Incident note follow-up', note: 'Use connected guidance so the next shift does not start from zero.' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-border bg-light px-4 py-4">
                    <div className="mb-1.5 font-sans text-[0.94rem] font-semibold text-ink">{item.label}</div>
                    <div className="font-sans text-[0.84rem] leading-relaxed text-ink3">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-[300px] flex-shrink-0">
            <div className="mb-6 rounded-[28px] border border-border bg-white px-6 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
              <div className="mb-3.5 font-sans text-[1.1rem] font-semibold tracking-[-0.02em] text-ink">Jump to</div>
              <div className="flex flex-col gap-2">
                {QUICK_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => onNav(link.page)}
                    className="cursor-pointer rounded-2xl border border-border bg-light px-4 py-3.5 text-left font-sans text-[13px] text-ink transition-all hover:border-navy hover:bg-[#EEF3FF]"
                  >
                    {link.label} →
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-border bg-white px-6 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
              <div className="mb-3.5 font-sans text-[1.1rem] font-semibold tracking-[-0.02em] text-ink">Recent activity</div>
              {ACTIVITY.map((activity, i, arr) => (
                <div key={i}>
                  <div className="py-3">
                    <div className="mb-1 font-sans text-[0.9rem] leading-snug text-ink">{activity.text}</div>
                    <div className="font-mono text-[9px] tracking-[0.04em] text-ink3">
                      {activity.time} · {activity.user}
                    </div>
                  </div>
                  {i < arr.length - 1 && <HR />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
