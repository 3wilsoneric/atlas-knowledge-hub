'use client'

import { useMemo, useState } from 'react'
import EldermarkSidecar from '@/components/demo/eldermark-sidecar/EldermarkSidecar'
import type { EldermarkScreenId } from '@/components/demo/eldermark-sidecar/eldermarkScreenTypes'
import type { NavPage } from '@/lib/types'
import {
  eldermarkSidecarWorkflows,
  eldermarkWorkflowIdByCardId,
  eldermarkWorkflowIdByResidentId,
} from '@/components/demo/eldermark-sidecar/eldermarkSidecarData'
import { resolveEldermarkWorkflow } from '@/components/demo/eldermark-sidecar/eldermarkWorkflowEngine'
import {
  eldermarkNavItems,
  eldermarkResidents,
  eldermarkWorkflowColumns,
} from '@/components/demo/eldermarkReplicaData'

type ReplicaTab = 'residents' | 'workflow' | 'medications' | 'orders' | 'reports'

const TABS: { id: ReplicaTab; label: string }[] = [
  { id: 'residents', label: 'Residents' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'medications', label: 'Medications' },
  { id: 'orders', label: 'Orders' },
  { id: 'reports', label: 'Reports' },
]

function DotGrid() {
  return (
    <div className="grid grid-cols-3 gap-[2.5px]">
      {Array.from({ length: 9 }).map((_, idx) => (
        <div
          key={idx}
          className={`h-[6px] w-[6px] rounded-[1.5px] ${idx % 2 === 0 ? 'bg-[#E07840]' : 'bg-white/45'}`}
        />
      ))}
    </div>
  )
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function CareIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 2H4a1 1 0 0 0-1 1v5" />
      <path d="M15 2h5a1 1 0 0 1 1 1v5" />
      <path d="M9 22H4a1 1 0 0 1-1-1v-5" />
      <path d="M15 22h5a1 1 0 0 0 1-1v-5" />
      <rect x="7" y="7" width="10" height="10" rx="1" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.07 4.93A10 10 0 1 0 4.93 19.07 10 10 0 0 0 19.07 4.93z" />
    </svg>
  )
}

function PrintIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  )
}

function iconForNav(id: string) {
  switch (id) {
    case 'dashboard':
      return <GridIcon />
    case 'care':
      return <CareIcon />
    case 'schedule':
      return <ClockIcon />
    case 'residents':
      return <UsersIcon />
    default:
      return <GearIcon />
  }
}

function toneClasses(tone: string) {
  switch (tone) {
    case 'urgent':
      return 'border-l-[3px] border-l-[#C0392B]'
    case 'warn':
      return 'border-l-[3px] border-l-[#E07840]'
    case 'done':
      return 'border-l-[3px] border-l-[#2E9E6B] opacity-75'
    default:
      return 'border-l-[3px] border-l-[#3D5068]'
  }
}

function tagClasses(tag: string) {
  switch (tag) {
    case 'Rx':
      return 'bg-[#FEF3E2] text-[#B87020]'
    case 'Vitals':
      return 'bg-[#E8F0FE] text-[#2D5DBF]'
    case 'Lab':
      return 'bg-[#F3E8FF] text-[#6D28D9]'
    case 'Wound Care':
      return 'bg-[#FDE8E8] text-[#C0392B]'
    case 'Assessment':
      return 'bg-[#E4F5EC] text-[#1E7A4A]'
    case 'MD Order':
    case 'Discharge':
      return 'bg-[#FFF0F6] text-[#B5006E]'
    case 'Diet':
      return 'bg-[#F0FDF4] text-[#166534]'
    default:
      return 'bg-[#EFF6FF] text-[#1D4ED8]'
  }
}

function countToneClasses(tone: string) {
  switch (tone) {
    case 'red':
      return 'bg-[#FDE8E8] text-[#C0392B]'
    case 'yellow':
      return 'bg-[#FEF3E2] text-[#B87020]'
    case 'green':
      return 'bg-[#E4F5EC] text-[#1E7A4A]'
    default:
      return 'bg-[#EAEEF3] text-[#7A8DA0]'
  }
}

interface EldermarkReplicaProps {
  onBackHome?: (page: NavPage) => void
}

interface ScreenActionBarProps {
  currentScreen: EldermarkScreenId
  onGoToScreen: (screen: EldermarkScreenId) => void
}

function ScreenActionBar({ currentScreen, onGoToScreen }: ScreenActionBarProps) {
  const actions: { label: string; screen: EldermarkScreenId }[] = [
    { label: 'Resident chart', screen: 'resident_chart' },
    { label: 'MAR', screen: 'mar' },
    { label: 'Notification note', screen: 'notification_note' },
    { label: 'Orders', screen: 'orders' },
    { label: 'Finish review', screen: 'review_complete' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-[18px] border border-[#DDE4F0] bg-[#F7F9FC] px-4 py-3">
      <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#7A8DA0]">In-surface actions</div>
      {actions.map((action) => (
        <button
          key={action.screen}
          onClick={() => onGoToScreen(action.screen)}
          className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
            currentScreen === action.screen
              ? 'border-[#D7E2FF] bg-[#EEF3FF] text-[#3652A5]'
              : 'border-[#DDE1E7] bg-white text-[#5A6A7E] hover:border-[#CCD7EB] hover:text-[#1A2535]'
          }`}
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}

interface ResidentChartSurfaceProps {
  residentName: string
  room: string
  workflowTitle: string
  currentScreen: EldermarkScreenId
  onGoToScreen: (screen: EldermarkScreenId) => void
}

function ResidentChartSurface({
  residentName,
  room,
  workflowTitle,
  currentScreen,
  onGoToScreen,
}: ResidentChartSurfaceProps) {
  const isMAR = currentScreen === 'mar'
  const isNote = currentScreen === 'notification_note'
  const isOrders = currentScreen === 'orders'
  const isComplete = currentScreen === 'review_complete'

  return (
    <div className="px-6 py-6">
      <div className="mb-4 flex items-center justify-between gap-4 rounded-[20px] border border-[#DDE4F0] bg-white px-5 py-4 shadow-sm">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#7A8DA0]">Resident chart</div>
          <div className="mt-1 text-[1.02rem] font-semibold text-[#1A2535]">
            {residentName} · Room {room || '--'}
          </div>
          <div className="mt-1 text-[0.82rem] text-[#5A6A7E]">{workflowTitle}</div>
        </div>
        <ScreenActionBar currentScreen={currentScreen} onGoToScreen={onGoToScreen} />
      </div>

      {currentScreen === 'resident_chart' ? (
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[22px] border border-[#DDE1E7] bg-white shadow-sm">
            <div className="border-b border-[#EEF1F5] px-5 py-4">
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A8DA0]">Clinical summary</div>
              <div className="mt-2 text-[1.02rem] font-semibold text-[#1A2535]">Current visit context</div>
            </div>
            <div className="grid gap-4 px-5 py-5 md:grid-cols-2">
              {[
                ['Primary concern', 'Medication refusal with visible agitation during evening prompting.'],
                ['Observation', 'Resident pacing, verbally resistant, but redirectable with staff support.'],
                ['Latest reading', 'Glucose check documented before prompting; insulin not administered.'],
                ['Shift note', 'Charge nurse follow-up expected before end-of-shift handoff.'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] border border-[#E7ECF4] bg-[#FBFCFE] px-4 py-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">{label}</div>
                  <div className="mt-2 text-[0.84rem] leading-6 text-[#33465D]">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-[#DDE1E7] bg-white shadow-sm">
            <div className="border-b border-[#EEF1F5] px-5 py-4">
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A8DA0]">Suggested next surface</div>
              <div className="mt-2 text-[1rem] font-semibold text-[#1A2535]">Medication administration record</div>
            </div>
            <div className="space-y-3 px-5 py-5">
              <div className="rounded-[18px] border border-[#E7ECF4] bg-[#F8FAFE] px-4 py-4">
                <div className="text-[0.82rem] leading-6 text-[#4A607A]">
                  Open the MAR to record the refusal reason before leaving the chart.
                </div>
              </div>
              <details className="rounded-[18px] border border-[#E3E8F3] bg-[#FAFBFE] px-4 py-3">
                <summary className="cursor-pointer text-[0.78rem] font-semibold text-[#31445B]">Tips for the next step</summary>
                <div className="mt-2 text-[0.78rem] leading-6 text-[#5A6A7E]">
                  Open the MAR before documenting the supervisor note so the refusal reason and behavior details stay anchored to the medication entry.
                </div>
              </details>
              <button
                onClick={() => onGoToScreen('mar')}
                className="inline-flex items-center rounded-full border border-[#D7E2FF] bg-[#EEF3FF] px-4 py-2 text-[12px] font-semibold text-[#3652A5]"
              >
                Open MAR
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isMAR ? (
        <div className="rounded-[22px] border border-[#DDE1E7] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EEF1F5] px-5 py-4">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A8DA0]">MAR</div>
              <div className="mt-2 text-[1rem] font-semibold text-[#1A2535]">Evening medication administration record</div>
            </div>
            <div className="rounded-full bg-[#FEF3E2] px-3 py-1 text-[11px] font-semibold text-[#B87020]">Refusal workflow</div>
          </div>
          <div className="grid gap-4 px-5 py-5 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[18px] border border-[#E7ECF4] bg-[#FBFCFE]">
              <div className="grid grid-cols-[1.3fr_0.9fr_0.8fr_0.8fr] border-b border-[#EEF1F5] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">
                <span>Medication</span>
                <span>Status</span>
                <span>Time</span>
                <span>Action</span>
              </div>
              <div className="grid grid-cols-[1.3fr_0.9fr_0.8fr_0.8fr] items-center px-4 py-4 text-[0.84rem] text-[#33465D]">
                <div>
                  <div className="font-semibold text-[#1A2535]">Insulin glargine</div>
                  <div className="text-[0.76rem] text-[#7A8DA0]">Evening dose · 10 units</div>
                </div>
                <div className="rounded-full bg-[#FFF4F6] px-3 py-1 text-center text-[11px] font-semibold text-[#B43A4B]">
                  Refused
                </div>
                <div>8:43 PM</div>
                <button className="rounded-full border border-[#F2C4CB] px-3 py-1 text-[11px] font-semibold text-[#B43A4B]">
                  Edit
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="rounded-[18px] border border-[#E7ECF4] bg-[#FBFCFE] px-4 py-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">Required fields</div>
                <div className="mt-2 space-y-2 text-[0.8rem] text-[#4A607A]">
                  <div>Resident stated reason</div>
                  <div>Behavior during prompting</div>
                  <div>Re-approach or follow-up plan</div>
                </div>
              </div>
              <details className="rounded-[18px] border border-[#E3E8F3] bg-[#FAFBFE] px-4 py-3">
                <summary className="cursor-pointer text-[0.78rem] font-semibold text-[#31445B]">Tips for documenting refusal</summary>
                <div className="mt-2 text-[0.78rem] leading-6 text-[#7A5A40]">
                  Use the resident’s own words for refusal reason, then capture the visible agitation separately in the behavior note.
                </div>
              </details>
              <button
                onClick={() => onGoToScreen('notification_note')}
                className="inline-flex items-center rounded-full border border-[#D7E2FF] bg-[#EEF3FF] px-4 py-2 text-[12px] font-semibold text-[#3652A5]"
              >
                Open notification note
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isNote ? (
        <div className="rounded-[22px] border border-[#DDE1E7] bg-white shadow-sm">
          <div className="border-b border-[#EEF1F5] px-5 py-4">
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A8DA0]">Notification note</div>
            <div className="mt-2 text-[1rem] font-semibold text-[#1A2535]">Supervisor communication</div>
          </div>
          <div className="grid gap-4 px-5 py-5 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-3">
              {[
                ['Contacted', 'Evening supervisor'],
                ['Time', '8:49 PM'],
                ['Reason', 'Insulin refusal with agitation during prompting'],
                ['Direction received', 'Continue observation and re-approach in thirty minutes'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] border border-[#E7ECF4] bg-[#FBFCFE] px-4 py-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">{label}</div>
                  <div className="mt-2 text-[0.84rem] text-[#33465D]">{value}</div>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <div className="rounded-[18px] border border-[#E7ECF4] bg-[#FBFCFE] px-4 py-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">Review before save</div>
                <div className="mt-2 text-[0.84rem] leading-6 text-[#4A607A]">
                  Confirm the notification time, who responded, and the follow-up plan before closing this note.
                </div>
              </div>
              <details className="rounded-[18px] border border-[#E3E8F3] bg-[#FAFBFE] px-4 py-3">
                <summary className="cursor-pointer text-[0.78rem] font-semibold text-[#31445B]">Tips for the note</summary>
                <div className="mt-2 text-[0.78rem] leading-6 text-[#5A6A7E]">
                  Keep the note tight: who was contacted, why, what they said, and what follow-up was requested.
                </div>
              </details>
              <button
                onClick={() => onGoToScreen('review_complete')}
                className="inline-flex items-center rounded-full border border-[#CBE8D8] bg-[#EAF7F0] px-4 py-2 text-[12px] font-semibold text-[#2E7A55]"
              >
                Mark review complete
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isOrders ? (
        <div className="rounded-[22px] border border-[#DDE1E7] bg-white px-5 py-5 shadow-sm">
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A8DA0]">Orders follow-up</div>
          <div className="mt-2 text-[1rem] font-semibold text-[#1A2535]">Pending provider direction</div>
          <div className="mt-3 max-w-[720px] text-[0.84rem] leading-6 text-[#4A607A]">
            Use this view when the workflow requires callback instructions or order confirmation. The helper should route
            here only when provider follow-up is part of the active case.
          </div>
        </div>
      ) : null}

      {isComplete ? (
        <div className="rounded-[22px] border border-[#DDE1E7] bg-white px-5 py-5 shadow-sm">
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5C9270]">Review complete</div>
          <div className="mt-2 text-[1rem] font-semibold text-[#1A2535]">Workflow ready for handoff</div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {['MAR refusal saved', 'Supervisor note logged', 'Follow-up plan preserved'].map((item) => (
              <div key={item} className="rounded-[18px] border border-[#D9EFE3] bg-white px-4 py-4 text-[0.82rem] font-medium text-[#35684A]">
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default function EldermarkReplica({ onBackHome }: EldermarkReplicaProps) {
  const [activeNav, setActiveNav] = useState('care')
  const [activeTab, setActiveTab] = useState<ReplicaTab>('residents')
  const [currentScreen, setCurrentScreen] = useState<EldermarkScreenId>('resident_list')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidecarCollapsed, setSidecarCollapsed] = useState(true)
  const [selectedResidentId, setSelectedResidentId] = useState('ward')
  const [selectedWorkflowCardId, setSelectedWorkflowCardId] = useState('ward-metformin')

  const visibleResidents = useMemo(() => {
    if (!searchQuery.trim()) return eldermarkResidents
    const query = searchQuery.toLowerCase()
    return eldermarkResidents.filter((resident) =>
      [resident.name, resident.room, resident.dob, resident.admit, resident.discharge]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
  }, [searchQuery])

  const selectedResident = useMemo(
    () => eldermarkResidents.find((resident) => resident.id === selectedResidentId) ?? eldermarkResidents[2],
    [selectedResidentId]
  )

  const selectedWorkflowCard = useMemo(
    () =>
      eldermarkWorkflowColumns.flatMap((column) => column.cards).find((card) => card.id === selectedWorkflowCardId) ??
      eldermarkWorkflowColumns[0].cards[0],
    [selectedWorkflowCardId]
  )

  const selectedSidecarWorkflow = useMemo(() => {
    const workflowId =
      (activeTab === 'workflow'
        ? eldermarkWorkflowIdByCardId[selectedWorkflowCard.id]
        : eldermarkWorkflowIdByResidentId[selectedResident.id]) ?? 'medication-refusal'

    return eldermarkSidecarWorkflows.find((workflow) => workflow.id === workflowId) ?? eldermarkSidecarWorkflows[0]
  }, [activeTab, selectedResident.id, selectedWorkflowCard.id])

  const workflowResolution = useMemo(
    () => resolveEldermarkWorkflow(selectedSidecarWorkflow, currentScreen),
    [selectedSidecarWorkflow, currentScreen]
  )

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#F0F2F5] font-sans text-[#1A1A2E]">
      <div className="flex h-[42px] items-center gap-3 bg-[#5A678B] px-4 text-white shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-3">
          <DotGrid />
          <div className="text-[17px] font-semibold tracking-[-0.02em] text-white">Clinical</div>
        </div>
        <button className="ml-4 flex items-center gap-1.5 bg-transparent text-[12px] font-medium text-white/95">
          <span>Arbor Valley</span>
          <span className="text-white/70">
            <ChevronDownIcon />
          </span>
        </button>
        <div className="flex-1" />
        {onBackHome ? (
          <button
            onClick={() => onBackHome('home')}
            className="mr-2 inline-flex items-center gap-2 rounded-full border border-[#F2C4CB] bg-white px-4 py-2 text-[12px] font-semibold text-[#B43A4B] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-colors hover:border-white hover:bg-[#FFF4F6]"
          >
            <span className="font-mono text-[11px]">←</span>
            Exit demo
          </button>
        ) : null}
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#7187A7] text-[12px] font-semibold">
          PJ
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1">
        <aside className="flex w-[146px] shrink-0 flex-col overflow-y-auto bg-[#66769A] pt-2">
          {eldermarkNavItems.map((item) => {
            const active = item.id === activeNav
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`flex items-center gap-3 border-l-[3px] px-4 py-[10px] text-left text-[12px] transition-colors ${
                  active ? 'border-l-transparent bg-white/10 text-white' : 'border-l-transparent text-white/78 hover:bg-white/7 hover:text-white'
                }`}
              >
                <span className="shrink-0 opacity-85">{iconForNav(item.id)}</span>
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="ml-auto flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#E07840] text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            )
          })}
        </aside>

        <main className={`min-w-0 flex-1 overflow-y-auto bg-[#F4F5F8] transition-all duration-200 ${!sidecarCollapsed ? 'pr-12 saturate-[0.92]' : ''}`}>
          {!sidecarCollapsed ? (
            <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[560px] bg-[linear-gradient(270deg,rgba(15,23,42,0.14)_0%,rgba(15,23,42,0.08)_50%,rgba(15,23,42,0)_100%)]" />
          ) : null}
          <div className="border-b border-[#DDE1E7] bg-white px-6 pt-3">
            <div className="mb-3 flex items-center gap-3">
              <h1 className="text-[28px] font-medium text-[#1A2535]">Care</h1>
              <span className="text-[14px] font-normal text-[#8A9BB0]">2 Residents</span>
              <div className="ml-auto flex gap-2.5">
                <button className="flex items-center gap-1.5 rounded-[5px] border-[1.5px] border-[#C8CDD6] bg-white px-4 py-[7px] text-[12px] font-medium text-[#3D5068]">
                  <span>PRINT</span>
                  <PrintIcon />
                </button>
                <button className="flex items-center gap-1.5 rounded-[5px] border-[1.5px] border-[#3D5068] bg-[#3D5068] px-4 py-[7px] text-[12px] font-medium text-white">
                  <span>EDIT</span>
                  <ChevronDownIcon />
                </button>
              </div>
            </div>

            <div className="mb-2 flex gap-0">
              {TABS.map((tab) => {
                const active = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id)
                      setCurrentScreen(
                        tab.id === 'workflow'
                          ? 'workflow_board'
                          : tab.id === 'medications'
                            ? 'medications'
                            : tab.id === 'orders'
                              ? 'orders'
                              : tab.id === 'reports'
                                ? 'reports'
                                : 'resident_list'
                      )
                    }}
                    className={`border-b-[2.5px] px-5 py-2.5 text-[13.5px] font-medium transition-colors ${
                      active ? 'border-b-[#3D5068] text-[#3D5068] font-semibold' : 'border-b-transparent text-[#7A8DA0] hover:text-[#3D5068]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-[#EEF1F5] py-3 text-[11px] text-[#6F8096]">
              <span>Scheduled: 70</span>
              <span>Remaining: 0</span>
              <span>Completed: 1</span>
              <span>PRN: 0</span>
              <span>Unscheduled: 0</span>
              <span>Not Completed: 0</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 border-b border-[#DDE1E7] bg-white px-6 py-2.5">
            <div className="flex max-w-[320px] flex-1 items-center gap-2 rounded-[5px] border-[1.5px] border-[#C8CDD6] bg-white px-3 py-1.5 text-[#A0AAB8]">
              <SearchIcon />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search"
                className="w-full border-none bg-transparent text-[13px] text-[#1A2535] outline-none placeholder:text-[#A0AAB8]"
              />
            </div>

            <div className="flex items-center gap-1.5 rounded-[5px] border-[1.5px] border-[#C8CDD6] bg-white px-3 py-1.5 text-[13px] text-[#3D5068]">
              <div className="h-2 w-2 rounded-full bg-[#2E9E6B]" />
              <span>Active</span>
              <span className="text-[#7A8DA0]">
                <ChevronDownIcon />
              </span>
            </div>
            <div className="flex-1" />
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-[#DDE1E7] bg-[#FBFCFE] px-6 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#7A8DA0]">Detected screen</div>
            <div className="rounded-full border border-[#D7E2FF] bg-[#EEF3FF] px-3 py-1.5 text-[11px] font-medium text-[#3652A5]">
              {workflowResolution.currentScreenLabel}
            </div>
            <div className="ml-auto rounded-full border border-[#E6EAF2] bg-white px-3 py-1.5 text-[11px] font-medium text-[#6B7C92]">
              {workflowResolution.status === 'off_path'
                ? 'Helper sees mismatch'
                : workflowResolution.status === 'complete'
                  ? 'Helper sees completion'
                  : 'Helper sees expected path'}
            </div>
          </div>

          {activeTab === 'residents' && currentScreen !== 'resident_list' ? (
            <ResidentChartSurface
              residentName={selectedResident.name}
              room={selectedResident.room}
              workflowTitle={selectedSidecarWorkflow.workflowTitle}
              currentScreen={currentScreen}
              onGoToScreen={(screen) => {
                setCurrentScreen(screen)
                setSidecarCollapsed(false)
              }}
            />
          ) : activeTab === 'residents' ? (
            <div className="bg-white">
              {visibleResidents.length ? (
                <table className="w-full border-collapse">
                  <thead className="bg-white">
                    <tr>
                      {['Name', 'Room', 'DOB', 'Admit', 'Discharge'].map((head) => (
                        <th
                          key={head}
                          className="border-b-2 border-[#EAEEF3] px-4 py-2.5 text-left text-[12px] font-semibold text-[#8A9BB0]"
                        >
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleResidents.map((resident) => (
                      <tr
                        key={resident.id}
                        onClick={() => {
                          setSelectedResidentId(resident.id)
                          setCurrentScreen('resident_chart')
                          setSidecarCollapsed(false)
                        }}
                        className={`cursor-pointer transition-colors hover:bg-[#F7F9FB] ${
                          resident.id === selectedResident.id ? 'bg-[#F7F9FB]' : ''
                        }`}
                      >
                        <td className="border-b border-[#EAEEF3] px-4 py-[13px] text-[13.5px] font-medium text-[#1A2535]">
                          {resident.name}
                        </td>
                        <td className="border-b border-[#EAEEF3] px-4 py-[13px] text-[13.5px] font-medium text-[#4A607A]">
                          {resident.room}
                        </td>
                        <td className="border-b border-[#EAEEF3] px-4 py-[13px] text-[13px] text-[#7A8DA0]">
                          {resident.dob}
                        </td>
                        <td className="border-b border-[#EAEEF3] px-4 py-[13px] text-[13px] text-[#7A8DA0]">
                          {resident.admit}
                        </td>
                        <td className="border-b border-[#EAEEF3] px-4 py-[13px] text-[13px] font-bold tracking-[0.14em] text-[#C0C8D4]">
                          {resident.discharge}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="px-8 py-12">
                  <div className="rounded-[24px] border border-dashed border-[#D4DCEB] bg-[#F8FAFD] px-6 py-8 text-center">
                    <div className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#7A8DA0]">No residents found</div>
                    <div className="mb-2 text-[1rem] font-semibold text-[#1A2535]">Try a different search</div>
                    <div className="mx-auto max-w-[420px] text-[0.84rem] leading-6 text-[#5A6A7E]">
                      The sidecar keeps the last selected workflow ready, but this list is currently filtered too narrowly.
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === 'workflow' && currentScreen !== 'workflow_board' ? (
            <ResidentChartSurface
              residentName={selectedSidecarWorkflow.residentName}
              room={selectedResident.room}
              workflowTitle={selectedSidecarWorkflow.workflowTitle}
              currentScreen={currentScreen}
              onGoToScreen={(screen) => {
                setCurrentScreen(screen)
                setSidecarCollapsed(false)
              }}
            />
          ) : activeTab === 'workflow' ? (
            <div>
              <div className="mx-6 mb-3 mt-[22px] text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">
                Clinical Workflow - Arbor Valley
              </div>
              <div className="grid grid-cols-4 border-t-2 border-[#EAEEF3] bg-white">
                {eldermarkWorkflowColumns.map((column) => (
                  <div key={column.id} className="border-r border-[#EAEEF3] last:border-r-0">
                    <div className="flex items-center justify-between border-b border-[#EAEEF3] bg-[#F7F9FB] px-[14px] py-2.5">
                      <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#7A8DA0]">
                        {column.title}
                      </span>
                      <span
                        className={`rounded-[10px] px-2 py-0.5 text-[11px] font-bold ${countToneClasses(column.countTone)}`}
                      >
                        {column.count}
                      </span>
                    </div>
                    <div className="flex min-h-[220px] flex-col gap-[7px] p-2.5">
                      {column.cards.map((card) => (
                        <div
                          key={card.id}
                          onClick={() => {
                            setSelectedWorkflowCardId(card.id)
                            setCurrentScreen('resident_chart')
                            setSidecarCollapsed(false)
                          }}
                          className={`cursor-pointer rounded-[7px] border border-[#DDE1E7] bg-white px-3 py-2.5 shadow-sm transition-shadow hover:shadow-md ${
                            card.id === selectedWorkflowCard.id ? 'ring-2 ring-[#D7E2FF]' : ''
                          } ${toneClasses(card.tone)}`}
                        >
                          <div className="mb-[5px] flex items-start justify-between gap-1.5">
                            <span className="text-[13px] font-semibold text-[#1A2535]">{card.resident}</span>
                            <span className="whitespace-nowrap text-[11px] text-[#A0AAB8]">{card.time}</span>
                          </div>
                          <div className="mb-1.5 text-[12px] leading-[1.4] text-[#4A607A]">{card.task}</div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`rounded-[4px] px-[7px] py-[2px] text-[11px] font-semibold ${tagClasses(card.tag)}`}>
                              {card.tag}
                            </span>
                            {card.secondaryTag ? (
                              <span
                                className={`rounded-[4px] px-[7px] py-[2px] text-[11px] font-semibold ${tagClasses(card.secondaryTag)}`}
                              >
                                {card.secondaryTag}
                              </span>
                            ) : null}
                            {card.assignee ? (
                              <span className="ml-auto flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#4A607A] text-[10px] font-bold text-white">
                                {card.assignee}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="px-6 py-10">
              <div className="rounded-2xl border border-[#DDE1E7] bg-white px-6 py-10 text-center">
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#8A9BB0]">
                  Demo Surface
                </div>
                <div className="text-[18px] font-semibold text-[#1A2535]">{TABS.find((tab) => tab.id === activeTab)?.label}</div>
                <div className="mx-auto mt-2 max-w-[520px] text-[14px] leading-6 text-[#5A6A7E]">
                  This view is intentionally held as a placeholder while we focus the first build on residents and workflow,
                  then layer the sidecar helper on top of the charting flow.
                </div>
              </div>
            </div>
          )}
        </main>

        <EldermarkSidecar
          key={`${selectedSidecarWorkflow.id}:${currentScreen}`}
          collapsed={sidecarCollapsed}
          onToggle={() => setSidecarCollapsed((current) => !current)}
          workflow={selectedSidecarWorkflow}
          workflowOptions={eldermarkSidecarWorkflows}
          resolution={workflowResolution}
          onGoToScreen={setCurrentScreen}
          onSelectWorkflow={(workflowId) => {
            const nextWorkflow = eldermarkSidecarWorkflows.find((item) => item.id === workflowId)
            if (!nextWorkflow) return
            const nextCardId = Object.entries(eldermarkWorkflowIdByCardId).find(([, id]) => id === workflowId)?.[0]
            setSelectedResidentId(nextWorkflow.residentId)
            if (nextCardId) setSelectedWorkflowCardId(nextCardId)
            if (!nextWorkflow.allowedScreens.includes(currentScreen)) {
              setCurrentScreen(nextWorkflow.clickpath[0]?.targetScreen ?? 'resident_chart')
            }
            setSidecarCollapsed(false)
          }}
        />
      </div>
    </div>
  )
}
