import CollapsibleSection from '@/components/demo/eldermark-sidecar/CollapsibleSection'
import type { EldermarkSidecarDocumentationItem } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

interface DocumentationChecklistProps {
  items: EldermarkSidecarDocumentationItem[]
}

export default function DocumentationChecklist({ items }: DocumentationChecklistProps) {
  return (
    <CollapsibleSection eyebrow="Documentation" title="Required documentation" defaultOpen tone="default">
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-[#E3E8F3] bg-[#FAFBFE] px-3 py-3">
            <div className="text-[0.78rem] font-semibold text-[#31445B]">{item.label}</div>
            <div className="mt-1 text-[0.74rem] leading-6 text-[#69798C]">{item.detail}</div>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  )
}
