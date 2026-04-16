interface EldermarkSidecarToggleProps {
  collapsed: boolean
  onToggle: () => void
}

export default function EldermarkSidecarToggle({ collapsed, onToggle }: EldermarkSidecarToggleProps) {
  return collapsed ? (
    <button
      onClick={onToggle}
      className="animate-demo-bounce fixed right-5 top-[88px] z-50 flex items-center gap-3 rounded-full border-2 border-[#D9475C] bg-white px-5 py-3 text-[15px] font-bold text-[#C8344C] shadow-[0_18px_40px_rgba(201,55,79,0.22)] transition-transform hover:-translate-y-0.5"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1F4] text-[20px] leading-none">+</span>
      <span>Open helper</span>
    </button>
  ) : (
    <button
      onClick={onToggle}
      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D9E2F1] bg-white text-[#5A6A7E] transition-colors hover:border-[#BFD0F4] hover:text-[#3652A5]"
      aria-label="Collapse helper"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  )
}
