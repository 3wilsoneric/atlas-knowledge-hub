export type EldermarkScreenId =
  | 'resident_list'
  | 'workflow_board'
  | 'resident_chart'
  | 'mar'
  | 'wound_section'
  | 'notification_note'
  | 'orders'
  | 'medications'
  | 'reports'
  | 'review_complete'

export interface EldermarkScreenDefinition {
  id: EldermarkScreenId
  label: string
  detail: string
}

export type EldermarkWorkflowStatus = 'on_path' | 'off_path' | 'complete'
