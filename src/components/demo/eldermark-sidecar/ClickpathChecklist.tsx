import type { EldermarkSidecarClickpathStep } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

interface ClickpathChecklistProps {
  steps: EldermarkSidecarClickpathStep[]
  activeStepIndex?: number
  expectedScreenLabel?: string | null
  completed?: boolean
}

export default function ClickpathChecklist({
  steps,
  activeStepIndex = 0,
  expectedScreenLabel,
  completed = false,
}: ClickpathChecklistProps) {
  return (
    <div className="rounded-[22px] border border-[#D9E2F1] bg-white px-4 py-4 shadow-sm">
      <div className="mb-3 font-mono text-[8px] uppercase tracking-[0.1em] text-[#8A9BB0]">Eldermark clickpath</div>
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`flex gap-3 rounded-2xl px-2 py-2 transition-colors ${
              completed || index < activeStepIndex
                ? 'bg-[#F4FBF7]'
                : index === activeStepIndex
                  ? 'bg-[#F6F8FE]'
                  : 'bg-transparent'
            }`}
          >
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[8px] ${
                completed || index < activeStepIndex
                  ? 'border-[#CBE8D8] bg-[#EAF7F0] text-[#2E7A55]'
                  : index === activeStepIndex
                    ? 'border-[#D7E2FF] bg-[#EEF3FF] text-[#3652A5]'
                    : 'border-[#E4EAF4] bg-[#FAFBFE] text-[#8A9BB0]'
              }`}
            >
              {index + 1}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="text-[0.8rem] font-semibold text-[#1A2535]">{step.label}</div>
                {expectedScreenLabel && index === activeStepIndex && !completed ? (
                  <span className="rounded-full border border-[#E1E8F5] bg-[#F8FAFF] px-2 py-0.5 text-[10px] font-medium text-[#5670B8]">
                    {expectedScreenLabel}
                  </span>
                ) : null}
              </div>
              <div className="text-[0.76rem] leading-6 text-[#5A6A7E]">{step.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
