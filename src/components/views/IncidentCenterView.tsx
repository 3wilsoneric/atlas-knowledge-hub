'use client'

import { useEffect, useRef, useState } from 'react'
import type { NavPage } from '@/lib/types'

const STEP_DURATIONS: Record<string, number> = {
  email: 6200,
  parsed: 5600,
  pushed: 5200,
  reviewed: 0,
}

const steps = [
  {
    key: 'email',
    title: 'Email caught',
    eyebrow: 'Step 1',
    summary: 'Incoming incident email lands in the incident center intake.',
    accent: 'blue',
  },
  {
    key: 'parsed',
    title: 'Reasoning + parse',
    eyebrow: 'Step 2',
    summary: 'Key facts, severity, and routing recommendation are extracted.',
    accent: 'violet',
  },
  {
    key: 'pushed',
    title: 'Push notification',
    eyebrow: 'Step 3',
    summary: 'The evening manager gets a mobile alert with the right context.',
    accent: 'amber',
  },
  {
    key: 'reviewed',
    title: 'Incident review',
    eyebrow: 'Step 4',
    summary: 'Manager expands the card, reads the report, and marks it reviewed.',
    accent: 'emerald',
  },
] as const

const emailBody = `Subject: Urgent Incident Report - San Pablo Evening Shift

Resident R. M. escalated during evening medication pass at approximately 8:41 PM. Staff attempted verbal de-escalation, but resident struck the unit door repeatedly and required supervisor response. Seclusion review initiated per protocol. Family has not yet been notified. Please review for overnight follow-up and leadership visibility.`

const parsedFacts = [
  { label: 'Facility', value: 'San Pablo' },
  { label: 'Client', value: 'R. M.' },
  { label: 'Type', value: 'Behavioral escalation' },
  { label: 'Severity', value: 'High' },
  { label: 'Occurred', value: '8:41 PM' },
  { label: 'Next action', value: 'Notify evening manager' },
]

const accentClasses = {
  blue: {
    railActive: 'border-blue-600',
    railDone: 'border-blue-300',
    eyebrow: 'text-blue-700',
    icon: 'bg-blue-100 text-blue-700',
    softPanel: 'border-blue-200 bg-blue-50/70',
    softBadge: 'text-blue-700',
    hero: 'border-blue-200 bg-gradient-to-br from-blue-50 to-white',
  },
  violet: {
    railActive: 'border-violet-600',
    railDone: 'border-violet-300',
    eyebrow: 'text-violet-700',
    icon: 'bg-violet-100 text-violet-700',
    softPanel: 'border-violet-200 bg-violet-50/70',
    softBadge: 'text-violet-700',
    hero: 'border-violet-200 bg-gradient-to-br from-violet-50 to-white',
  },
  amber: {
    railActive: 'border-amber-500',
    railDone: 'border-amber-300',
    eyebrow: 'text-amber-700',
    icon: 'bg-amber-100 text-amber-700',
    softPanel: 'border-amber-200 bg-amber-50/70',
    softBadge: 'text-amber-700',
    hero: 'border-amber-200 bg-gradient-to-br from-amber-50 to-white',
  },
  emerald: {
    railActive: 'border-emerald-600',
    railDone: 'border-emerald-300',
    eyebrow: 'text-emerald-700',
    icon: 'bg-emerald-100 text-emerald-700',
    softPanel: 'border-emerald-200 bg-emerald-50/70',
    softBadge: 'text-emerald-700',
    hero: 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white',
  },
} as const

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function SparklesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
      <path d="M5 16l.9 2.1L8 19l-2.1.9L5 22l-.9-2.1L2 19l2.1-.9L5 16Z" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    </svg>
  )
}

function SmartphoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10 5.5h4" />
      <circle cx="12" cy="18" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function BellRingIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M10.3 21a2 2 0 0 0 3.4 0" />
      <path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 14 18 8Z" />
      <path d="M4.5 3.5 2 6" />
      <path d="M19.5 3.5 22 6" />
    </svg>
  )
}

function ShieldAlertIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3 5 6v5c0 5 3.4 8.3 7 10 3.6-1.7 7-5 7-10V6l-7-3Z" />
      <path d="M12 8v4" />
      <circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.2 2.2 4.8-5.2" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function ChevronUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m18 15-6-6-6 6" />
    </svg>
  )
}

interface IncidentCenterViewProps {
  onBackHome?: (page: NavPage) => void
}

export default function IncidentCenterView({ onBackHome }: IncidentCenterViewProps) {
  const [phoneExpanded, setPhoneExpanded] = useState(false)
  const [activeStep, setActiveStep] = useState<(typeof steps)[number]['key']>('email')
  const [countdown, setCountdown] = useState(Math.ceil(STEP_DURATIONS.email / 1000))
  const [emailPreview, setEmailPreview] = useState('')
  const [parsedVisibleCount, setParsedVisibleCount] = useState(0)
  const [pushActive, setPushActive] = useState(false)
  const [reviewPhase, setReviewPhase] = useState(0)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const scrollContainerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const updateActiveStep = () => {
      const container = scrollContainerRef.current
      if (!container) return

      const containerRect = container.getBoundingClientRect()
      const targetY = containerRect.top + containerRect.height * 0.35

      let closestStep: (typeof steps)[number]['key'] = steps[0].key
      let closestDistance = Number.POSITIVE_INFINITY

      steps.forEach((step) => {
        const element = sectionRefs.current[step.key]
        if (!element) return

        const rect = element.getBoundingClientRect()
        const distance = Math.abs(rect.top - targetY)

        if (distance < closestDistance) {
          closestDistance = distance
          closestStep = step.key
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
    const currentIndex = steps.findIndex((step) => step.key === activeStep)
    const timers: number[] = []

    if (!duration || currentIndex < 0 || currentIndex >= steps.length - 1) {
      timers.push(window.setTimeout(() => setCountdown(0), 0))
      if (activeStep === 'reviewed') {
        timers.push(window.setTimeout(() => setReviewPhase(1), 500))
        timers.push(window.setTimeout(() => setPhoneExpanded(true), 1400))
        timers.push(window.setTimeout(() => setReviewPhase(2), 2200))
      }
      return () => timers.forEach((timer) => window.clearTimeout(timer))
    }

    timers.push(window.setTimeout(() => setCountdown(Math.ceil(duration / 1000)), 0))

    const startedAt = window.performance.now()
    const interval = window.setInterval(() => {
      const elapsed = window.performance.now() - startedAt
      const remaining = Math.max(0, Math.ceil((duration - elapsed) / 1000))
      setCountdown(remaining)
    }, 250)
    timers.push(interval)

    if (activeStep === 'email') {
      timers.push(window.setTimeout(() => setEmailPreview(''), 0))
      let index = 0
      const typing = window.setInterval(() => {
        index += 4
        setEmailPreview(emailBody.slice(0, index))
        if (index >= emailBody.length) window.clearInterval(typing)
      }, 32)
      timers.push(typing)
    }

    if (activeStep === 'parsed') {
      timers.push(window.setTimeout(() => setParsedVisibleCount(0), 0))
      parsedFacts.forEach((_, idx) => {
        timers.push(window.setTimeout(() => setParsedVisibleCount(idx + 1), 700 + idx * 260))
      })
    }

    if (activeStep === 'pushed') {
      timers.push(window.setTimeout(() => setPushActive(false), 0))
      timers.push(window.setTimeout(() => setPushActive(true), 900))
    }

    if (activeStep === 'reviewed') {
      timers.push(window.setTimeout(() => setPhoneExpanded(false), 0))
      timers.push(window.setTimeout(() => setReviewPhase(0), 0))
    }

    timers.push(
      window.setTimeout(() => {
        const nextStep = steps[currentIndex + 1]
        const nextElement = sectionRefs.current[nextStep.key]
        nextElement?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, duration)
    )

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.forEach((timer) => window.clearInterval(timer))
    }
  }, [activeStep])

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_28%),linear-gradient(180deg,#f8fafc_0%,#f3f6fb_100%)] px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-[1460px]">
        <div className="mb-6 flex justify-end">
          <button
            onClick={() => onBackHome?.('home')}
            className="inline-flex items-center gap-2 rounded-full border border-[#D9E2F4] bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-400 hover:text-slate-950"
          >
            <span className="font-mono text-[11px]">←</span>
            Exit demo
          </button>
        </div>
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,900px)] lg:justify-center">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">Incident email to mobile review</h1>

            <div className="relative mt-6">
              <div className="absolute left-[15px] top-3 h-[calc(100%-24px)] w-px bg-slate-200" />
              <div className="space-y-5">
                {steps.map((step, index) => {
                  const accent = accentClasses[step.accent]
                  const isActive = activeStep === step.key
                  const isPassed = steps.findIndex((item) => item.key === activeStep) > index

                  return (
                    <div key={step.key} className="relative flex w-full items-start gap-4 text-left">
                      <div
                        className={`relative z-10 mt-1 h-8 w-8 rounded-full border-4 bg-white ${
                          isActive ? accent.railActive : isPassed ? accent.railDone : 'border-slate-300'
                        }`}
                      />
                      <div>
                        <div
                          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                            isActive ? accent.eyebrow : 'text-slate-500'
                          }`}
                        >
                          {step.eyebrow}
                        </div>
                        <div className={`mt-1 text-sm font-bold ${isActive ? 'text-slate-950' : 'text-slate-700'}`}>{step.title}</div>
                        <div className={`mt-1 text-sm leading-6 ${isActive ? 'text-slate-600' : 'text-slate-500'}`}>{step.summary}</div>
                        {isActive && step.key !== 'reviewed' ? (
                          <div className="mt-2 font-mono text-[24px] leading-none tracking-[-0.04em] text-[#8AA0D1]">{countdown}</div>
                        ) : null}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-600">
              Scroll down through the flow, then use the phone mock to open the incident card and review the report.
            </p>
          </aside>

          <section
            ref={(element) => {
              scrollContainerRef.current = element
            }}
            className="space-y-5 lg:h-[calc(100vh-120px)] lg:snap-y lg:snap-mandatory lg:overflow-y-auto lg:pr-2"
          >
            <article
              ref={(element) => {
                sectionRefs.current.email = element
              }}
              className="min-h-[74vh] snap-start snap-always rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accentClasses.blue.icon}`}>
                  <MailIcon />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Step 1</p>
                  <h2 className="mt-1 text-[1.55rem] font-bold tracking-tight text-slate-950">Email catch</h2>
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Why it matters</div>
                  <div className="mt-2.5 space-y-2.5 text-[13px] leading-6 text-slate-700">
                    <p>
                      The email arrives in plain language from the facility, which is realistic for how evening incidents
                      are actually reported.
                    </p>
                    <p>This is the raw handoff point before any parsing or downstream routing happens.</p>
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-200 bg-[#f3f2f1] px-4 py-2">
                    <div className="h-3 w-3 rounded-full bg-[#c8c6c4]" />
                    <div className="h-3 w-3 rounded-full bg-[#c8c6c4]" />
                    <div className="h-3 w-3 rounded-full bg-[#c8c6c4]" />
                    <div className="ml-3 text-sm font-semibold text-slate-700">Outlook</div>
                  </div>
                  <div className="p-4">
                    <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-3.5">
                      <div className="grid gap-1.5 text-[13px] md:grid-cols-[68px_1fr]">
                        <div className="font-semibold text-slate-500">From</div>
                        <div className="text-slate-900">unitlead@sanpablo.org</div>
                        <div className="font-semibold text-slate-500">To</div>
                        <div className="text-slate-900">incidents@alamohm.com</div>
                        <div className="font-semibold text-slate-500">Subject</div>
                        <div className="font-semibold text-slate-900">Urgent Incident Report - San Pablo Evening Shift</div>
                        <div className="font-semibold text-slate-500">Time</div>
                        <div className="text-slate-900">8:44 PM</div>
                      </div>
                    </div>
                    <pre className="mt-3 min-h-[142px] whitespace-pre-wrap text-[12px] leading-5 text-slate-700">
                      {activeStep === 'email' ? emailPreview : emailBody}
                      {activeStep === 'email' ? <span className="ml-0.5 inline-block h-[15px] w-[2px] align-[-2px] bg-blue-600 animate-blink" /> : null}
                    </pre>
                  </div>
                </div>
              </div>
            </article>

            <article
              ref={(element) => {
                sectionRefs.current.parsed = element
              }}
              className="min-h-[74vh] snap-start snap-always rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accentClasses.violet.icon}`}>
                  <SparklesIcon />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Step 2</p>
                  <h2 className="mt-1 text-[1.55rem] font-bold tracking-tight text-slate-950">Reasoning and structured parse</h2>
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-[0.84fr_1.16fr]">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Model reasoning</div>
                  <div className="mt-2.5 space-y-2.5 text-[13px] leading-6 text-slate-700">
                    <p>
                      The model detects active escalation, supervisor response, and seclusion review, which together raise
                      priority.
                    </p>
                    <p>
                      It extracts the incident type, facility, resident, time, and unresolved family notification from the
                      email body.
                    </p>
                    <p>It recommends leadership visibility now and mobile follow-up for the evening manager.</p>
                  </div>
                </div>

                <div className={`rounded-[24px] border p-4 ${accentClasses.violet.softPanel}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentClasses.violet.softBadge}`}>Parsed output</div>
                    <div className={`rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${accentClasses.violet.softBadge}`}>Ready</div>
                  </div>
                  <div className="mt-3 grid gap-2.5 md:grid-cols-2">
                    {parsedFacts.map((fact, idx) => (
                      <div
                        key={fact.label}
                        className={`rounded-2xl bg-white p-3 shadow-sm transition-all duration-500 ${
                          activeStep === 'parsed'
                            ? idx < parsedVisibleCount
                              ? 'translate-y-0 opacity-100'
                              : 'translate-y-3 opacity-25'
                            : 'translate-y-0 opacity-100'
                        }`}
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{fact.label}</div>
                        <div className="mt-2 text-sm font-bold text-slate-900">{fact.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article
              ref={(element) => {
                sectionRefs.current.pushed = element
              }}
              className="min-h-[74vh] snap-start snap-always rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accentClasses.amber.icon}`}>
                  <SendIcon />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Step 3</p>
                  <h2 className="mt-1 text-[1.55rem] font-bold tracking-tight text-slate-950">Push notification to the manager</h2>
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Notification logic</div>
                  <div className="mt-2.5 space-y-2.5 text-[13px] leading-6 text-slate-700">
                    <p>
                      High-priority incidents create a mobile push so the manager can review from home without logging into
                      a full desktop dashboard.
                    </p>
                    <p>The message is short, urgent, and tied directly to the review experience that opens on the phone.</p>
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="rounded-[22px] border border-slate-200 bg-[#f3f6fb] p-3">
                    <div className={`mx-auto w-[286px] max-w-full rounded-[16px] border border-[#EEF2F7] bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFD_100%)] px-3 py-2.5 shadow-[0_14px_30px_rgba(15,23,42,0.10)] transition-all duration-500 ${pushActive ? 'scale-[1.03] ring-4 ring-amber-100' : ''}`}>
                      <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                        <span>Notification Center</span>
                        <span>now</span>
                      </div>
                      <div className="mt-2 flex items-start gap-2.5">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-[10px] ${accentClasses.amber.icon}`}>
                          <BellRingIcon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-[10px] font-semibold text-slate-900">Alamo Platform</div>
                            <div className="text-[9px] font-medium text-slate-400">9:01 PM</div>
                          </div>
                          <div className="mt-0.5 text-[11px] font-semibold leading-4 text-slate-800">High-priority incident requires review</div>
                          <div className="mt-0.5 text-[10px] leading-4 text-slate-600">
                            San Pablo behavioral escalation. Open the mobile incident review now.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article
              ref={(element) => {
                sectionRefs.current.reviewed = element
              }}
              className="min-h-[74vh] snap-start snap-always rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accentClasses.emerald.icon}`}>
                  <SmartphoneIcon />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Step 4</p>
                  <h2 className="mt-1 text-[1.55rem] font-bold tracking-tight text-slate-950">Mobile incident review</h2>
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Evening manager context</div>
                  <div className="mt-2.5 space-y-2.5 text-[13px] leading-6 text-slate-700">
                    <p>
                      This screen is built for someone at home in the evening who needs a 24-hour snapshot stream, not a
                      dense desktop incident center.
                    </p>
                    <p>They expand the rectangle, read the full report, and mark the incident reviewed.</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="relative h-[500px] w-[252px] shrink-0 rounded-[38px] border-[8px] border-[#1f2937] bg-[#1f2937] p-1 shadow-[0_18px_50px_rgba(15,23,42,0.2)]">
                    <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-4 w-24 -translate-x-1/2 rounded-full bg-[#111827]" />
                    <div className="h-full overflow-hidden rounded-[30px] bg-[#f5f7fb] ring-1 ring-white/10">
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-3.5 pb-2 pt-3">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">Mobile</div>
                          <div className="mt-1 text-[15px] font-bold tracking-tight text-slate-900">Incident Snapshot</div>
                        </div>
                        <div className="text-xs font-semibold text-slate-500">9:02 PM</div>
                      </div>

                      <div className="space-y-3 px-3 py-3">
                        <div className={`rounded-[16px] border p-3 ${accentClasses.emerald.hero}`}>
                          <div className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${accentClasses.emerald.softBadge}`}>
                            Last 24 Hours
                          </div>
                          <div className="mt-2 text-[13px] font-bold leading-4.5 text-slate-900">2 high-priority incidents need review</div>
                          <div className="mt-1.5 text-[11px] leading-4.5 text-slate-600">
                            Open the newest card first. Family notification is still pending.
                          </div>
                        </div>

                        <div className="rounded-[18px] border border-slate-200 bg-white p-3 shadow-sm">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">San Pablo · Behavioral</div>
                              <div className="mt-1.5 text-[14px] font-bold text-slate-900">R. M.</div>
                              <div className="mt-1.5 text-[11px] leading-4.5 text-slate-700">
                                Escalation required seclusion review and supervisor follow-up.
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="rounded-full bg-red-50 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-red-700">
                                High
                              </div>
                              <button onClick={() => setPhoneExpanded((current) => !current)} className={`text-slate-500 transition-transform ${reviewPhase >= 1 ? 'scale-110 text-blue-700' : ''}`}>
                                {phoneExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
                              </button>
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between text-[10px] font-medium text-slate-500">
                            <span>8:41 PM</span>
                            <span>INC-2041</span>
                          </div>

                          {phoneExpanded ? (
                            <div className="mt-2.5 space-y-2.5 border-t border-slate-100 pt-2.5">
                              <div className="rounded-2xl bg-slate-50 p-3 text-[11px] leading-4.5 text-slate-700">
                                Resident escalated during evening medication pass. Staff attempted verbal de-escalation and
                                supervisor responded. Seclusion review initiated per protocol. Family notification remains
                                pending.
                              </div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
                                  <ShieldAlertIcon />
                                  Evening manager review
                                </div>
                                <button className={`inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white transition-all duration-500 ${reviewPhase >= 2 ? 'scale-[1.04] shadow-[0_12px_30px_rgba(37,99,235,0.28)]' : ''}`}>
                                  <CheckCircleIcon />
                                  Mark reviewed
                                </button>
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                    <div className="pointer-events-none absolute bottom-1.5 left-1/2 h-1.5 w-24 -translate-x-1/2 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            </article>
          </section>
        </div>
      </div>
    </main>
  )
}
