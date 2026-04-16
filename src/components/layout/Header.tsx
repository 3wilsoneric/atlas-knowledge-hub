// → src/components/layout/Header.tsx
'use client'

import { useState } from 'react'

interface HeaderProps {
    title: string
    sub?: string
}

function AnimalAvatar({ size = 40 }: { size?: number }) {
    return (
        <div
            className="overflow-hidden rounded-[18px] border border-[#D9DEEA] shadow-sm"
            style={{
                width: size,
                height: size,
                background: 'linear-gradient(180deg, #EEF3FF 0%, #FFEFE1 100%)',
            }}
        >
            <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <circle cx="20" cy="23" r="11" fill="#F7B267" />
                <path d="M11.5 17.5L15.5 9.5L19 17" fill="#F7B267" />
                <path d="M28.5 17.5L24.5 9.5L21 17" fill="#F7B267" />
                <path d="M13 17L15.7 12L18 16.2" fill="#F5D8C2" />
                <path d="M27 17L24.3 12L22 16.2" fill="#F5D8C2" />
                <circle cx="16.2" cy="22.4" r="1.2" fill="#162033" />
                <circle cx="23.8" cy="22.4" r="1.2" fill="#162033" />
                <path d="M20 23.2L18.3 25.2H21.7L20 23.2Z" fill="#C96A6A" />
                <path d="M17 27.2C18.3 28.4 21.7 28.4 23 27.2" stroke="#162033" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M9 34C10.7 30.5 14.6 28 20 28C25.4 28 29.3 30.5 31 34" fill="#F3A55C" />
            </svg>
        </div>
    )
}

export default function Header({ title, sub }: HeaderProps) {
    const [q, setQ] = useState('')

    return (
        <header className="h-[72px] bg-white/90 border-b border-border flex items-center px-8 gap-5 sticky top-0 z-40 backdrop-blur-sm">
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-xl border border-border bg-light px-3.5 py-2 font-sans text-[13px] text-ink font-semibold tracking-[-0.01em] shadow-sm">
                        {title}
                    </span>
                    {sub && <span className="font-mono text-[9px] text-ink3 tracking-[0.1em] uppercase">{sub}</span>}
                </div>
            </div>
            <div className="hidden xl:flex items-center gap-3 rounded-2xl border border-border bg-light px-3.5 py-2.5 w-[280px]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-ink3">
                    <path d="M9.92 9.92L12.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="6.2" cy="6.2" r="4.45" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <input
                    value={q}
                    onChange={e => setQ(e.target.value)}
                    placeholder="Search guidance, policies, docs"
                    className="w-full bg-transparent border-none font-sans text-[13px] text-ink outline-none"
                />
            </div>
            <button className="px-4 py-2.5 bg-navy text-white rounded-xl font-sans text-[13px] font-semibold tracking-[-0.01em] border-none cursor-pointer hover:opacity-95 transition-opacity">
                Open workspace
            </button>
            <AnimalAvatar />
        </header>
    )
}
