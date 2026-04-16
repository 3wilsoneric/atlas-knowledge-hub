'use client'

import { useRef, useState } from 'react'
import { QUICK_TAPS, mockProcedures } from '@/lib/data'
import { getProcedureMatchReasons, searchProcedures } from '@/lib/utils'
import type { Procedure, WalkthroughLaunchContext } from '@/lib/types'
import HR from '@/components/ui/HR'
import ProcedurePanel from './ProcedurePanel'

interface ClinicalAssistProps {
    onStartWalkthrough: (proc: Procedure, context?: WalkthroughLaunchContext) => void
}

const INPUT_HINTS = ['What happened', 'Urgency level', 'Resident response']
const NO_MATCH_TIPS = ['Use concrete terms', 'Include the behavior or risk', 'Try a common situation shortcut']

export default function ClinicalAssist({ onStartWalkthrough }: ClinicalAssistProps) {
    const [query, setQuery] = useState('')
    const [submitted, setSubmitted] = useState('')
    const [loading, setLoading] = useState(false)
    const [results, setResults] = useState<Procedure[] | null>(null)
    const [disambig, setDisambig] = useState<Procedure[] | null>(null)
    const [activeProcId, setActiveProcId] = useState<number | null>(null)
    const inputRef = useRef<HTMLTextAreaElement>(null)

    const activeProc = activeProcId != null ? mockProcedures.find((p) => p.id === activeProcId) ?? null : null
    const topMatches = results?.slice(0, 3) ?? []
    const isIdle = results === null && !loading

    const dispatch = (rawQuery: string, procIds: number[] | null = null) => {
        const searchQ = rawQuery.trim()
        if (!searchQ && !procIds) return

        setSubmitted(searchQ)
        setLoading(true)
        setResults(null)
        setDisambig(null)
        setActiveProcId(null)

        setTimeout(() => {
            setLoading(false)
            const matches = procIds
                ? procIds.map((id) => mockProcedures.find((p) => p.id === id)).filter(Boolean) as Procedure[]
                : searchProcedures(searchQ)

            if (matches.length === 0) {
                setResults([])
                return
            }

            setResults(matches)

            if (matches.length === 1) {
                setActiveProcId(matches[0].id)
                return
            }

            setDisambig(matches.slice(0, 3))
        }, 420)
    }

    const reset = () => {
        setQuery('')
        setSubmitted('')
        setResults(null)
        setDisambig(null)
        setActiveProcId(null)
        setTimeout(() => inputRef.current?.focus(), 50)
    }

    return (
        <div className="flex overflow-hidden bg-cream" style={{ height: 'calc(100vh - 72px)' }}>
            <div className="w-[292px] border-r border-border bg-white flex flex-col flex-shrink-0">
                <div className="px-4.5 pt-5 pb-4 border-b border-border">
                    <div className="font-mono text-[9px] text-ink3 tracking-[0.12em] uppercase mb-2.5">Clinical assist</div>
                    <div className="font-sans text-[1.08rem] font-semibold tracking-[-0.03em] text-ink mb-1.5">Describe the situation</div>
                    <p className="font-sans text-[0.83rem] text-ink3 leading-relaxed mb-3">
                        Use plain language. Include what happened, the immediate concern, and what the resident or staff member is doing now.
                    </p>
                    <textarea
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault()
                                dispatch(query)
                            }
                        }}
                        placeholder="Example: Resident refused evening insulin and is getting agitated."
                        rows={3}
                        autoFocus
                        className="w-full px-3 py-2.5 bg-light border border-border font-sans text-[0.88rem] text-ink outline-none resize-none leading-[1.5] focus:border-navy transition-colors block rounded-2xl"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {INPUT_HINTS.map((item) => (
                            <span key={item} className="rounded-full bg-light border border-border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-ink3">
                                {item}
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-2 mt-2.5">
                        <button
                            onClick={() => dispatch(query)}
                            disabled={!query.trim()}
                            className={`flex-1 py-2.5 rounded-xl font-sans text-[12px] font-bold tracking-[0.02em] border transition-all ${query.trim() ? 'bg-navy border-navy text-white cursor-pointer' : 'bg-light border-border text-ink3 cursor-default'}`}
                        >
                            Find best-fit procedure
                        </button>
                        {!isIdle && (
                            <button onClick={reset} className="px-3 py-2.5 rounded-xl bg-transparent border border-border font-mono text-[9px] text-ink3 tracking-[0.05em] cursor-pointer hover:border-navy transition-colors">
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto py-3">
                    <div className="px-4.5 mb-2.5">
                        <div className="font-mono text-[9px] text-ink3 tracking-[0.12em] uppercase mb-2.5">Common situations</div>
                        <div className="font-sans text-[0.8rem] text-ink3 leading-relaxed">
                            Start with a common scenario if you need to move quickly.
                        </div>
                    </div>
                    {QUICK_TAPS.map((tap, i, arr) => (
                        <div key={tap.label}>
                            <button
                                onClick={() => {
                                    setQuery(tap.label)
                                    dispatch(tap.label, tap.ids)
                                }}
                                className={`block w-full text-left px-4.5 py-2.5 border-none cursor-pointer font-sans text-[0.84rem] transition-all border-l-[3px] ${submitted === tap.label ? 'bg-light text-ink border-l-navy font-medium' : 'bg-transparent text-ink2 border-l-transparent hover:bg-light hover:text-ink'}`}
                            >
                                {tap.label}
                            </button>
                            {i < arr.length - 1 && <HR className="mx-4.5" />}
                        </div>
                    ))}
                </div>

                <div className="px-4.5 py-2.5 border-t border-border bg-white">
                    <div className="rounded-2xl bg-light border border-border px-3 py-2.5">
                        <div className="font-mono text-[8px] text-ink3 tracking-[0.08em] uppercase mb-1">Safety reminder</div>
                        <div className="font-sans text-[0.78rem] text-ink3 leading-relaxed">
                            If there is immediate danger, medical instability, or a need for emergency intervention, follow emergency escalation first.
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {isIdle && (
                    <div className="px-10 py-10">
                        <div className="rounded-[28px] border border-border bg-white px-7 py-7 shadow-[0_10px_40px_rgba(22,32,51,0.04)] max-w-[900px]">
                            <div className="font-mono text-[9px] text-teal tracking-[0.12em] uppercase mb-3">Decision support</div>
                            <div className="font-sans text-[1.65rem] font-semibold tracking-[-0.04em] text-ink mb-2.5 leading-tight">
                                Find the right procedure without losing momentum.
                            </div>
                            <p className="font-sans text-[0.92rem] text-ink3 leading-[1.65] max-w-[620px] mb-6">
                                Clinical Assist is built for moments when someone needs direction fast. Describe the situation, review why the SOP matched, then move directly into the guided walkthrough.
                            </p>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    {
                                        label: '1. Describe',
                                        body: 'Use normal language like “resident refused meds” or “patient escalating in hallway.”',
                                    },
                                    {
                                        label: '2. Confirm fit',
                                        body: 'See the recommended SOP, why it matched, and the first actions to take.',
                                    },
                                    {
                                        label: '3. Act',
                                        body: 'Start the walkthrough when you are ready to document and complete the workflow.',
                                    },
                                ].map((item) => (
                                    <div key={item.label} className="rounded-2xl bg-light border border-border px-4 py-3.5">
                                        <div className="font-mono text-[9px] text-ink3 tracking-[0.08em] uppercase mb-2">{item.label}</div>
                                        <div className="font-sans text-[0.84rem] text-ink2 leading-relaxed">{item.body}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {loading && (
                    <div className="px-10 py-10">
                        <div className="rounded-[28px] border border-border bg-white px-7 py-7 shadow-[0_10px_40px_rgba(22,32,51,0.04)] max-w-[820px]">
                            <div className="font-mono text-[9px] text-ink3 tracking-[0.12em] uppercase mb-3">Reviewing situation</div>
                            <div className="font-sans text-[1.12rem] font-semibold tracking-[-0.03em] text-ink mb-3">Finding the best-fit procedure</div>
                            <div className="flex items-center gap-3 mb-5">
                                {[0, 1, 2].map((i) => (
                                    <div key={i} className="w-[7px] h-[7px] bg-ink3 animate-blink rounded-full" style={{ animationDelay: `${i * 0.18}s` }} />
                                ))}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {[1, 2].map((item) => (
                                    <div key={item} className="rounded-2xl bg-light border border-border px-4 py-4">
                                        <div className="h-3 w-24 rounded-full bg-border mb-3" />
                                        <div className="h-3 w-full rounded-full bg-border mb-2" />
                                        <div className="h-3 w-4/5 rounded-full bg-border" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {!loading && results !== null && results.length === 0 && (
                    <div className="px-10 py-10">
                        <div className="font-mono text-[10px] text-ink3 tracking-[0.1em] uppercase mb-3">No match found</div>
                        <p className="font-sans text-[1rem] text-ink2 leading-[1.7] max-w-[440px] mb-6">
                            No procedure matched &quot;{submitted}&quot;. Try rephrasing, or browse all procedures directly.
                        </p>
                        <div className="grid grid-cols-3 gap-3 max-w-[760px] mb-6">
                            {NO_MATCH_TIPS.map((tip) => (
                                <div key={tip} className="rounded-2xl bg-light border border-border px-4 py-3.5">
                                    <div className="font-sans text-[0.9rem] text-ink2 leading-relaxed">{tip}</div>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col max-w-[460px] border border-border rounded-[24px] overflow-hidden bg-white shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
                            {mockProcedures.map((p, i, arr) => (
                                <div key={p.id}>
                                    <button onClick={() => setActiveProcId(p.id)} className="flex gap-3.5 w-full text-left px-4 py-3.5 bg-transparent border-none cursor-pointer items-baseline hover:bg-light">
                                        <span className="font-mono text-[9.5px] text-ink3 min-w-[58px]">{p.code}</span>
                                        <span className="font-sans text-[0.9rem] text-ink font-medium">{p.title}</span>
                                    </button>
                                    {i < arr.length - 1 && <HR />}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {!loading && disambig && !activeProcId && (
                    <div className="px-10 py-9">
                        <div className="font-mono text-[10px] text-ink3 tracking-[0.1em] uppercase mb-2">Clarify the best fit</div>
                        <p className="font-sans text-[1.05rem] text-ink2 leading-[1.65] max-w-[620px] mb-7">
                            A few procedures could apply. Choose the one that best matches the current risk and what needs to happen next.
                        </p>
                        <div className="flex flex-col gap-3 max-w-[620px]">
                            {disambig.map((proc) => (
                                <button key={proc.id} onClick={() => setActiveProcId(proc.id)} className="px-5 py-4.5 bg-white rounded-[24px] border border-border cursor-pointer text-left hover:border-navy hover:shadow-md transition-all">
                                    <div className="flex items-baseline gap-2.5 mb-1.5">
                                        <span className="font-mono text-[9.5px] text-ink3">{proc.code}</span>
                                        <span className="font-mono text-[9px] text-ink3 tracking-[0.05em]">{proc.dept}</span>
                                    </div>
                                    <div className="font-sans text-[1.02rem] font-semibold text-ink mb-1.5">{proc.title}</div>
                                    <div className="font-sans text-[0.9rem] text-ink3 leading-relaxed mb-3">{proc.overview}</div>
                                    <div className="flex flex-wrap gap-2">
                                        {getProcedureMatchReasons(submitted, proc).map((reason) => (
                                            <span key={reason} className="rounded-full bg-light border border-border px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.06em] text-ink3">
                                                {reason}
                                            </span>
                                        ))}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {!loading && activeProc && (
                    <div className="px-10 pt-7">
                        {topMatches.length > 1 && (
                            <div className="max-w-[980px] mb-5 rounded-[24px] border border-border bg-white px-5 py-4 shadow-[0_10px_30px_rgba(22,32,51,0.04)]">
                                <div className="flex items-center justify-between gap-4 mb-3">
                                    <div>
                                        <div className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase mb-1">Alternative matches</div>
                                        <div className="font-sans text-[0.95rem] text-ink2">If the situation changes, these are the other likely fits.</div>
                                    </div>
                                    <button onClick={reset} className="px-3 py-2 rounded-xl bg-light border border-border font-mono text-[10px] text-ink3 tracking-[0.05em] cursor-pointer hover:border-navy transition-colors">
                                        New search
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2.5">
                                    {topMatches.map((proc) => (
                                        <button
                                            key={proc.id}
                                            onClick={() => setActiveProcId(proc.id)}
                                            className={`rounded-full border px-3 py-2 font-sans text-[13px] transition-colors cursor-pointer ${proc.id === activeProc.id ? 'bg-[#EEF3FF] border-[#DCE6FF] text-navy font-semibold' : 'bg-light border-border text-ink2 hover:border-navy hover:text-ink'}`}
                                        >
                                            {proc.code} · {proc.title}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        <ProcedurePanel
                            proc={activeProc}
                            query={submitted}
                            onClear={reset}
                            onWalkthrough={(proc) => onStartWalkthrough(proc, { source: 'assist', query: submitted })}
                            onSwitch={setActiveProcId}
                            otherMatches={results?.filter((p) => p.id !== activeProcId) ?? []}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
