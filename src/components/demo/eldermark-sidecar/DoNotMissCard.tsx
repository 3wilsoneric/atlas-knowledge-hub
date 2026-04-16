import CollapsibleSection from '@/components/demo/eldermark-sidecar/CollapsibleSection'
import type { EldermarkSidecarWarningItem } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

interface DoNotMissCardProps {
  items: EldermarkSidecarWarningItem[]
}

export default function DoNotMissCard({ items }: DoNotMissCardProps) {
  return (
    <CollapsibleSection eyebrow="Do not miss" title="Risk and follow-up reminders" tone="amber">
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-[#F1DDCF] bg-white/75 px-3 py-3">
            <div className="text-[0.78rem] font-semibold text-[#8A4F1C]">{item.label}</div>
            <div className="mt-1 text-[0.74rem] leading-6 text-[#7A5A40]">{item.detail}</div>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  )
}
