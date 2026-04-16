import type { EldermarkSidecarSource } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

interface SourceBasisPanelProps {
  sources: EldermarkSidecarSource[]
}

export default function SourceBasisPanel({ sources }: SourceBasisPanelProps) {
  return (
    <div className="rounded-[22px] border border-[#D9E2F1] bg-white px-4 py-4 shadow-sm">
      <div className="mb-3 font-mono text-[8px] uppercase tracking-[0.1em] text-[#8A9BB0]">Source basis</div>
      <div className="space-y-2">
        {sources.map((source) => (
          <div key={source.id} className="flex items-start justify-between gap-3 rounded-2xl border border-[#E3E8F3] bg-[#FAFBFE] px-3 py-3">
            <div>
              <div className="text-[0.76rem] font-semibold text-[#31445B]">
                {source.code} {source.title}
              </div>
              <div className="mt-1 text-[0.72rem] uppercase tracking-[0.08em] text-[#7E8CA0]">{source.type}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
