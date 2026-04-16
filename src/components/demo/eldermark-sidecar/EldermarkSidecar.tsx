import { useMemo, useState } from 'react'
import CompletionSummaryCard from '@/components/demo/eldermark-sidecar/CompletionSummaryCard'
import CurrentTaskCard from '@/components/demo/eldermark-sidecar/CurrentTaskCard'
import EldermarkSidecarHeader from '@/components/demo/eldermark-sidecar/EldermarkSidecarHeader'
import EldermarkSidecarToggle from '@/components/demo/eldermark-sidecar/EldermarkSidecarToggle'
import HelperChatPanel from '@/components/demo/eldermark-sidecar/HelperChatPanel'
import HelperDetailsPanel from '@/components/demo/eldermark-sidecar/HelperDetailsPanel'
import OffPathRecoveryCard from '@/components/demo/eldermark-sidecar/OffPathRecoveryCard'
import ScreenContextBanner from '@/components/demo/eldermark-sidecar/ScreenContextBanner'
import SidecarEmptyState from '@/components/demo/eldermark-sidecar/SidecarEmptyState'
import SidecarProgressFooter from '@/components/demo/eldermark-sidecar/SidecarProgressFooter'
import type { EldermarkSidecarWorkflow } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'
import type { EldermarkScreenId } from '@/components/demo/eldermark-sidecar/eldermarkScreenTypes'
import type { EldermarkWorkflowResolution } from '@/components/demo/eldermark-sidecar/eldermarkWorkflowEngine'

interface EldermarkSidecarProps {
  collapsed: boolean
  onToggle: () => void
  workflow: EldermarkSidecarWorkflow
  workflowOptions: EldermarkSidecarWorkflow[]
  resolution: EldermarkWorkflowResolution
  onGoToScreen: (screen: EldermarkScreenId) => void
  onSelectWorkflow: (workflowId: string) => void
}

interface HelperIntent {
  id: string
  question: string
  title: string
  detail: string
  checklist?: string[]
}

function getLikelyHelperIntents(screen: EldermarkScreenId, workflow: EldermarkSidecarWorkflow): HelperIntent[] {
  switch (screen) {
    case 'resident_chart':
      return [
        {
          id: 'where-next',
          question: 'Where do I go next?',
          title: workflow.clickpath[0]?.label ?? workflow.immediateAction,
          detail: 'Start from the chart and move to the next Eldermark surface required for this workflow.',
          checklist: ['Confirm you are in the correct resident chart.', 'Open the first charting area tied to this workflow.'],
        },
        {
          id: 'what-workflow',
          question: 'What am I doing here?',
          title: workflow.workflowTitle,
          detail: workflow.currentContextNote,
        },
      ]
    case 'mar':
      return [
        {
          id: 'document-refusal',
          question: 'How do I document a refusal correctly here?',
          title: 'Record the refusal before leaving MAR',
          detail: 'Capture the resident-stated reason, visible behavior during prompting, and the follow-up plan tied to this dose.',
          checklist: [
            'Enter the refusal as refused, not held or missed.',
            'Use the resident-stated reason if one was given.',
            'Capture agitation or escalation during prompting.',
          ],
        },
        {
          id: 'required-fields',
          question: 'What is required versus optional on this screen?',
          title: 'Do not leave MAR without these fields',
          detail: 'Resident reason, behavior during prompting, and follow-up or re-approach plan should all be captured here or directly after.',
          checklist: ['Resident reason', 'Behavior during prompting', 'Follow-up or re-approach plan'],
        },
        {
          id: 'what-next',
          question: 'What do I need before leaving MAR?',
          title: 'Move to supervisor notification next',
          detail: 'Once the refusal is charted in MAR, continue to the notification note so the escalation is documented in sequence.',
          checklist: ['Finish the refusal entry.', 'Confirm the note is attached or queued.', 'Move to supervisor notification next.'],
        },
      ]
    case 'notification_note':
      return [
        {
          id: 'what-goes-here',
          question: 'What has to go in this notification note?',
          title: 'Log who was notified and what direction was given',
          detail: 'This note should capture who was contacted, when they were notified, why they were notified, and what follow-up direction they gave.',
          checklist: ['Contacted person and role', 'Contact time', 'Reason for contact', 'Direction or callback expectation'],
        },
        {
          id: 'before-save',
          question: 'What do I need before I save this note?',
          title: 'Confirm the note is complete',
          detail: 'Before saving, check the contact time, recipient, reason, and follow-up instructions or callback expectation.',
          checklist: ['Reason is specific', 'Recipient is named', 'Time is documented', 'Follow-up direction is captured'],
        },
      ]
    case 'orders':
      return [
        {
          id: 'should-i-be-here',
          question: 'Do I need to be here yet?',
          title: 'Orders is only needed if provider direction changed the plan',
          detail: 'If no new order or callback instruction was given, finish the notification workflow before moving here.',
          checklist: ['Confirm provider gave new direction.', 'If not, return to the communication workflow.'],
        },
      ]
    default:
      return [
        {
          id: 'how-do-i-do-this',
          question: 'How do I do this here?',
          title: workflow.immediateAction,
          detail: workflow.immediateActionDetail,
        },
      ]
  }
}

export default function EldermarkSidecar({
  collapsed,
  onToggle,
  workflow,
  workflowOptions,
  resolution,
  onGoToScreen,
  onSelectWorkflow,
}: EldermarkSidecarProps) {
  const currentStepIndex = Math.max(0, resolution.currentStepIndex)
  const isComplete = resolution.status === 'complete'
  const [selectedIntentId, setSelectedIntentId] = useState<string | null>(null)
  const helperIntents = useMemo(
    () => getLikelyHelperIntents(resolution.currentScreen, workflow),
    [resolution.currentScreen, workflow]
  )
  const selectedIntent = helperIntents.find((intent) => intent.id === selectedIntentId) ?? helperIntents[0]
  const activeTaskTitle =
    resolution.status === 'off_path'
      ? resolution.recoveryTitle ?? 'Return to the expected charting path'
      : selectedIntent?.title ?? resolution.nextStep?.label ?? resolution.currentStep?.label ?? workflow.immediateAction
  const activeTaskDetail =
    resolution.status === 'off_path'
      ? resolution.recoveryDetail ?? resolution.statusDetail
      : selectedIntent?.detail ?? resolution.nextStep?.detail ?? resolution.currentStep?.detail ?? workflow.immediateActionDetail
  const footerTotalSteps = workflow.clickpath.length

  return (
    <>
      <EldermarkSidecarToggle collapsed={collapsed} onToggle={onToggle} />

      {!collapsed ? (
        <aside className="absolute inset-y-0 right-0 z-40 flex w-[520px] flex-col border-l border-[#D9E2F1] bg-[linear-gradient(180deg,#FBFCFF_0%,#F6F9FF_100%)] shadow-[-28px_0_72px_rgba(20,32,60,0.24)]">
          <EldermarkSidecarToggle collapsed={collapsed} onToggle={onToggle} />

          <EldermarkSidecarHeader
            residentName={workflow.residentName}
            workflowTitle={workflow.workflowTitle}
            urgencyLabel={workflow.urgencyLabel}
            roleLabel={workflow.roleLabel}
          />

          <div className="flex-1 overflow-y-auto px-4 pb-4 pt-0">
            <div className="mt-2 space-y-3">
              <ScreenContextBanner
                screenLabel={resolution.currentScreenLabel}
                detail={resolution.currentScreenDetail}
                statusTitle={resolution.statusTitle}
                statusTone={
                  resolution.status === 'off_path'
                    ? 'off_path'
                    : resolution.status === 'complete'
                      ? 'complete'
                      : 'default'
                }
              />
              {!workflow.clickpath.length ? (
                <SidecarEmptyState
                  title="Choose a resident or workflow"
                  note="The helper will load clickpath, documentation, and policy guidance once a charting context is selected."
                />
              ) : null}
              {!isComplete ? (
                <div className="rounded-[18px] border border-[#D9E2F1] bg-white px-4 py-4 shadow-sm">
                  <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#6A7FAE]">Likely workflow</div>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[0.9rem] font-semibold text-[#1A2535]">{workflow.workflowTitle}</div>
                      <div className="mt-1 text-[0.75rem] leading-5 text-[#5A6A7E]">
                        {resolution.currentScreen === 'mar'
                          ? 'This screen and resident context point to a medication workflow.'
                          : resolution.currentScreen === 'notification_note'
                            ? 'This looks like a communication or follow-up step for the active case.'
                            : 'This is the most likely workflow for the current screen and resident context.'}
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">
                      {workflowOptions.filter((option) => option.id !== workflow.id).slice(0, 2).map((option) => (
                        <button
                          key={option.id}
                          onClick={() => onSelectWorkflow(option.id)}
                          className="rounded-full border border-[#DDE1E7] bg-white px-3 py-2 text-[12px] font-medium text-[#5A6A7E]"
                        >
                          {option.workflowTitle}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
              {!isComplete ? (
                <div className="rounded-[16px] border border-[#E0E6F1] bg-white px-3 py-3 shadow-sm">
                  <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#6E84BF]">Common help on this screen</div>
                  <div className="mt-1 text-[0.72rem] leading-5 text-[#6A7FAE]">
                    These are the questions staff usually have at this point in the workflow.
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {helperIntents.map((intent) => (
                      <button
                        key={intent.id}
                        onClick={() => setSelectedIntentId(intent.id)}
                        className={`rounded-full border px-3 py-2 text-[12px] transition-colors ${
                          selectedIntent?.id === intent.id
                            ? 'border-[#D7E2FF] bg-[#EEF3FF] font-semibold text-[#3652A5]'
                            : 'border-[#DDE1E7] bg-white text-[#5A6A7E]'
                        }`}
                      >
                        {intent.question}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isComplete ? (
                <CompletionSummaryCard
                  title={workflow.completionTitle}
                  note={workflow.completionNote}
                  checklist={workflow.completionChecklist}
                />
              ) : resolution.status === 'off_path' ? (
                <OffPathRecoveryCard
                  title={resolution.recoveryTitle ?? 'Return to the expected workflow'}
                  detail={resolution.recoveryDetail ?? resolution.statusDetail}
                  currentScreenLabel={resolution.currentScreenLabel}
                  expectedScreenLabel={resolution.expectedScreenLabel}
                />
              ) : (
                <CurrentTaskCard
                  title={activeTaskTitle}
                  detail={activeTaskDetail}
                  sourceLabel={workflow.sourceLabel}
                  contextTitle={workflow.currentContextTitle}
                  contextDetail={workflow.currentContextNote}
                  checklistItems={selectedIntent?.checklist}
                />
              )}
              {!isComplete ? (
                <HelperDetailsPanel workflow={workflow} resolution={resolution} />
              ) : null}
              <HelperChatPanel
                workflowTitle={workflow.workflowTitle}
                activePrompt={activeTaskTitle}
                suggestedQuestion={selectedIntent?.question}
              />
            </div>
          </div>
          <SidecarProgressFooter
            currentStep={Math.min(currentStepIndex, Math.max(footerTotalSteps - 1, 0))}
            totalSteps={footerTotalSteps}
            completed={isComplete}
            onBack={() => {
              const previousStep = workflow.clickpath[Math.max(currentStepIndex - 1, 0)]
              if (previousStep) onGoToScreen(previousStep.targetScreen)
            }}
            onNext={() => {
              const nextTarget =
                resolution.nextStep?.targetScreen ??
                workflow.clickpath[Math.min(currentStepIndex + 1, Math.max(footerTotalSteps - 1, 0))]?.targetScreen
              if (nextTarget) onGoToScreen(nextTarget)
            }}
            onComplete={() => {
              if (workflow.completionScreen) onGoToScreen(workflow.completionScreen)
            }}
          />
        </aside>
      ) : null}
    </>
  )
}
