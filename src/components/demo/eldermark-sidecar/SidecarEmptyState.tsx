interface SidecarEmptyStateProps {
  title: string
  note: string
}

export default function SidecarEmptyState({ title, note }: SidecarEmptyStateProps) {
  return (
    <div className="rounded-[22px] border border-dashed border-[#CBD8F2] bg-[#F8FBFF] px-4 py-5">
      <div className="mb-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[#6E84BF]">Waiting for selection</div>
      <div className="mb-1 text-[0.92rem] font-semibold tracking-[-0.03em] text-[#22345A]">{title}</div>
      <div className="text-[0.78rem] leading-6 text-[#60718A]">{note}</div>
    </div>
  )
}
