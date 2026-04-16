import type { EldermarkScreenDefinition, EldermarkScreenId } from '@/components/demo/eldermark-sidecar/eldermarkScreenTypes'

export const eldermarkScreens: EldermarkScreenDefinition[] = [
  { id: 'resident_list', label: 'Resident list', detail: 'Directory of residents before opening a chart.' },
  { id: 'workflow_board', label: 'Workflow board', detail: 'Task-oriented view of pending and active work.' },
  { id: 'resident_chart', label: 'Resident chart', detail: 'General chart context after entering a resident record.' },
  { id: 'mar', label: 'MAR', detail: 'Medication administration record view.' },
  { id: 'wound_section', label: 'Wound section', detail: 'Treatment and wound documentation area.' },
  { id: 'notification_note', label: 'Notification note', detail: 'Provider or supervisor communication note.' },
  { id: 'orders', label: 'Orders', detail: 'Order and instruction review area.' },
  { id: 'medications', label: 'Medications', detail: 'Medication-related tab outside the active MAR flow.' },
  { id: 'reports', label: 'Reports', detail: 'Reporting and review surface.' },
  { id: 'review_complete', label: 'Review complete', detail: 'Workflow is complete and ready for handoff.' },
]

export function getEldermarkScreenDefinition(screenId: EldermarkScreenId): EldermarkScreenDefinition {
  return eldermarkScreens.find((screen) => screen.id === screenId) ?? eldermarkScreens[0]
}
