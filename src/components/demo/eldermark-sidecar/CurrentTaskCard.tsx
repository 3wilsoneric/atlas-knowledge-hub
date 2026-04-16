interface CurrentTaskCardProps {
  title: string
  detail: string
  sourceLabel: string
  contextTitle?: string
  contextDetail?: string
  checklistTitle?: string
  checklistItems?: string[]
}

export default function CurrentTaskCard({
  title,
  detail,
  sourceLabel,
  contextTitle,
  contextDetail,
  checklistTitle,
  checklistItems,
}: CurrentTaskCardProps) {
  return (
    <div className="rounded-[20px] border border-[#CBD7F1] bg-white shadow-[0_12px_28px_rgba(35,58,115,0.1)]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="rounded-br-[14px] rounded-tl-[20px] bg-[#3652A5] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white">
          Next action
        </div>
        <div className="mr-4 mt-3 rounded-full border border-[#DCE4F3] bg-[#F8FAFF] px-2.5 py-1 text-[10px] font-medium text-[#4A5E94]">
          {sourceLabel}
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="mb-2 text-[0.98rem] font-semibold tracking-[-0.03em] text-[#233A73]">{title}</div>
        <div className="text-[0.78rem] leading-6 text-[#4A5E94]">{detail}</div>
        {checklistItems?.length ? (
          <div className="mt-3 rounded-[14px] border border-[#DDE6F6] bg-[#F6F9FF] px-3 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5670B8]">
              {checklistTitle ?? 'Before leaving this screen'}
            </div>
            <div className="mt-2 space-y-1.5">
              {checklistItems.map((item) => (
                <div key={item} className="flex gap-2 text-[0.72rem] leading-5 text-[#42516B]">
                  <span className="mt-[2px] text-[#3652A5]">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        {contextTitle || contextDetail ? (
          <div className="mt-3 rounded-[14px] border border-[#E3E8F3] bg-[#F8FAFD] px-3 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8A9BB0]">Quick context</div>
            {contextTitle ? <div className="mt-1 text-[0.78rem] font-semibold text-[#1A2535]">{contextTitle}</div> : null}
            {contextDetail ? <div className="mt-1 text-[0.72rem] leading-5 text-[#5A6A7E]">{contextDetail}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
