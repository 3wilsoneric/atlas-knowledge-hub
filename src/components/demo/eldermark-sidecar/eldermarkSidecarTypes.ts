import type { EldermarkScreenId } from '@/components/demo/eldermark-sidecar/eldermarkScreenTypes'

export interface EldermarkSidecarClickpathStep {
  id: string
  label: string
  detail: string
  targetScreen: EldermarkScreenId
}

export interface EldermarkSidecarDocumentationItem {
  id: string
  label: string
  detail: string
}

export interface EldermarkSidecarFieldGuideItem {
  id: string
  field: string
  guidance: string
}

export interface EldermarkSidecarWarningItem {
  id: string
  label: string
  detail: string
}

export interface EldermarkSidecarSource {
  id: string
  type: 'Procedure' | 'Policy' | 'Form' | 'Training'
  code: string
  title: string
}

export interface EldermarkSidecarWorkflow {
  id: string
  residentId: string
  residentName: string
  workflowTitle: string
  urgencyLabel: string
  roleLabel: string
  sourceLabel: string
  currentContextTitle: string
  currentContextNote: string
  immediateAction: string
  immediateActionDetail: string
  clickpath: EldermarkSidecarClickpathStep[]
  documentation: EldermarkSidecarDocumentationItem[]
  fieldGuide: EldermarkSidecarFieldGuideItem[]
  doNotMiss: EldermarkSidecarWarningItem[]
  sources: EldermarkSidecarSource[]
  completionTitle: string
  completionNote: string
  completionChecklist: string[]
  allowedScreens: EldermarkScreenId[]
  completionScreen?: EldermarkScreenId
}
