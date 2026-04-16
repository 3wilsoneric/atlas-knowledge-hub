import { useState } from 'react'
import type { ReactNode } from 'react'

interface CollapsibleSectionProps {
  eyebrow: string
  title: string
  defaultOpen?: boolean
  tone?: 'default' | 'blue' | 'amber'
  children: ReactNode
}

export default function CollapsibleSection({
  eyebrow,
  title,
  defaultOpen = false,
  tone = 'default',
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  const toneClasses =
    tone === 'blue'
      ? 'border-[#D7E2FF] bg-[#F8FAFF]'
      : tone === 'amber'
        ? 'border-[#F4DAC9] bg-[#FFF7F1]'
        : 'border-[#D9E2F1] bg-white'

  const eyebrowClasses =
    tone === 'blue' ? 'text-[#5670B8]' : tone === 'amber' ? 'text-[#A86425]' : 'text-[#8A9BB0]'

  return (
    <div className={`rounded-[22px] border px-4 py-4 shadow-sm ${toneClasses}`}>
      <button onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between gap-3 text-left">
        <div>
          <div className={`mb-1 font-mono text-[8px] uppercase tracking-[0.1em] ${eyebrowClasses}`}>{eyebrow}</div>
          <div className="text-[0.86rem] font-semibold text-[#1A2535]">{title}</div>
        </div>
        <div className="rounded-full border border-[#E3E8F3] bg-white px-2.5 py-1 text-[10px] font-medium text-[#5A6A7E]">
          {open ? 'Hide' : 'Show'}
        </div>
      </button>
      {open ? <div className="mt-3">{children}</div> : null}
    </div>
  )
}
