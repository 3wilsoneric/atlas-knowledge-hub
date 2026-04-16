interface ResidentContextPillProps {
  label: string
  tone?: 'default' | 'accent' | 'warm'
}

export default function ResidentContextPill({ label, tone = 'default' }: ResidentContextPillProps) {
  const toneClasses =
    tone === 'accent'
      ? 'border-[#D7E2FF] bg-[#EEF3FF] text-[#3652A5]'
      : tone === 'warm'
        ? 'border-[#F4DAC9] bg-[#FFF2E8] text-[#A86425]'
        : 'border-[#D9E2F1] bg-white text-[#4A607A]'

  return (
    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${toneClasses}`}>
      {label}
    </span>
  )
}
