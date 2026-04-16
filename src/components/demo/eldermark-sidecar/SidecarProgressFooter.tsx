interface SidecarProgressFooterProps {
  currentStep: number
  totalSteps: number
  completed: boolean
  onBack: () => void
  onNext: () => void
  onComplete: () => void
}

export default function SidecarProgressFooter({
  currentStep,
  totalSteps,
  completed,
  onBack,
  onNext,
  onComplete,
}: SidecarProgressFooterProps) {
  return (
    <div className="border-t border-[#D9E2F1] bg-white px-4 py-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#8A9BB0]">Progress</div>
        <div className="text-[11px] font-medium text-[#5A6A7E]">
          {completed ? 'Complete' : `Step ${currentStep + 1} of ${totalSteps}`}
        </div>
      </div>

      {!completed ? (
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#EAF0FA]">
          <div
            className="h-full rounded-full bg-[#5A7CF0] transition-[width] duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      ) : null}

      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          disabled={completed || currentStep === 0}
          className="rounded-xl border border-[#D9E2F1] bg-white px-3 py-2 text-[12px] font-semibold text-[#5A6A7E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>
        {!completed && currentStep < totalSteps - 1 ? (
          <button
            onClick={onNext}
            className="ml-auto rounded-xl bg-[#3652A5] px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#2D478F]"
          >
            Next step
          </button>
        ) : null}
        {!completed && currentStep === totalSteps - 1 ? (
          <button
            onClick={onComplete}
            className="ml-auto rounded-xl bg-[#3652A5] px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#2D478F]"
          >
            Mark complete
          </button>
        ) : null}
      </div>
    </div>
  )
}
