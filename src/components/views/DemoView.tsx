'use client'

import { useEffect, useRef, useState } from 'react'
import { mockProcedures } from '@/lib/data'
import type { NavPage } from '@/lib/types'
import Status from '@/components/ui/Status'

const PROCEDURE = mockProcedures[0]
const AUTO_ADVANCE_MS = 7000
const SITUATION_TEXT = 'Resident refused evening insulin and is getting agitated.'
const STEP_DURATIONS: Record<string, number> = {
  situation: 6200,
  assist: 6200,
  walkthrough: 6200,
  eldermark: 0,
}

const STEPS = [
  {
    id: 'situation',
    label: 'Situation',
    title: 'A staff member describes what is happening',
    note: 'Plain language in. No SOP code needed.',
  },
  {
    id: 'assist',
    label: 'Knowledge Base',
    title: 'The knowledge base resolves the best-fit workflow',
    note: 'Show the SOP match, policy basis, and connected guidance.',
  },
  {
    id: 'walkthrough',
    label: 'Helper',
    title: 'The helper turns knowledge into guided actions',
    note: 'Turn matched policy into calm, practical next steps.',
  },
  {
    id: 'eldermark',
    label: 'Action Summary',
    title: 'The helper closes with a saved action summary',
    note: 'Capture the guidance, save it to the case, and improve future context over time.',
  },
]

function DemoCursor({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute z-20 transition-all duration-700 ${className}`}>
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
        <path d="M3 2 16.5 13.2l-6 1.3 2.5 5.8-3 1.3-2.5-5.8-4.4 4.4L3 2Z" fill="#1F2F53" />
        <path d="M3 2 16.5 13.2l-6 1.3 2.5 5.8-3 1.3-2.5-5.8-4.4 4.4L3 2Z" stroke="white" strokeWidth="1" />
      </svg>
    </div>
  )
}

function SectionShell({
  id,
  label,
  title,
  note,
  nextLabel,
  isActive,
  index,
  countdown,
  children,
}: {
  id: string
  label: string
  title: string
  note: string
  nextLabel?: string
  isActive?: boolean
  index: number
  countdown?: number
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 rounded-[32px] border bg-white px-7 py-7 shadow-[0_12px_48px_rgba(22,32,51,0.05)] transition-all duration-500 ${
        isActive ? 'border-[#CFE0FF] shadow-[0_18px_56px_rgba(54,87,214,0.10)]' : 'border-[#D9E2F4]'
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-6">
        <div>
          <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E84BF]">{label}</div>
          <div className="mb-1.5 font-sans text-[1.55rem] font-semibold tracking-[-0.04em] text-ink">{title}</div>
          <div className="font-sans text-[0.92rem] text-ink3">{note}</div>
        </div>
        <div className={`font-mono text-[34px] leading-none tracking-[-0.06em] ${isActive ? 'text-[#B7C8EE]' : 'text-[#D9E2F4]'}`}>
          0{index}
        </div>
      </div>
      {children}
      {nextLabel ? (
        <div className="mt-6 flex flex-col items-center justify-center gap-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E2F4] bg-[#F8FAFF] px-3 py-2 font-sans text-[12px] font-medium text-[#5D719E]">
            <span>Scroll for {nextLabel}</span>
            <span className="font-mono text-[11px]">↓</span>
          </div>
          {isActive && typeof countdown === 'number' ? (
            <div className="font-mono text-[24px] leading-none tracking-[-0.04em] text-[#8AA0D1]">{countdown}</div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

function AssistFrame({ active, typedText, phase }: { active: boolean; typedText: string; phase: number }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#D7DEF0] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <div className="grid min-h-[420px] grid-cols-[270px_minmax(0,1fr)]">
        <div className="relative border-r border-border bg-white px-4 py-4">
          <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Clinical Assist</div>
          <div className="mb-2 font-sans text-[0.98rem] font-semibold text-ink">What&apos;s happening?</div>
          <div className={`mb-3 rounded-2xl border bg-light px-3 py-3 transition-all duration-500 ${active ? 'border-[#CFE0FF] shadow-[0_0_0_3px_rgba(207,224,255,0.45)]' : 'border-border'}`}>
            <div className="font-sans text-[0.84rem] leading-relaxed text-ink2">
              {typedText}
              {active ? <span className="ml-0.5 inline-block h-[15px] w-[2px] align-[-2px] bg-[#3657D6] animate-blink" /> : null}
            </div>
          </div>
          <div className="mb-4 inline-flex rounded-xl bg-navy px-3 py-2 font-sans text-[11px] font-semibold text-white">
            Find best-fit procedure
          </div>
          <div className="relative space-y-2">
            {['Medication refusal', 'Behavior escalation', 'Incident note follow-up'].map((item, idx) => (
              <div
                key={item}
                className={`relative rounded-xl border px-3 py-2.5 font-sans text-[0.78rem] transition-all duration-500 ${
                  active && idx === 0 && phase >= 2
                    ? 'border-[#CFE0FF] bg-[#EEF3FF] font-semibold text-navy shadow-[0_10px_24px_rgba(54,87,214,0.10)]'
                    : 'border-border bg-light text-ink2'
                }`}
              >
                {active && idx === 0 && phase >= 2 ? (
                  <div className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-[#CFE0FF] bg-white shadow-sm" />
                ) : null}
                {item}
              </div>
            ))}
            {active ? (
              <DemoCursor
                className={
                  phase < 2
                    ? 'left-[198px] top-[-54px] translate-x-0 translate-y-0 opacity-100'
                    : phase === 2
                      ? 'left-[182px] top-[6px] opacity-100'
                      : 'left-[182px] top-[6px] opacity-0'
                }
              />
            ) : null}
          </div>
        </div>
        <div className="bg-[#F6F8FC] px-5 py-5">
          <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-teal">Knowledge base match</div>
          <div className="mb-2 flex items-center gap-2">
            <span className="font-mono text-[9px] text-ink3">{PROCEDURE.code}</span>
            <Status label={PROCEDURE.status} variant={PROCEDURE.status} />
          </div>
          <div className={`mb-4 font-sans text-[1.3rem] font-semibold tracking-[-0.03em] transition-all duration-500 ${active && phase >= 3 ? 'translate-y-0 text-[#2442B8] opacity-100' : 'translate-y-2 text-ink opacity-70'}`}>{PROCEDURE.title}</div>
          <div className="mb-4 grid grid-cols-[minmax(0,1fr)_220px] gap-4">
            <div className={`rounded-2xl border bg-white px-4 py-4 transition-all duration-500 ${active && phase >= 3 ? 'border-[#CFE0FF]' : 'border-border'}`}>
              <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Connected sources</div>
              <div className="space-y-2">
                {[
                  'SOP: Medication refusal protocol',
                  'Policy: resident rights and refusal response',
                  'Guidance path: de-escalation plus observation',
                ].map((step, idx) => (
                  <div key={step} className={`flex gap-2 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-75'}`}>
                    <span className="mt-0.5 font-mono text-[8px] text-red">{idx + 1}</span>
                    <span className="font-sans text-[0.8rem] text-ink2">{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`rounded-2xl bg-navy px-4 py-4 text-white transition-all duration-500 ${active && phase >= 4 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'}`}>
              <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/60">Graph result</div>
              <div className="mb-2 font-sans text-[0.92rem] font-semibold">Launch helper guidance</div>
              <div className="font-sans text-[0.78rem] leading-relaxed text-white/75">
                The system has enough confidence to move from retrieval into guided action.
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-white px-4 py-4">
            <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Why it matched</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                ['Trigger', 'Refusal plus rising agitation'],
                ['Risk', 'Behavior could escalate on shift'],
                ['Priority', 'Immediate guidance needed'],
              ].map(([title, body]) => (
                <div key={title} className="rounded-xl border border-border bg-light px-3 py-3">
                  <div className="mb-1 font-sans text-[0.76rem] font-semibold text-ink">{title}</div>
                  <div className="font-sans text-[0.72rem] leading-relaxed text-ink3">{body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function WalkthroughFrame({ active, phase, noteText }: { active: boolean; phase: number; noteText: string }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#D7DEF0] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <div className="grid min-h-[360px] grid-cols-[230px_minmax(0,1fr)]">
        <div className="border-r border-border bg-white px-4 py-4">
          <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Helper mode</div>
          <div className="mb-3 font-sans text-[0.9rem] font-semibold text-ink">Medication refusal guidance</div>
          <div className="space-y-2">
            {['Immediate actions', 'De-escalation cues', 'Monitoring', 'Escalation thresholds', 'Shift follow-up'].map((step, idx) => (
              <div
                key={step}
                className={`rounded-xl border px-3 py-2.5 ${
                  idx === 1
                    ? active
                      ? phase >= 1
                        ? 'border-[#BFD2FF] bg-[#EEF3FF] shadow-[0_10px_20px_rgba(54,87,214,0.10)]'
                        : 'border-[#DCE6FF] bg-[#EEF3FF]'
                      : 'border-[#DCE6FF] bg-[#EEF3FF]'
                    : 'border-border bg-light'
                }`}
              >
                <div className={`font-sans text-[0.76rem] ${idx === 1 ? 'font-semibold text-navy' : 'text-ink2'}`}>
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col bg-[#F6F8FC] px-5 py-5">
          <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Guided helper output</div>
          <div className="mb-3 font-sans text-[1.15rem] font-semibold tracking-[-0.03em] text-ink">What to do right now</div>
          <div className="mb-4 rounded-2xl border border-border bg-white px-4 py-4">
            <div className="font-sans text-[0.82rem] leading-relaxed text-ink2">
              Acknowledge the refusal, keep your tone calm, avoid escalating prompts, and monitor the resident before moving into the next escalation step.
            </div>
          </div>
          <div className={`mb-4 rounded-2xl border bg-white px-4 py-4 transition-all duration-500 ${active ? 'border-[#CFE0FF]' : 'border-border'}`}>
            <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Helper callout</div>
            <div className="rounded-xl border border-border bg-light px-3 py-3 font-sans text-[0.78rem] text-ink3">
              {noteText}
              {active && phase >= 2 ? <span className="ml-1 inline-block h-[14px] w-[2px] align-[-2px] bg-[#3657D6] animate-blink" /> : null}
            </div>
          </div>
          <div className="mt-auto flex items-center gap-2">
            <div className={`rounded-xl bg-navy px-3 py-2 font-sans text-[11px] font-semibold text-white transition-all duration-500 ${active && phase >= 3 ? 'scale-[1.04] shadow-[0_12px_24px_rgba(54,87,214,0.24)]' : ''}`}>Show next actions</div>
            <div className="rounded-xl border border-border bg-white px-3 py-2 font-sans text-[11px] text-ink2">View source basis</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ElderMarkFrame({ active, phase }: { active: boolean; phase: number }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#D7DEF0] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <div className="flex h-9 items-center gap-2 border-b border-border bg-[#E9EEF8] px-4">
        <div className="h-2 w-2 rounded-full bg-[#FC8A7E]" />
        <div className="h-2 w-2 rounded-full bg-[#F7C45C]" />
        <div className="h-2 w-2 rounded-full bg-[#71C087]" />
        <div className="ml-2 font-mono text-[8px] uppercase tracking-[0.08em] text-ink3">Action summary</div>
      </div>
      <div className="grid min-h-[330px] grid-cols-[minmax(0,1fr)_270px]">
        <div className="px-5 py-5">
          <div className="mb-3 font-sans text-[1.05rem] font-semibold text-ink">Save this guidance to the case</div>
          <div className="mb-4 grid grid-cols-2 gap-3">
            {['Recommended next actions', 'Key risk flags', 'Matched workflow + basis', 'Suggested follow-up owner'].map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-light px-4 py-4">
                <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.08em] text-ink3">Included</div>
                <div className="font-sans text-[0.8rem] leading-relaxed text-ink2">{item}</div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-light px-4 py-4">
            <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Saved context</div>
            <div className="space-y-2">
              {['Recurring pattern on this case', 'Prior helper recommendations', 'Open follow-up items', 'Shift-to-shift continuity'].map((field, idx) => (
                <div
                  key={field}
                  className={`rounded-xl border bg-white px-3 py-2.5 font-sans text-[0.78rem] transition-all duration-500 ${
                    active && ((idx === 0 && phase >= 1) || (idx === 1 && phase >= 2))
                      ? 'border-[#CFE0FF] text-navy shadow-[0_10px_24px_rgba(54,87,214,0.10)]'
                      : 'border-border text-ink2'
                  }`}
                >
                  {field}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-l border-border bg-[#162033] px-5 py-5">
          <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/55">Why save to case</div>
          <div className="space-y-3">
            {[
              'The user leaves with a clean action summary.',
              'The case keeps the matched guidance for later reference.',
              'Future sessions can reuse prior context and patterns.',
              'Over time, the helper becomes more useful for repeat scenarios.',
            ].map((item, idx) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/10 font-mono text-[8px] text-white">
                  {idx + 1}
                </div>
                <div className={`font-sans text-[0.78rem] leading-relaxed text-white/78 ${active && idx === 0 && phase >= 3 ? 'animate-pulse' : ''}`}>{item}</div>
              </div>
            ))}
          </div>
          <div className={`mt-4 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 transition-all duration-500 ${active && phase >= 2 ? 'shadow-[0_12px_28px_rgba(0,0,0,0.22)]' : ''}`}>
            <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/55">Case action</div>
            <button className={`inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] font-semibold text-[#1F2F53] transition-all duration-500 ${active && phase >= 2 ? 'scale-[1.04]' : ''}`}>
              <span className="font-mono text-[10px]">+</span>
              Save to case
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface DemoViewProps {
  onExit: (page: NavPage) => void
}

export default function DemoView({ onExit }: DemoViewProps) {
  const [activeStep, setActiveStep] = useState(STEPS[0].id)
  const [countdown, setCountdown] = useState(Math.ceil(AUTO_ADVANCE_MS / 1000))
  const [typedText, setTypedText] = useState('')
  const [assistPhase, setAssistPhase] = useState(0)
  const [walkthroughPhase, setWalkthroughPhase] = useState(0)
  const [walkthroughNoteText, setWalkthroughNoteText] = useState('')
  const [eldermarkPhase, setEldermarkPhase] = useState(0)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const updateActiveStep = () => {
      const container = scrollContainerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const targetY = containerRect.top + containerRect.height * 0.35

      let closestStep = STEPS[0].id
      let closestDistance = Number.POSITIVE_INFINITY

      STEPS.forEach((step) => {
        const element = sectionRefs.current[step.id]
        if (!element) return

        const rect = element.getBoundingClientRect()
        const distance = Math.abs(rect.top - targetY)

        if (distance < closestDistance) {
          closestDistance = distance
          closestStep = step.id
        }
      })

      setActiveStep(closestStep)
    }

    updateActiveStep()

    const container = scrollContainerRef.current
    container?.addEventListener('scroll', updateActiveStep, { passive: true })
    window.addEventListener('resize', updateActiveStep)

    return () => {
      container?.removeEventListener('scroll', updateActiveStep)
      window.removeEventListener('resize', updateActiveStep)
    }
  }, [])

  useEffect(() => {
    const duration = STEP_DURATIONS[activeStep] ?? 0
    const currentIndex = STEPS.findIndex((step) => step.id === activeStep)
    const timers: number[] = []

    if (!duration || currentIndex < 0 || currentIndex >= STEPS.length - 1) {
      timers.push(window.setTimeout(() => setCountdown(0), 0))
      return
    }

    timers.push(window.setTimeout(() => setCountdown(Math.ceil(duration / 1000)), 0))

    const startedAt = window.performance.now()
    const interval = window.setInterval(() => {
      const elapsed = window.performance.now() - startedAt
      const remaining = Math.max(0, Math.ceil((duration - elapsed) / 1000))
      setCountdown(remaining)
    }, 250)
    timers.push(interval)

    if (activeStep === 'situation') {
      timers.push(window.setTimeout(() => setTypedText(''), 0))
      let index = 0
      const typing = window.setInterval(() => {
        index += 1
        setTypedText(SITUATION_TEXT.slice(0, index))
        if (index >= SITUATION_TEXT.length) {
          window.clearInterval(typing)
        }
      }, 55)
      timers.push(typing)
    }

    if (activeStep === 'assist') {
      timers.push(window.setTimeout(() => setAssistPhase(0), 0))
      timers.push(window.setTimeout(() => setAssistPhase(1), 700))
      timers.push(window.setTimeout(() => setAssistPhase(2), 1700))
      timers.push(window.setTimeout(() => setAssistPhase(3), 2700))
      timers.push(window.setTimeout(() => setAssistPhase(4), 3800))
    }

    if (activeStep === 'walkthrough') {
      const note = 'Use calm language, confirm the refusal, observe for continued agitation, and escalate only if the behavior keeps rising.'
      timers.push(window.setTimeout(() => setWalkthroughPhase(0), 0))
      timers.push(window.setTimeout(() => setWalkthroughNoteText(''), 0))
      timers.push(window.setTimeout(() => setWalkthroughPhase(1), 600))
      timers.push(window.setTimeout(() => setWalkthroughPhase(2), 1400))

      let noteIndex = 0
      const noteStart = 1600
      timers.push(
        window.setTimeout(() => {
          const typing = window.setInterval(() => {
            noteIndex += 1
            setWalkthroughNoteText(note.slice(0, noteIndex))
            if (noteIndex >= note.length) {
              window.clearInterval(typing)
            }
          }, 24)
          timers.push(typing)
        }, noteStart)
      )

      timers.push(window.setTimeout(() => setWalkthroughPhase(3), 4300))
    }

    if (activeStep === 'eldermark') {
      timers.push(window.setTimeout(() => setEldermarkPhase(0), 0))
      timers.push(window.setTimeout(() => setEldermarkPhase(1), 700))
      timers.push(window.setTimeout(() => setEldermarkPhase(2), 1700))
      timers.push(window.setTimeout(() => setEldermarkPhase(3), 2900))
    }

    timers.push(
      window.setTimeout(() => {
        const nextStep = STEPS[currentIndex + 1]
        const nextElement = sectionRefs.current[nextStep.id]
        nextElement?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, duration)
    )

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.forEach((timer) => window.clearInterval(timer))
    }
  }, [activeStep])

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(54,87,214,0.09),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(15,157,138,0.06),_transparent_24%),linear-gradient(180deg,_#F9FBFF_0%,_#F4F7FC_100%)]" />
      <div className="relative px-10 py-8">
        <div className="mb-8 flex items-start justify-between gap-6">
          <div>
            <div className="mb-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6E84BF]">Knowledge Hub Demo</div>
            <div className="mb-2 font-sans text-[2.35rem] font-semibold tracking-[-0.06em] text-ink">
              One clean story from knowledge base to helper.
            </div>
            <div className="max-w-[640px] font-sans text-[0.98rem] text-ink3">
              Situation in. Knowledge matched. Helper guidance out. Clear follow-through last.
            </div>
          </div>
          <button
            onClick={() => onExit('home')}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#D9E2F4] bg-white px-4 py-2.5 font-sans text-[13px] font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-400 hover:text-slate-950"
          >
            <span className="font-mono text-[11px]">←</span>
            Exit demo
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,980px)] lg:justify-center">
          <div className="sticky top-6 self-start">
            <div className="mb-3 font-mono text-[8px] uppercase tracking-[0.12em] text-ink3">Flow</div>
            <div className="relative mt-4">
              <div className="absolute left-[15px] top-3 h-[calc(100%-24px)] w-px bg-[#D9E2F4]" />
              <div className="space-y-5">
                {STEPS.map((step, idx) => {
                  const active = activeStep === step.id
                  const passed = STEPS.findIndex((item) => item.id === activeStep) > idx

                  return (
                    <a key={step.id} href={`#${step.id}`} className="relative flex w-full items-start gap-4 text-left">
                      <div
                        className={`relative z-10 mt-1 h-8 w-8 rounded-full border-4 bg-white ${
                          active ? 'border-[#3657D6]' : passed ? 'border-[#B7C8EE]' : 'border-[#D9E2F4]'
                        }`}
                      />
                      <div>
                        <div className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${active ? 'text-[#3657D6]' : 'text-ink3'}`}>
                          Step {idx + 1}
                        </div>
                        <div className={`mt-1 text-sm font-bold ${active ? 'text-ink' : 'text-ink2'}`}>{step.label}</div>
                        <div className={`mt-1 text-sm leading-6 ${active ? 'text-ink2' : 'text-ink3'}`}>{step.note}</div>
                        {active && idx < STEPS.length - 1 ? (
                          <div className="mt-2 font-mono text-[24px] leading-none tracking-[-0.04em] text-[#8AA0D1]">{countdown}</div>
                        ) : null}
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="space-y-8 lg:h-[calc(100vh-120px)] lg:snap-y lg:snap-mandatory lg:overflow-y-auto lg:pr-2"
          >
            <div
              ref={(element) => {
                sectionRefs.current.situation = element
              }}
              className="min-h-[84vh] snap-start snap-always"
            >
            <SectionShell id="situation" label="Situation" title={STEPS[0].title} note={STEPS[0].note} isActive={activeStep === 'situation'} index={1} nextLabel={STEPS[1].label} countdown={countdown}>
              <div className="grid items-stretch gap-5 grid-cols-[minmax(0,1fr)_220px]">
                <div className={`rounded-[28px] border px-6 py-6 transition-all duration-500 ${
                  activeStep === 'situation' ? 'border-[#CFE0FF] bg-[#F5F8FF]' : 'border-[#D9E2F4] bg-[#F8FAFF]'
                }`}>
                  <div className="mb-3 font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Situation intake</div>
                  <div className="mb-3 font-sans text-[0.92rem] font-semibold tracking-[-0.02em] text-ink">What&apos;s happening?</div>
                  <div className="mb-4 rounded-[20px] border border-[#CFE0FF] bg-white px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                    <div className="font-sans text-[1rem] leading-relaxed text-ink2 min-h-[30px]">
                      {typedText}
                      {activeStep === 'situation' ? <span className="ml-0.5 inline-block h-[18px] w-[2px] align-[-3px] bg-[#3657D6] animate-blink" /> : null}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Medication refusal', 'Escalation', 'Documentation needed'].map((item) => (
                      <div key={item} className="rounded-full border border-[#D9E2F4] bg-white px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-ink3">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`rounded-[28px] border px-5 py-5 transition-all duration-500 ${
                  activeStep === 'situation' ? 'border-[#BFD2FF] bg-[#EEF3FF]' : 'border-[#CFE0FF] bg-[#EEF3FF]'
                }`}>
                  <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[#6E84BF]">Say this</div>
                  <div className="font-sans text-[0.86rem] leading-relaxed text-navy">
                    “The user starts with what happened on shift, not a policy lookup.”
                  </div>
                </div>
              </div>
            </SectionShell>
            </div>

            <div
              ref={(element) => {
                sectionRefs.current.assist = element
              }}
              className="min-h-[84vh] snap-start snap-always"
            >
            <SectionShell id="assist" label="Knowledge Base" title={STEPS[1].title} note={STEPS[1].note} isActive={activeStep === 'assist'} index={2} nextLabel={STEPS[2].label} countdown={countdown}>
              <AssistFrame active={activeStep === 'assist'} typedText={SITUATION_TEXT} phase={assistPhase} />
            </SectionShell>
            </div>

            <div
              ref={(element) => {
                sectionRefs.current.walkthrough = element
              }}
              className="min-h-[84vh] snap-start snap-always"
            >
            <SectionShell id="walkthrough" label="Helper" title={STEPS[2].title} note={STEPS[2].note} isActive={activeStep === 'walkthrough'} index={3} nextLabel={STEPS[3].label} countdown={countdown}>
              <WalkthroughFrame active={activeStep === 'walkthrough'} phase={walkthroughPhase} noteText={walkthroughNoteText} />
            </SectionShell>
            </div>

            <div
              ref={(element) => {
                sectionRefs.current.eldermark = element
              }}
              className="min-h-[84vh] snap-start snap-always"
            >
            <SectionShell id="eldermark" label="Action Summary" title={STEPS[3].title} note={STEPS[3].note} isActive={activeStep === 'eldermark'} index={4}>
              <ElderMarkFrame active={activeStep === 'eldermark'} phase={eldermarkPhase} />
            </SectionShell>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
