interface OffPathRecoveryCardProps {
  title: string
  detail: string
  currentScreenLabel: string
  expectedScreenLabel: string | null
}

export default function OffPathRecoveryCard({
  title,
  detail,
  currentScreenLabel,
  expectedScreenLabel,
}: OffPathRecoveryCardProps) {
  return (
    <div className="rounded-[22px] border border-[#F2C4CB] bg-[#FFF6F7] px-4 py-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B43A4B]">Recovery needed</div>
        <div className="rounded-full border border-white/80 bg-white px-2.5 py-1 text-[10px] font-medium text-[#B43A4B]">
          Off path
        </div>
      </div>
      <div className="mb-2 text-[0.92rem] font-semibold tracking-[-0.03em] text-[#7A2431]">{title}</div>
      <div className="text-[0.78rem] leading-6 text-[#8D4B57]">{detail}</div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#F4D5DA] bg-white px-3 py-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B17A83]">Current screen</div>
          <div className="mt-1 text-[0.8rem] font-semibold text-[#7A2431]">{currentScreenLabel}</div>
        </div>
        <div className="rounded-2xl border border-[#F4D5DA] bg-white px-3 py-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B17A83]">Expected screen</div>
          <div className="mt-1 text-[0.8rem] font-semibold text-[#7A2431]">{expectedScreenLabel ?? 'Return to chart'}</div>
        </div>
      </div>
    </div>
  )
}
