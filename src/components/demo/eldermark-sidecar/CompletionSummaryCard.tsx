interface CompletionSummaryCardProps {
  title: string
  note: string
  checklist: string[]
}

export default function CompletionSummaryCard({ title, note, checklist }: CompletionSummaryCardProps) {
  return (
    <div className="rounded-[22px] border border-[#D7F0DF] bg-[#F3FCF6] px-4 py-4 shadow-sm">
      <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[#2C7A4B]">Completion summary</div>
      <div className="mb-2 text-[0.92rem] font-semibold tracking-[-0.03em] text-[#1E5A38]">{title}</div>
      <div className="mb-3 text-[0.78rem] leading-6 text-[#4F745C]">{note}</div>
      <div className="space-y-2">
        {checklist.map((item) => (
          <div key={item} className="flex items-center gap-2 rounded-2xl border border-[#D9EEDF] bg-white/75 px-3 py-2.5">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DFF4E6] text-[11px] text-[#2C7A4B]">
              ✓
            </div>
            <div className="text-[0.76rem] font-medium text-[#315843]">{item}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
