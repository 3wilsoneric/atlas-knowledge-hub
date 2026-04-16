'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'

type AppModalType = 'video' | 'screenshot'

interface IntegratedAppItem {
    id: string
    title: string
    subtitle: string
    points: string[]
    type: AppModalType
}

const APPS: IntegratedAppItem[] = [
    {
        id: 'knowledge-hub',
        title: 'Knowledge Hub',
        subtitle: 'Behavioral health SOPs, policy guidance, and guided documentation workflows.',
        points: [
            'Centralizes procedures, policies, forms, and training references in one surface.',
            'Guides staff from scenario intake into the right workflow without losing context.',
            'Supports faster decision-making, cleaner handoff, and more consistent charting.',
        ],
        type: 'video',
    },
    {
        id: 'eldermark',
        title: 'ElderMark',
        subtitle: 'Resident records, charting workflows, and required documentation steps.',
        points: [
            'Shows where staff need to go next inside ElderMark for the selected workflow.',
            'Supports note entry, form completion, and chart-ready follow-up expectations.',
            'Keeps system navigation tied directly to the SOP and the current resident situation.',
        ],
        type: 'screenshot',
    },
    {
        id: 'incident-center',
        title: 'Incident Center',
        subtitle: 'Incident capture, escalation tracking, and operational follow-through for BH teams.',
        points: [
            'Brings incident reporting into the same workflow as policy and documentation guidance.',
            'Highlights required notifications, escalation steps, and missing incident details.',
            'Helps staff move from event recognition to complete operational follow-up.',
        ],
        type: 'screenshot',
    },
]

function KnowledgeHubFallbackPreview() {
    return (
        <div className="rounded-[22px] border border-border bg-white p-3 shadow-[0_10px_30px_rgba(22,32,51,0.05)]">
            <div className="rounded-[18px] border border-border bg-light p-4">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink3 mb-1">Knowledge Hub</div>
                        <div className="font-sans text-[0.88rem] font-semibold text-ink">Clinical workflow sidecar</div>
                    </div>
                    <div className="rounded-full bg-[#EEF3FF] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-navy">Live</div>
                </div>
                <div className="grid grid-cols-[140px_minmax(0,1fr)] gap-3">
                    <div className="rounded-2xl border border-border bg-white px-3 py-3">
                        <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink3 mb-2">Assist</div>
                        <div className="space-y-1.5">
                            <div className="h-2 rounded-full bg-border" />
                            <div className="h-2 w-4/5 rounded-full bg-border" />
                            <div className="h-2 w-3/5 rounded-full bg-border" />
                        </div>
                    </div>
                    <div className="rounded-2xl border border-border bg-white px-3 py-3">
                        <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink3 mb-2">Result</div>
                        <div className="grid grid-cols-2 gap-2">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="rounded-xl bg-light border border-border px-2.5 py-2.5">
                                    <div className="h-2 w-2/3 rounded-full bg-border mb-1.5" />
                                    <div className="h-2 rounded-full bg-border mb-1" />
                                    <div className="h-2 w-4/5 rounded-full bg-border" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function KnowledgeHubPreview() {
    const [imgFailed, setImgFailed] = useState(false)

    if (imgFailed) {
        return <KnowledgeHubFallbackPreview />
    }

    return (
        <div className="rounded-[22px] border border-border bg-white p-3 shadow-[0_10px_30px_rgba(22,32,51,0.05)]">
            <div className="rounded-[18px] border border-border overflow-hidden bg-white">
                <div className="relative aspect-[2.2/1] bg-light">
                    <Image
                        src="/knowledge-hub-preview.png"
                        alt="Knowledge Hub dashboard preview"
                        fill
                        className="object-cover object-top-left"
                        sizes="(max-width: 1200px) 33vw, 420px"
                        onError={() => setImgFailed(true)}
                    />
                </div>
            </div>
        </div>
    )
}

function ElderMarkPreview() {
    return (
        <div className="rounded-[22px] border border-border bg-white p-3 shadow-[0_10px_30px_rgba(22,32,51,0.05)]">
            <div className="rounded-[18px] border border-border overflow-hidden bg-white">
                <div className="h-8 bg-[#E9EEF8] border-b border-border flex items-center gap-2 px-3">
                    <div className="w-2 h-2 rounded-full bg-[#FC8A7E]" />
                    <div className="w-2 h-2 rounded-full bg-[#F7C45C]" />
                    <div className="w-2 h-2 rounded-full bg-[#71C087]" />
                    <div className="ml-2 font-mono text-[8px] uppercase tracking-[0.08em] text-ink3">ElderMark</div>
                </div>
                <div className="grid grid-cols-[150px_minmax(0,1fr)] min-h-[220px]">
                    <div className="border-r border-border bg-light px-3 py-3">
                        <div className="space-y-2">
                            {[1, 2, 3, 4, 5].map((item) => (
                                <div key={item} className={`rounded-xl px-2.5 py-2 ${item === 2 ? 'bg-white border border-[#DCE6FF]' : 'bg-transparent border border-transparent'}`}>
                                    <div className="h-2 w-5/6 rounded-full bg-border" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="px-4 py-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className="h-3 w-40 rounded-full bg-border" />
                            <div className="h-6 w-20 rounded-full bg-[#EEF3FF]" />
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="rounded-2xl border border-border bg-light px-3 py-3">
                                    <div className="h-2 w-2/3 rounded-full bg-border mb-2" />
                                    <div className="h-2 rounded-full bg-border mb-1.5" />
                                    <div className="h-2 w-4/5 rounded-full bg-border" />
                                </div>
                            ))}
                        </div>
                        <div className="rounded-2xl border border-border bg-light px-3 py-3">
                            <div className="h-2 w-24 rounded-full bg-border mb-2" />
                            <div className="space-y-1.5">
                                <div className="h-2 rounded-full bg-border" />
                                <div className="h-2 rounded-full bg-border" />
                                <div className="h-2 w-2/3 rounded-full bg-border" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function IncidentCenterPreview() {
    return (
        <div className="rounded-[22px] border border-border bg-white p-3 shadow-[0_10px_30px_rgba(22,32,51,0.05)]">
            <div className="rounded-[18px] border border-border bg-white overflow-hidden">
                <div className="h-9 border-b border-border px-4 flex items-center justify-between bg-light">
                    <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink3">Incident Center</div>
                    <div className="rounded-full bg-[#FFF2E4] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-[#B76B29]">Open case</div>
                </div>
                <div className="px-4 py-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-3 mb-3">
                        <div className="rounded-2xl border border-border bg-light px-3 py-3">
                            <div className="h-2 w-24 rounded-full bg-border mb-2" />
                            <div className="space-y-1.5">
                                <div className="h-2 rounded-full bg-border" />
                                <div className="h-2 rounded-full bg-border" />
                                <div className="h-2 w-3/4 rounded-full bg-border" />
                            </div>
                        </div>
                        <div className="rounded-2xl border border-border bg-light px-3 py-3">
                            <div className="h-2 w-14 rounded-full bg-border mb-3" />
                            <div className="space-y-2">
                                <div className="h-6 rounded-xl bg-white border border-border" />
                                <div className="h-6 rounded-xl bg-white border border-border" />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="rounded-2xl border border-border bg-light px-3 py-3">
                                <div className="h-2 w-16 rounded-full bg-border mb-2" />
                                <div className="h-8 rounded-2xl bg-white border border-border" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

function AppPreview({ id }: { id: string }) {
    if (id === 'knowledge-hub') return <KnowledgeHubPreview />
    if (id === 'eldermark') return <ElderMarkPreview />
    return <IncidentCenterPreview />
}

export default function IntegratedAppsShowcase() {
    const [activeId, setActiveId] = useState<string | null>(null)

    const activeApp = useMemo(() => APPS.find((app) => app.id === activeId) ?? null, [activeId])

    return (
        <>
            <div className="mt-6 rounded-[28px] border border-border bg-white px-7 py-6 shadow-[0_10px_40px_rgba(22,32,51,0.04)]">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="font-sans text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">Integrated apps</div>
                        <div className="font-sans text-[0.84rem] text-ink3 mt-1">Open a quick visual overview for each connected workflow surface.</div>
                    </div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink3 rounded-full bg-light border border-border px-2.5 py-1">Clickable previews</div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {APPS.map((app) => (
                        <button
                            key={app.id}
                            onClick={() => setActiveId(app.id)}
                            className="text-left bg-transparent border-none cursor-pointer group"
                        >
                            <div className="mb-3 transition-transform duration-150 group-hover:-translate-y-0.5">
                                <AppPreview id={app.id} />
                            </div>
                            <div className="font-sans text-[0.96rem] font-semibold text-ink mb-1">{app.title}</div>
                            <div className="font-sans text-[0.83rem] text-ink3 leading-relaxed">{app.subtitle}</div>
                        </button>
                    ))}
                </div>
            </div>

            {activeApp && (
                <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#162033]/50 p-6">
                    <div className="absolute inset-0" onClick={() => setActiveId(null)} />
                    <div className="relative w-full max-w-[1180px] rounded-[30px] border border-border bg-white shadow-[0_24px_80px_rgba(22,32,51,0.22)] overflow-hidden">
                        <div className="flex items-center justify-between border-b border-border px-6 py-4">
                            <div>
                                <div className="font-sans text-[1.18rem] font-semibold tracking-[-0.03em] text-ink">{activeApp.title}</div>
                                <div className="font-sans text-[0.88rem] text-ink3 mt-1">{activeApp.subtitle}</div>
                            </div>
                            <button
                                onClick={() => setActiveId(null)}
                                className="w-10 h-10 rounded-2xl border border-border bg-light font-sans text-[18px] text-ink3 hover:text-ink hover:border-navy transition-colors cursor-pointer"
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid grid-cols-[minmax(0,1.35fr)_360px] min-h-[560px]">
                            <div className="bg-light px-6 py-6 border-r border-border">
                                {activeApp.type === 'video' ? (
                                    <div className="rounded-[24px] overflow-hidden border border-border bg-white shadow-[0_12px_40px_rgba(22,32,51,0.08)] aspect-video">
                                        <iframe
                                            src="https://www.loom.com/embed/d66c4bc989c04b7b8c6ef26aa6cb42bf"
                                            className="w-full h-full"
                                            allowFullScreen
                                            title="Knowledge Hub overview"
                                        />
                                    </div>
                                ) : (
                                    <div className="h-full flex items-center">
                                        <AppPreview id={activeApp.id} />
                                    </div>
                                )}
                            </div>

                            <div className="px-6 py-6 flex flex-col">
                                <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink3 mb-3">Overview</div>
                                <div className="font-sans text-[1.05rem] font-semibold text-ink tracking-[-0.02em] mb-4">
                                    What this app contributes to the workflow
                                </div>
                                <div className="space-y-3">
                                    {activeApp.points.map((point) => (
                                        <div key={point} className="flex gap-3 rounded-2xl border border-border bg-light px-4 py-3.5">
                                            <div className="w-5 h-5 rounded-full bg-[#EEF3FF] border border-[#DCE6FF] mt-0.5 flex-shrink-0" />
                                            <div className="font-sans text-[0.9rem] text-ink2 leading-relaxed">{point}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-auto pt-5">
                                    <button
                                        onClick={() => setActiveId(null)}
                                        className="px-4 py-2.5 rounded-xl bg-navy text-white font-sans text-[13px] font-semibold border-none cursor-pointer hover:opacity-95 transition-opacity"
                                    >
                                        Close overview
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
