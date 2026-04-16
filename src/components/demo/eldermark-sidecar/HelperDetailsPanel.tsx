import { useState } from 'react'
import type { EldermarkSidecarWorkflow } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'
import type { EldermarkWorkflowResolution } from '@/components/demo/eldermark-sidecar/eldermarkWorkflowEngine'

interface HelperDetailsPanelProps {
  workflow: EldermarkSidecarWorkflow
  resolution: EldermarkWorkflowResolution
}

export default function HelperDetailsPanel({ workflow, resolution }: HelperDetailsPanelProps) {
  const [open, setOpen] = useState(false)
  const checklistItems = workflow.documentation.slice(0, 2)
  const warning = workflow.doNotMiss[0]

  return (
    <div className="rounded-[16px] border border-dashed border-[#CAD3E6] bg-[#FCFCFD] shadow-sm">
      <button onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#8A9BB0]">Helper details</div>
          <div className="mt-1 text-[0.84rem] font-semibold text-[#1A2535]">Why this guidance and what not to miss</div>
        </div>
        <div className="rounded-full border border-[#E1E8F5] bg-[#F8FAFF] px-2.5 py-1 text-[10px] font-medium text-[#5670B8]">
          {open ? 'Hide' : 'Show'}
        </div>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-[#EEF1F5] px-4 py-4">
          <div className="rounded-2xl border border-[#E3E8F3] bg-white px-3 py-3">
            <div className="text-[0.74rem] font-semibold text-[#31445B]">Expected next screen</div>
            <div className="mt-1 text-[0.74rem] leading-6 text-[#69798C]">
              {resolution.expectedScreenLabel ?? resolution.currentScreenLabel}
            </div>
          </div>
          <div className="space-y-2">
            {checklistItems.map((item) => (
              <div key={item.id} className="rounded-2xl border border-[#E3E8F3] bg-white px-3 py-3">
                <div className="text-[0.74rem] font-semibold text-[#31445B]">{item.label}</div>
                <div className="mt-1 text-[0.72rem] leading-6 text-[#69798C]">{item.detail}</div>
              </div>
            ))}
          </div>
          {warning ? (
            <div className="rounded-2xl border border-[#F1DDCF] bg-[#FFF9F4] px-3 py-3">
              <div className="text-[0.74rem] font-semibold text-[#8A4F1C]">{warning.label}</div>
              <div className="mt-1 text-[0.72rem] leading-6 text-[#7A5A40]">{warning.detail}</div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
