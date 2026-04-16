import type { EldermarkSidecarClickpathStep, EldermarkSidecarWorkflow } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'
import type { EldermarkScreenId, EldermarkWorkflowStatus } from '@/components/demo/eldermark-sidecar/eldermarkScreenTypes'
import { getEldermarkScreenDefinition } from '@/components/demo/eldermark-sidecar/eldermarkScreenState'

export interface EldermarkWorkflowResolution {
  currentScreen: EldermarkScreenId
  currentScreenLabel: string
  currentScreenDetail: string
  status: EldermarkWorkflowStatus
  matchedStepIndex: number
  currentStepIndex: number
  currentStep: EldermarkSidecarClickpathStep | null
  nextStep: EldermarkSidecarClickpathStep | null
  expectedScreen: EldermarkScreenId | null
  expectedScreenLabel: string | null
  isScreenAllowed: boolean
  statusTitle: string
  statusDetail: string
  recoveryTitle?: string
  recoveryDetail?: string
}

export function resolveEldermarkWorkflow(
  workflow: EldermarkSidecarWorkflow,
  currentScreen: EldermarkScreenId
): EldermarkWorkflowResolution {
  const screen = getEldermarkScreenDefinition(currentScreen)
  const isScreenAllowed = workflow.allowedScreens.includes(currentScreen)
  const matchedIndices = workflow.clickpath
    .map((step, index) => (step.targetScreen === currentScreen ? index : -1))
    .filter((index) => index >= 0)
  const matchedStepIndex = matchedIndices.length ? matchedIndices[matchedIndices.length - 1] : -1
  const completionScreen = workflow.completionScreen

  if (completionScreen && currentScreen === completionScreen) {
    return {
      currentScreen,
      currentScreenLabel: screen.label,
      currentScreenDetail: screen.detail,
      status: 'complete',
      matchedStepIndex,
      currentStepIndex: workflow.clickpath.length - 1,
      currentStep: workflow.clickpath.at(-1) ?? null,
      nextStep: null,
      expectedScreen: null,
      expectedScreenLabel: null,
      isScreenAllowed: true,
      statusTitle: 'Workflow complete',
      statusDetail: 'This workflow has reached its completion state and is ready for handoff or review.',
    }
  }

  if (!isScreenAllowed) {
    const nextStep = workflow.clickpath[0] ?? null
    return {
      currentScreen,
      currentScreenLabel: screen.label,
      currentScreenDetail: screen.detail,
      status: 'off_path',
      matchedStepIndex,
      currentStepIndex: 0,
      currentStep: nextStep,
      nextStep,
      expectedScreen: nextStep?.targetScreen ?? null,
      expectedScreenLabel: nextStep ? getEldermarkScreenDefinition(nextStep.targetScreen).label : null,
      isScreenAllowed,
      statusTitle: 'You are off path',
      statusDetail: `This workflow is not expected from ${screen.label}. Move back to the expected charting path to continue.`,
      recoveryTitle: nextStep ? `Go to ${getEldermarkScreenDefinition(nextStep.targetScreen).label}` : undefined,
      recoveryDetail: nextStep?.detail,
    }
  }

  const currentStepIndex = matchedStepIndex >= 0 ? matchedStepIndex : 0
  const currentStep = workflow.clickpath[currentStepIndex] ?? null
  const nextStep = matchedStepIndex >= 0 ? workflow.clickpath[currentStepIndex + 1] ?? null : workflow.clickpath[0] ?? null
  const expectedScreen = nextStep?.targetScreen ?? currentStep?.targetScreen ?? null

  return {
    currentScreen,
    currentScreenLabel: screen.label,
    currentScreenDetail: screen.detail,
    status: 'on_path',
    matchedStepIndex,
    currentStepIndex,
    currentStep,
    nextStep,
    expectedScreen,
    expectedScreenLabel: expectedScreen ? getEldermarkScreenDefinition(expectedScreen).label : null,
    isScreenAllowed,
    statusTitle: nextStep ? 'Next best action' : 'Finish the workflow',
    statusDetail: nextStep
      ? `You are in ${screen.label}. Continue to ${nextStep.label.toLowerCase()} next.`
      : 'You are on the final expected screen for this workflow.',
  }
}
