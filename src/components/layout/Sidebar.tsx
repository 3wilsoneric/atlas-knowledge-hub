// → src/components/layout/Sidebar.tsx
'use client'

import { useState } from 'react'
import { SIDEBAR_W, SIDEBAR_COL } from '@/lib/tokens'
import type { NavPage } from '@/lib/types'

const TOP_ITEMS = [
    { id: 'dashboard' as NavPage, label: 'Dashboard' },
    { id: 'assist' as NavPage, label: 'Guide' },
]

const NAV_SECTIONS = [
    {
        id: 'knowledge', label: 'Knowledge',
        items: [
            { id: 'procedures' as NavPage, label: 'Procedures' },
            { id: 'walkthrough' as NavPage, label: 'SOP Walkthrough' },
            { id: 'policies' as NavPage, label: 'Policies' },
            { id: 'forms' as NavPage, label: 'Forms' },
            { id: 'training' as NavPage, label: 'Training' },
        ],
    },
    {
        id: 'system', label: 'System',
        items: [
            { id: 'documents' as NavPage, label: 'Documents' },
            { id: 'settings' as NavPage, label: 'Settings' },
        ],
    },
]

interface SidebarProps {
    active: NavPage
    onNav: (page: NavPage) => void
    collapsed: boolean
    onToggle: () => void
}

function AnimalAvatar({ compact = false }: { compact?: boolean }) {
    const size = compact ? 40 : 44

    return (
        <div
            className={`overflow-hidden border border-[#D9DEEA] shadow-sm ${compact ? 'rounded-2xl' : 'rounded-[18px]'}`}
            style={{
                width: size,
                height: size,
                background: 'linear-gradient(180deg, #EEF3FF 0%, #FFEFE1 100%)',
            }}
        >
            <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
                <circle cx="22" cy="25" r="12" fill="#F7B267" />
                <path d="M13 19L17.3 10.2L21 18.6" fill="#F7B267" />
                <path d="M31 19L26.7 10.2L23 18.6" fill="#F7B267" />
                <path d="M14.8 18.4L17.6 13L20 17.3" fill="#F5D8C2" />
                <path d="M29.2 18.4L26.4 13L24 17.3" fill="#F5D8C2" />
                <circle cx="17.8" cy="24.2" r="1.25" fill="#162033" />
                <circle cx="26.2" cy="24.2" r="1.25" fill="#162033" />
                <path d="M22 25L20.1 27.2H23.9L22 25Z" fill="#C96A6A" />
                <path d="M18.8 29C20.3 30.2 23.7 30.2 25.2 29" stroke="#162033" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M10 37C11.8 33.2 16.3 30.4 22 30.4C27.7 30.4 32.2 33.2 34 37" fill="#F3A55C" />
            </svg>
        </div>
    )
}

function BrandLockup() {
    return (
        <div className="leading-none">
            <div className="font-serif text-[25px] text-ink font-semibold tracking-[-0.06em]">Commonplace</div>
            <div className="font-mono text-[8.5px] text-ink3 tracking-[0.18em] uppercase mt-1.5">Guidance, workflow, and knowledge</div>
        </div>
    )
}

export default function Sidebar({ active, onNav, collapsed, onToggle }: SidebarProps) {
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({ knowledge: true, system: true })
    const toggleSection = (id: string) => setOpenSections(s => ({ ...s, [id]: !s[id] }))

    const iconFor = (id: NavPage) => {
        const common = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none' }
        switch (id) {
            case 'dashboard':
                return <svg {...common}><path d="M2.5 2.5H7V7H2.5zM9 2.5h4.5V7H9zM2.5 9H7v4.5H2.5zM9 9h4.5v4.5H9z" stroke="currentColor" strokeWidth="1.3" /></svg>
            case 'assist':
                return <svg {...common}><path d="M3.2 8A4.8 4.8 0 0 1 8 3.2h1.6A3.2 3.2 0 1 1 9.6 9.6H8A4.8 4.8 0 0 1 3.2 8Z" stroke="currentColor" strokeWidth="1.3" /><path d="M6.2 12.8h3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'demo':
                return <svg {...common}><path d="M4 3.2h8v9.6H4z" stroke="currentColor" strokeWidth="1.3" /><path d="M6 6.2h4M6 8.7h4M6 11.2h2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'procedures':
                return <svg {...common}><path d="M4 3h8M4 6.5h8M4 10h8M4 13h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'walkthrough':
                return <svg {...common}><path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            case 'policies':
                return <svg {...common}><path d="M4 2.8h6l2 2v8.4H4z" stroke="currentColor" strokeWidth="1.3" /><path d="M10 2.8v2h2" stroke="currentColor" strokeWidth="1.3" /></svg>
            case 'forms':
                return <svg {...common}><path d="M4 3h8v10H4z" stroke="currentColor" strokeWidth="1.3" /><path d="M6 6.2h4M6 8.6h4M6 11h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'training':
                return <svg {...common}><path d="M3 4.5 8 2l5 2.5v7L8 14l-5-2.5z" stroke="currentColor" strokeWidth="1.3" /><path d="M8 6.2v3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'documents':
                return <svg {...common}><path d="M4 2.8h6l2 2v8.4H4z" stroke="currentColor" strokeWidth="1.3" /><path d="M6 8h4M6 10.5h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            case 'settings':
                return <svg {...common}><path d="M8 3.2v2M8 10.8v2M12.8 8h-2M5.2 8h-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3" /></svg>
            default:
                return <div className="w-4 h-4 rounded-full border border-current" />
        }
    }

    const NavItem = ({ item, prominent = false }: { item: { id: NavPage; label: string }; prominent?: boolean }) => {
        const on = active === item.id
        return (
            <button
                onClick={() => onNav(item.id)}
                title={collapsed ? item.label : undefined}
                className={`
          flex items-center w-full text-left rounded-2xl transition-all duration-150 border cursor-pointer
          ${collapsed ? 'justify-center py-3 px-0 mx-2' : 'px-3.5 py-3 mx-0 gap-3'}
          ${on ? 'bg-[#EEF3FF] text-navy border-[#DCE6FF] shadow-sm' : 'bg-transparent text-ink2 border-transparent hover:bg-light hover:text-ink hover:border-border'}
        `}
            >
                {collapsed ? (
                    <span className={`${on ? 'text-navy' : 'text-ink3'}`}>{iconFor(item.id)}</span>
                ) : (
                    <>
                        <span className={`flex items-center justify-center w-8 h-8 rounded-xl ${on ? 'bg-white text-navy' : 'bg-light text-ink3'}`}>
                            {iconFor(item.id)}
                        </span>
                        <span className={`font-sans leading-none ${prominent ? 'text-[13.5px] font-semibold' : 'text-[13px]'} ${on ? 'text-navy' : ''}`}>
                            {item.label}
                        </span>
                    </>
                )}
            </button>
        )
    }

    return (
        <aside
            className="fixed left-0 top-0 bottom-0 z-50 flex flex-col overflow-hidden transition-[width] duration-200"
            style={{ width: collapsed ? SIDEBAR_COL : SIDEBAR_W, background: '#FFFFFF', borderRight: '1px solid #E6EBF3' }}
        >
            {/* Logo */}
            <div className={`h-[72px] flex items-center flex-shrink-0 ${collapsed ? 'justify-center' : 'px-5 justify-between'}`}>
                {!collapsed && (
                    <BrandLockup />
                )}
                {collapsed && (
                    <button
                        onClick={onToggle}
                        aria-label="Expand sidebar"
                        className="w-10 h-10 rounded-2xl bg-light border border-border text-ink3 hover:text-ink hover:border-navy transition-colors cursor-pointer flex items-center justify-center"
                    >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                )}
                {!collapsed && (
                    <button
                        onClick={onToggle}
                        className="text-ink3 hover:text-ink transition-colors bg-light border border-border cursor-pointer p-2 rounded-xl"
                    >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M8 1.5L3 6L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                )}
                {collapsed && (
                    <></>
                )}
            </div>

            {/* Nav */}
            <nav className={`flex-1 overflow-y-auto overflow-x-hidden pt-3 pb-3 ${collapsed ? '' : 'px-3'}`}>

                <div className={`mb-3 flex flex-col gap-0.5 ${collapsed ? '' : ''}`}>
                    {TOP_ITEMS.map(item => <NavItem key={item.id} item={item} prominent />)}
                </div>

                <div className="h-px mb-4 bg-border" style={{ margin: collapsed ? '0 10px 16px' : '0 8px 16px' }} />

                {NAV_SECTIONS.map(section => {
                    const open = openSections[section.id]
                    return (
                        <div key={section.id} className="mb-4">
                            {!collapsed && (
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="flex items-center justify-between w-full px-3 pb-1.5 bg-transparent border-none cursor-pointer"
                                >
                                    <span className="font-sans text-[10px] font-medium tracking-[0.08em] uppercase text-ink3">
                                        {section.label}
                                    </span>
                                    <span className="text-ink3 text-[9px]">{open ? '▴' : '▾'}</span>
                                </button>
                            )}
                            {collapsed && <div className="h-px mx-3 mb-2 bg-border" />}
                            <div className="flex flex-col gap-0.5">
                                {(open || collapsed) && section.items.map(item => <NavItem key={item.id} item={item} />)}
                            </div>
                        </div>
                    )
                })}
            </nav>

            {/* User footer */}
            <div className="flex-shrink-0 p-3 border-t border-border">
                {collapsed ? (
                    <div
                        className="flex items-center justify-center cursor-pointer mx-auto transition-opacity hover:opacity-80"
                    >
                        <AnimalAvatar compact />
                    </div>
                ) : (
                    <div
                        className="flex items-center gap-3 px-2.5 py-2.5 rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-border"
                        style={{ background: 'transparent' }}
                        onMouseEnter={e => (e.currentTarget.style.background = '#F6F8FC')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                        <AnimalAvatar />
                        <div className="flex-1 min-w-0">
                            <div className="font-sans text-[13px] font-medium leading-tight truncate text-ink">
                                Sarah Chen
                            </div>
                            <div className="font-sans text-[11px] leading-tight mt-0.5 truncate text-ink3">
                                Charge Nurse · Unit B
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    )
}
