import CollapsibleSection from '@/components/demo/eldermark-sidecar/CollapsibleSection'
import type { EldermarkSidecarFieldGuideItem } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

interface FieldGuideCardProps {
  items: EldermarkSidecarFieldGuideItem[]
}

export default function FieldGuideCard({ items }: FieldGuideCardProps) {
  return (
    <CollapsibleSection eyebrow="Field guide" title="Field-level entry tips" tone="blue">
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-[#E3E8F3] bg-white px-3 py-3">
            <div className="text-[0.76rem] font-semibold text-[#31445B]">{item.field}</div>
            <div className="mt-1 text-[0.74rem] leading-6 text-[#69798C]">{item.guidance}</div>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  )
}
