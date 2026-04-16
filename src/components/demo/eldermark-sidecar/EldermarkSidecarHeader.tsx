interface EldermarkSidecarHeaderProps {
  residentName: string
  workflowTitle: string
  urgencyLabel: string
  roleLabel: string
}

export default function EldermarkSidecarHeader({
  residentName,
  workflowTitle,
  urgencyLabel,
  roleLabel,
}: EldermarkSidecarHeaderProps) {
  return (
    <div className="border-b border-[#D9E2F1] bg-[#F8FAFD] px-4 pb-0 pt-3">
      <div className="rounded-t-[18px] border border-b-0 border-[#C8D5EC] bg-[#2F466A] px-3 py-3 text-white shadow-[0_10px_22px_rgba(30,48,74,0.18)]">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/90">
            Eldermark helper
          </span>
          <span className="rounded-full border border-[#F6D4B7]/50 bg-[#EAA66D]/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#FFD9B7]">
            {urgencyLabel}
          </span>
        </div>
        <div className="text-[0.98rem] font-semibold tracking-[-0.03em] text-white">{workflowTitle}</div>
        <div className="mt-0.5 text-[0.75rem] leading-5 text-white/72">
          Live workflow guidance for the current charting task.
        </div>
        <div className="mt-2 border-t border-white/12 pt-2">
          <div className="mb-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/60">Case record</div>
          <div className="space-y-1.5 text-[0.74rem]">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-white/55">Community</span>
              <span className="font-semibold text-white">Arbor Valley</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-white/55">Role</span>
              <span className="font-semibold text-white">{roleLabel}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-white/55">Resident</span>
              <span className="font-semibold text-white">{residentName}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
