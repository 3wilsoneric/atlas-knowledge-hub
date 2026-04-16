'use client'

import { useState } from 'react'
import { mockProcedures } from '@/lib/data'
import type { Procedure, WalkthroughLaunchContext } from '@/lib/types'
import HR from '@/components/ui/HR'
import Status from '@/components/ui/Status'
import ProcedureDetail from '@/components/procedures/ProcedureDetail'

const TYPES = ['All', 'Medication', 'Crisis', 'Safety', 'Administrative']
const DEPTS = ['All', 'Nursing', 'Behavioral Health', 'Security', 'Clinical']

interface ProceduresViewProps {
  onStartWalkthrough: (proc: Procedure, context?: WalkthroughLaunchContext) => void
}

export default function ProceduresView({ onStartWalkthrough }: ProceduresViewProps) {
  const [selected, setSelected] = useState<Procedure | null>(null)
  const [typeFilter, setTypeFilter] = useState('All')

  if (selected) {
    return <ProcedureDetail proc={selected} onBack={() => setSelected(null)} onStartWalkthrough={onStartWalkthrough} />
  }

  const filtered = typeFilter === 'All' ? mockProcedures : mockProcedures.filter((p) => p.type === typeFilter)

  return (
    <div className="flex overflow-hidden" style={{ height: 'calc(100vh - 54px)' }}>
      <div className="w-[172px] flex-shrink-0 overflow-y-auto border-r border-border bg-bg pt-6">
        <div className="mb-2.5 px-5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink3">Category</div>
        {TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setTypeFilter(type)}
            className={`block w-full cursor-pointer border-none border-l-[3px] bg-transparent px-5 py-1.5 text-left font-sans text-[13.5px] ${
              typeFilter === type ? 'border-l-red font-semibold text-ink' : 'border-l-transparent font-normal text-ink3'
            }`}
          >
            {type}
          </button>
        ))}
        <HR className="mx-5 my-4" />
        <div className="mb-2.5 px-5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink3">Department</div>
        {DEPTS.map((department) => (
          <button
            key={department}
            className="block w-full cursor-pointer border-none bg-transparent px-5 py-1.5 text-left font-sans text-[13.5px] text-ink3"
          >
            {department}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto bg-cream px-10 pt-8">
        <div className="mb-4 font-mono text-[9.5px] tracking-[0.06em] text-ink3">
          {filtered.length} procedure{filtered.length !== 1 ? 's' : ''}
        </div>
        <div className="grid gap-x-4 pb-2.5" style={{ gridTemplateColumns: '68px 1fr 140px 108px 72px' }}>
          {['Code', 'Title', 'Department', 'Updated', 'Status'].map((heading) => (
            <span key={heading} className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink3">
              {heading}
            </span>
          ))}
        </div>
        <HR />
        {filtered.map((procedure, i) => (
          <div key={procedure.id}>
            <button
              onClick={() => setSelected(procedure)}
              className="grid w-full cursor-pointer items-center gap-x-4 bg-transparent py-3 text-left transition-colors hover:bg-bg"
              style={{ gridTemplateColumns: '68px 1fr 140px 108px 72px' }}
            >
              <span className="font-mono text-[10px] text-ink3">{procedure.code}</span>
              <span className="font-serif text-[0.975rem] text-ink">{procedure.title}</span>
              <span className="font-sans text-[13px] text-ink3">{procedure.dept}</span>
              <span className="font-mono text-[10px] text-ink3">{procedure.updated_at}</span>
              <Status label={procedure.status} variant={procedure.status} />
            </button>
            {i < filtered.length - 1 && <HR />}
          </div>
        ))}
      </div>
    </div>
  )
}
