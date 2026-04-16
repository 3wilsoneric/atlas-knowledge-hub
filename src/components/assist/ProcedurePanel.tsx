'use client'

import { useState } from 'react'
import { getProcedureMatchReasons } from '@/lib/utils'
import type { Procedure } from '@/lib/types'
import HR from '@/components/ui/HR'
import Status from '@/components/ui/Status'

interface ProcedurePanelProps {
    proc: Procedure
    query: string
    onClear: () => void
    onWalkthrough: (proc: Procedure) => void
    onSwitch: (id: number) => void
    otherMatches: Procedure[]
}

export default function ProcedurePanel({ proc, query, onClear, onWalkthrough, onSwitch, otherMatches }: ProcedurePanelProps) {
    const [expandedStep, setExpandedStep] = useState<string | null>(null)
    const matchReasons = getProcedureMatchReasons(query, proc)
    const immediateSteps = proc.steps.slice(0, 3)
    const documentationSteps = proc.steps.filter((step) => step.note_prompt).slice(0, 3)

    return (
        <div className="pb-18 max-w-[940px]">
            {query && (
                <div className="font-mono text-[9px] text-teal tracking-[0.1em] uppercase mb-3.5">
                    Matched for &quot;{query}&quot;
                </div>
            )}

            <div className="flex items-start justify-between gap-5 mb-1.5">
                <div>
                    <div className="flex items-baseline gap-2.5 mb-1.5">
                        <span className="font-mono text-[10.5px] text-ink3">{proc.code}</span>
                        <Status label={proc.status} variant={proc.status} />
                    </div>
                    <h2 className="font-sans text-[1.45rem] font-semibold tracking-[-0.04em] text-ink leading-tight mb-1.5">{proc.title}</h2>
                    <div className="font-mono text-[10px] text-ink3 tracking-[0.04em]">
                        {proc.dept} · {proc.role} · Updated {proc.updated_at}
                    </div>
                </div>
                <button
                    onClick={onClear}
                    className="font-mono text-[9px] text-ink3 bg-transparent border border-border rounded-xl px-3 py-2 tracking-[0.05em] flex-shrink-0 mt-1 hover:border-navy transition-colors"
                >
                    ← new search
                </button>
            </div>

            <HR className="my-6" />

            <div className="grid grid-cols-[minmax(0,1fr)_248px] gap-4 mb-6">
                <div className="rounded-[28px] border border-border bg-white px-5 py-5 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-3">Why this is the best fit</div>
                    <p className="font-sans text-[0.9rem] text-ink2 leading-[1.65] mb-4">{proc.overview}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                        {matchReasons.map((reason) => (
                            <span key={reason} className="rounded-full bg-light border border-border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-ink3">
                                {reason}
                            </span>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-light border border-border px-4 py-4">
                            <div className="font-mono text-[9px] text-ink3 tracking-[0.08em] uppercase mb-2">Do first</div>
                            <div className="flex flex-col gap-2">
                                {immediateSteps.slice(0, 2).map((step, idx) => (
                                    <div key={step.id} className="flex gap-2.5">
                                        <span className="font-mono text-[9px] text-red mt-0.5">{String(idx + 1).padStart(2, '0')}</span>
                                        <span className="font-sans text-[0.84rem] text-ink2 leading-relaxed">{step.title}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-2xl bg-light border border-border px-4 py-4">
                            <div className="font-mono text-[9px] text-ink3 tracking-[0.08em] uppercase mb-2">Be ready to document</div>
                            <div className="font-sans text-[0.82rem] text-ink2 leading-relaxed">
                                You&apos;ll likely need the event time, who was notified, the resident&apos;s response, and any follow-up observations.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rounded-[28px] border border-border bg-white px-4 py-4 shadow-[0_10px_40px_rgba(22,32,51,0.04)] h-fit">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-2">Recommended next move</div>
                    <div className="font-sans text-[0.95rem] font-semibold text-ink tracking-[-0.02em] mb-2">Review, then start the guided run.</div>
                    <div className="font-sans text-[0.82rem] text-ink3 leading-relaxed mb-4">
                        Use the walkthrough when you want step-by-step guidance and a clean completion record.
                    </div>
                    <button
                        onClick={() => onWalkthrough(proc)}
                        className="w-full px-4 py-2.5 rounded-xl bg-navy text-white font-sans text-[12px] font-bold tracking-[0.02em] hover:opacity-95 transition-opacity border-none cursor-pointer mb-3"
                    >
                        Start walkthrough
                    </button>
                    <div className="font-mono text-[8px] text-ink3 tracking-[0.06em] leading-relaxed">
                        Best when you need to document in real time or hand off a completion record.
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-[24px] border border-border bg-white px-4.5 py-4.5 shadow-[0_10px_30px_rgba(22,32,51,0.04)]">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-3">Immediate actions</div>
                    <div className="flex flex-col gap-3">
                        {immediateSteps.map((step, idx) => (
                            <div key={step.id} className="flex gap-3">
                                <div className="w-7 h-7 rounded-full bg-light border border-border flex items-center justify-center flex-shrink-0">
                                    <span className="font-mono text-[9px] text-navy">{idx + 1}</span>
                                </div>
                                <div>
                                    <div className="font-sans text-[0.88rem] font-semibold text-ink mb-1">{step.title}</div>
                                    <div className="font-sans text-[0.8rem] text-ink3 leading-relaxed">{step.body}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-[24px] border border-border bg-white px-4.5 py-4.5 shadow-[0_10px_30px_rgba(22,32,51,0.04)]">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-3">Documentation checklist</div>
                    <div className="flex flex-col gap-3">
                        {documentationSteps.map((step) => (
                            <div key={step.id} className="rounded-2xl bg-light border border-border px-4 py-3">
                                <div className="font-sans text-[0.84rem] font-semibold text-ink mb-1">{step.title}</div>
                                <div className="font-sans text-[0.8rem] text-ink3 leading-relaxed">{step.note_prompt}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <div className="flex items-center justify-between gap-4 mb-3.5">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase">
                        Full SOP breakdown · {proc.steps.length} steps
                    </div>
                    <div className="font-sans text-[0.78rem] text-ink3">
                        Expand a step to review the detail before you start.
                    </div>
                </div>
                <div className="rounded-[28px] border border-border bg-white px-4 py-4 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
                    {proc.steps.map((step, i) => {
                        const open = expandedStep === step.id

                        return (
                            <div key={step.id} className={`${i < proc.steps.length - 1 ? 'mb-2' : ''}`}>
                                <button
                                    onClick={() => setExpandedStep(open ? null : step.id)}
                                    className={`flex gap-4 items-start w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-150 ${open ? 'bg-navy border-navy shadow-sm' : 'bg-bg border-border hover:border-navy hover:bg-light'}`}
                                >
                                    <span className={`font-mono text-[11px] font-semibold flex-shrink-0 min-w-[22px] pt-px ${open ? 'text-white/50' : 'text-red'}`}>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className={`font-sans text-[0.9rem] font-semibold flex-1 leading-snug ${open ? 'text-white' : 'text-ink'}`}>
                                        {step.title}
                                    </span>
                                    <span className={`font-mono text-[10px] flex-shrink-0 ${open ? 'text-white/40' : 'text-ink3'}`}>
                                        {open ? '▲' : '▼'}
                                    </span>
                                </button>
                                {open && (
                                    <div className="border border-navy border-t-0 bg-bg px-5 py-4 pl-[54px] rounded-b-2xl">
                                        {step.caution && (
                                            <div className="mb-3.5 px-3.5 py-2.5 bg-[#fff8f8] border-l-[3px] border-red">
                                                <div className="font-mono text-[9px] text-red tracking-[0.09em] uppercase mb-1 font-semibold">Caution</div>
                                                <div className="font-sans text-[0.8rem] text-ink leading-relaxed">{step.caution}</div>
                                            </div>
                                        )}
                                        <p className={`font-sans text-[0.84rem] text-ink2 leading-[1.65] ${step.note_prompt ? 'mb-3.5' : 'mb-0'}`}>{step.body}</p>
                                        {step.note_prompt && (
                                            <div className="font-mono text-[8px] text-ink3 tracking-[0.06em] pt-2.5 border-t border-border">
                                                Document: {step.note_prompt}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {proc.resources.length > 0 && (
                <>
                    <HR className="mb-5" />
                    <div className="mb-7">
                        <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-3">Required resources</div>
                        <div className="grid grid-cols-3 gap-2.5">
                            {proc.resources.map((r) => (
                                <div key={r.code} className="p-3 rounded-2xl border border-border bg-light hover:border-navy transition-colors cursor-pointer">
                                    <div className="font-mono text-[9px] text-red tracking-[0.08em] uppercase mb-1 font-semibold">{r.type}</div>
                                    <div className="font-sans text-[0.875rem] text-ink font-semibold leading-snug mb-1">{r.label}</div>
                                    <div className="font-mono text-[9.5px] text-ink3">{r.code}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {otherMatches.length > 0 && (
                <>
                    <HR className="mb-5" />
                    <div>
                        <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-3">Also relevant</div>
                        {otherMatches.map((p, i, arr) => (
                            <div key={p.id}>
                                <button onClick={() => onSwitch(p.id)} className="flex gap-3.5 w-full text-left py-2.5 bg-transparent border-none cursor-pointer items-baseline group">
                                    <span className="font-mono text-[9.5px] text-ink3 min-w-[64px] flex-shrink-0">{p.code}</span>
                                    <span className="font-sans text-[0.95rem] text-ink group-hover:text-red transition-colors">{p.title}</span>
                                </button>
                                {i < arr.length - 1 && <HR />}
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
