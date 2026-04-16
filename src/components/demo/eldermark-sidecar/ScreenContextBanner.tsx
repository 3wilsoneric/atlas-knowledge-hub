interface ScreenContextBannerProps {
  screenLabel: string
  detail: string
  statusTitle?: string
  statusTone?: 'default' | 'off_path' | 'complete'
}

export default function ScreenContextBanner({
  screenLabel,
  detail,
  statusTitle,
  statusTone = 'default',
}: ScreenContextBannerProps) {
  const badgeClasses =
    statusTone === 'off_path'
      ? 'border-[#F4D5DA] bg-[#FFF8F8] text-[#B43A4B]'
      : statusTone === 'complete'
        ? 'border-[#D7EFE2] bg-[#F5FCF8] text-[#2E7A55]'
        : 'border-[#E1E8F5] bg-[#F8FAFF] text-[#5670B8]'

  return (
    <div className="flex items-center justify-between gap-3 px-1 py-1">
      <div className="min-w-0 text-[0.72rem] font-medium text-[#5A6A7E]">
        <span className="text-[#8A9BB0]">Detected screen:</span>{' '}
        <span className="font-semibold text-[#1A2535]">{screenLabel}</span>
        <span className="ml-2 text-[#6C7B8D]">{detail}</span>
      </div>
      {statusTitle ? (
        <div className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${badgeClasses}`}>{statusTitle}</div>
      ) : null}
    </div>
  )
}
