import { useState } from 'react'

interface HelperChatPanelProps {
  workflowTitle: string
  activePrompt: string
  suggestedQuestion?: string
}

export default function HelperChatPanel({ workflowTitle, activePrompt, suggestedQuestion }: HelperChatPanelProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="rounded-[16px] border-[1.5px] border-[#2C3D61] bg-white shadow-[0_14px_26px_rgba(20,32,60,0.1)]">
        <div className="border-b border-[#E3E8F3] px-4 py-3">
          <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#6A7FAE]">Ask helper</div>
          <div className="mt-1 text-[0.84rem] font-semibold text-[#1A2535]">User help</div>
        </div>
        <div className="px-4 py-4">
          <button
            onClick={() => setOpen(true)}
            className="w-full rounded-[14px] border border-[#DDE1E7] bg-[#FBFCFE] px-3 py-2.5 text-left text-[0.78rem] text-[#8A9BB0] transition-colors hover:border-[#C8D5EC] hover:text-[#5A6A7E]"
          >
            How can I help?
          </button>
        </div>
      </div>

      {open ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.26)] p-4">
          <div className="w-full max-w-[420px] rounded-[20px] border border-[#C9D5EA] bg-white shadow-[0_28px_60px_rgba(20,32,60,0.22)]">
            <div className="flex items-start justify-between gap-3 border-b border-[#E3E8F3] px-5 py-4">
              <div>
                <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#6A7FAE]">Helper session</div>
                <div className="mt-1 text-[0.92rem] font-semibold text-[#1A2535]">{workflowTitle}</div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#DDE1E7] px-2.5 py-1 text-[11px] font-medium text-[#5A6A7E]"
              >
                Close
              </button>
            </div>
            <div className="space-y-3 px-5 py-4">
              <div className="max-w-[88%] rounded-[18px] rounded-bl-md border border-[#D7E2FF] bg-[#F5F8FF] px-3 py-3 text-[0.74rem] leading-6 text-[#314D91]">
                You are in <span className="font-semibold">{workflowTitle}</span>. {activePrompt}
              </div>
              <div className="ml-auto max-w-[82%] rounded-[18px] rounded-br-md border border-[#D7DEED] bg-white px-3 py-3 text-[0.74rem] leading-6 text-[#43536D]">
                {suggestedQuestion ?? 'How do I do this here?'}
              </div>
              <div className="rounded-[14px] border border-[#DDE1E7] bg-[#FBFCFE] px-3 py-2.5 text-[0.78rem] text-[#8A9BB0]">
                How can I help?
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
