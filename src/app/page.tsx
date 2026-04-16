// → src/app/page.tsx
'use client'

import { useState } from 'react'
import { SIDEBAR_W, SIDEBAR_COL } from '@/lib/tokens'
import type { NavPage, Procedure, WalkthroughLaunchContext } from '@/lib/types'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import HomeView from '@/components/views/HomeView'
import IncidentCenterView from '@/components/views/IncidentCenterView'
import EldermarkReplica from '@/components/demo/EldermarkReplica'
import DashboardView from '@/components/views/DashboardView'
import DemoView from '@/components/views/DemoView'
import ClinicalAssist from '@/components/assist/ClinicalAssist'
import ProceduresView from '@/components/views/ProceduresView'
import WalkthroughView from '@/components/views/WalkthroughView'
import TrainingPage from './training/page'
import DocumentsPage from './documents/page'
import PoliciesPage from './policies/page'

const PAGE_META: Record<NavPage, { title: string; sub?: string }> = {
  home: { title: 'Suite Home' },
  dashboard: { title: 'Dashboard' },
  demo: { title: 'Demo' },
  assist: { title: 'Clinical Assist' },
  procedures: { title: 'Procedures' },
  walkthrough: { title: 'SOP Walkthrough' },
  policies: { title: 'Policies' },
  forms: { title: 'Forms' },
  training: { title: 'Training' },
  documents: { title: 'Document Upload' },
  incident_center: { title: 'Incident Center' },
  eldermark_agent: { title: 'ElderMark Helper' },
  settings: { title: 'Settings' },
}

const Placeholder = ({ title, note }: { title: string; note: string }) => (
  <div className="px-12 py-20 bg-cream min-h-full">
    <div className="font-mono text-[9.5px] text-ink3 tracking-[0.12em] uppercase mb-3">Not yet built</div>
    <h1 className="font-serif text-[2.25rem] text-ink font-bold mb-3.5">{title}</h1>
    <p className="font-serif text-[1.05rem] text-ink3 leading-[1.7] max-w-[420px]">{note}</p>
  </div>
)

export default function App() {
  const [page, setPage] = useState<NavPage>('home')
  const [walkthroughProcId, setWalkthroughProcId] = useState<number | null>(null)
  const [walkthroughContext, setWalkthroughContext] = useState<WalkthroughLaunchContext | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const meta = PAGE_META[page]
  const marginLeft = sidebarCollapsed ? SIDEBAR_COL : SIDEBAR_W

  const startWalkthrough = (proc: Procedure, context: WalkthroughLaunchContext = { source: 'procedures' }) => {
    setWalkthroughProcId(proc.id)
    setWalkthroughContext(context)
    setPage('walkthrough')
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomeView onNav={setPage} />
      case 'dashboard': return <DashboardView onNav={setPage} />
      case 'demo': return <DemoView onExit={setPage} />
      case 'assist': return <ClinicalAssist onStartWalkthrough={startWalkthrough} />
      case 'procedures': return <ProceduresView onStartWalkthrough={startWalkthrough} />
      case 'walkthrough': return <WalkthroughView startProcId={walkthroughProcId} startContext={walkthroughContext} />
      case 'training': return <TrainingPage />
      case 'documents': return <DocumentsPage />
      case 'policies': return <PoliciesPage />
      case 'incident_center': return <IncidentCenterView onBackHome={setPage} />
      case 'eldermark_agent': return <EldermarkReplica onBackHome={setPage} />
      case 'forms': return <Placeholder title="Forms Library" note="Access and submit required clinical and administrative forms." />
      case 'settings': return <Placeholder title="Settings" note="Manage preferences, user roles, and system configuration." />
      default: return null
    }
  }

  return (
    page === 'demo' || page === 'home' || page === 'incident_center' || page === 'eldermark_agent' ? (
      <div className="min-h-screen">
        {renderPage()}
      </div>
    ) : (
    <div className="flex min-h-screen">
      <Sidebar
        active={page}
        onNav={setPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
      />
      <div
        className="flex flex-col flex-1 min-h-screen transition-[margin-left] duration-200"
        style={{ marginLeft }}
      >
        <Header title={meta.title} sub={meta.sub} />
        <main className="flex-1 overflow-hidden">{renderPage()}</main>
      </div>
    </div>
    )
  )
}
