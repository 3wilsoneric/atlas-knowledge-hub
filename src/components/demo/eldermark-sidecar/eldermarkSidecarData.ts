import type { EldermarkSidecarWorkflow } from '@/components/demo/eldermark-sidecar/eldermarkSidecarTypes'

export const eldermarkSidecarWorkflows: EldermarkSidecarWorkflow[] = [
  {
    id: 'medication-refusal',
    residentId: 'ward',
    residentName: 'Ward, Clayton',
    workflowTitle: 'Medication refusal support',
    urgencyLabel: 'attention needed',
    roleLabel: 'Charge Nurse',
    sourceLabel: 'Resident list - Ward, Clayton',
    currentContextTitle: 'Evening insulin refusal with agitation',
    currentContextNote:
      'Use the helper to move from resident context into MAR refusal entry, supervisor notification, and follow-up monitoring.',
    immediateAction: 'Document the refusal in the MAR before leaving the chart.',
    immediateActionDetail:
      'Capture the resident-stated reason, note the agitation during prompting, and make sure follow-up observation is not missed before end of shift.',
    clickpath: [
      { id: 'chart', label: 'Open resident chart', detail: 'Start from Clayton Ward and enter the clinical chart.', targetScreen: 'resident_chart' },
      { id: 'mar', label: 'Go to MAR', detail: 'Open the medication administration record for the current evening dose.', targetScreen: 'mar' },
      { id: 'refusal', label: 'Add refusal entry', detail: 'Mark the insulin as refused and record the exact reason if given.', targetScreen: 'mar' },
      { id: 'notify', label: 'Log supervisor notification', detail: 'Document who was notified and the time of the escalation.', targetScreen: 'notification_note' },
    ],
    documentation: [
      { id: 'reason', label: 'Resident-stated reason', detail: 'Use the resident’s own words when possible.' },
      { id: 'behavior', label: 'Behavior during prompting', detail: 'Capture the agitation or escalation observed during the encounter.' },
      { id: 'notification', label: 'Notification details', detail: 'Include supervisor notified, time, and any direction received.' },
      { id: 'monitoring', label: 'Follow-up monitoring', detail: 'Confirm observation or re-approach plan before end of shift.' },
    ],
    fieldGuide: [
      { id: 'medication-field', field: 'Medication status', guidance: 'Mark the evening insulin dose as refused, not held or missed.' },
      { id: 'reason-field', field: 'Refusal reason', guidance: 'Use the resident’s wording if stated, and avoid paraphrasing away the refusal.' },
      { id: 'note-field', field: 'Behavior note', guidance: 'Capture the agitation during prompting and any de-escalation used.' },
    ],
    doNotMiss: [
      { id: 'notify', label: 'Supervisor contact', detail: 'Document who was notified and the time before closing the chart.' },
      { id: 'follow-up', label: 'End-of-shift follow-up', detail: 'Follow-up monitoring must be recorded before handoff.' },
    ],
    sources: [
      { id: 'pro-041', type: 'Procedure', code: 'PRO-041', title: 'Medication Refusal Protocol' },
      { id: 'pol-018', type: 'Policy', code: 'POL-018', title: 'Resident Rights and Refusal Documentation' },
      { id: 'trn-104', type: 'Training', code: 'TRN-104', title: 'Medication Refusal in ElderMark' },
    ],
    completionTitle: 'Refusal entry ready for shift handoff',
    completionNote:
      'The refusal has been charted, supervisor notification is accounted for, and the follow-up observation reminder is ready for handoff.',
    completionChecklist: [
      'MAR refusal entry completed',
      'Resident reason captured in note',
      'Supervisor notification documented',
      'Follow-up monitoring reminder preserved',
    ],
    allowedScreens: ['resident_list', 'resident_chart', 'mar', 'notification_note', 'review_complete'],
    completionScreen: 'review_complete',
  },
  {
    id: 'wound-documentation',
    residentId: 'morris',
    residentName: 'Morris, Elaine',
    workflowTitle: 'Wound documentation support',
    urgencyLabel: 'time-sensitive',
    roleLabel: 'Treatment Nurse',
    sourceLabel: 'Workflow board - Morris, Elaine',
    currentContextTitle: 'Stage 2 wound dressing change and photo documentation',
    currentContextNote:
      'This helper keeps the treatment flow tight by pairing wound care actions with the charting sequence expected in the record.',
    immediateAction: 'Complete treatment documentation and image capture in the same charting pass.',
    immediateActionDetail:
      'Record dressing details, updated measurements, and the photo documentation note before leaving the wound section.',
    clickpath: [
      { id: 'chart', label: 'Open resident chart', detail: 'Start from Elaine Morris and open treatment documentation.', targetScreen: 'resident_chart' },
      { id: 'wound', label: 'Go to wound section', detail: 'Select the active coccyx wound entry and open today’s treatment.', targetScreen: 'wound_section' },
      { id: 'measurements', label: 'Enter measurements', detail: 'Update wound size, drainage, and surrounding skin observations.', targetScreen: 'wound_section' },
      { id: 'photo', label: 'Attach photo note', detail: 'Confirm image capture and save the supporting wound note.', targetScreen: 'wound_section' },
    ],
    documentation: [
      { id: 'dressing', label: 'Dressing details', detail: 'Document type of dressing removed and applied.' },
      { id: 'measurements', label: 'Measurements', detail: 'Length, width, drainage, and tissue appearance.' },
      { id: 'photo', label: 'Photo confirmation', detail: 'Note that the wound photo was obtained and attached.' },
      { id: 'follow-up', label: 'Provider escalation if worse', detail: 'Capture escalation if deterioration was observed.' },
    ],
    fieldGuide: [
      { id: 'treatment-field', field: 'Treatment entry', guidance: 'Document the dressing removed and the new dressing applied in the same entry.' },
      { id: 'measurement-field', field: 'Measurements', guidance: 'Update dimensions and drainage before saving the wound note.' },
      { id: 'photo-field', field: 'Photo note', guidance: 'Confirm that the wound image was captured and associated to today’s treatment.' },
    ],
    doNotMiss: [
      { id: 'photo-reminder', label: 'Photo attachment', detail: 'The photo note should be completed before leaving the wound section.' },
      { id: 'escalation-reminder', label: 'Condition change', detail: 'Escalate and document if wound deterioration is observed.' },
    ],
    sources: [
      { id: 'pro-062', type: 'Procedure', code: 'PRO-062', title: 'Wound Treatment Documentation' },
      { id: 'frm-022', type: 'Form', code: 'FRM-022', title: 'Wound Assessment Worksheet' },
      { id: 'trn-211', type: 'Training', code: 'TRN-211', title: 'Wound Photo Workflow' },
    ],
    completionTitle: 'Treatment entry ready for review',
    completionNote:
      'Treatment details, measurements, and photo support are grouped in one charting pass so review is cleaner and less likely to miss a field.',
    completionChecklist: [
      'Treatment note updated',
      'Measurements captured',
      'Photo note confirmed',
      'Condition-change escalation checked',
    ],
    allowedScreens: ['workflow_board', 'resident_chart', 'wound_section', 'review_complete'],
    completionScreen: 'review_complete',
  },
  {
    id: 'hypertension-notification',
    residentId: 'erenberg',
    residentName: 'Erenberg, Jer...',
    workflowTitle: 'Blood pressure escalation support',
    urgencyLabel: 'follow up now',
    roleLabel: 'Charge Nurse',
    sourceLabel: 'Workflow board - Erenberg, Jerry',
    currentContextTitle: 'Elevated blood pressure with physician notification pending',
    currentContextNote:
      'Use the helper to document the reading, complete the notification note, and capture provider direction in one pass.',
    immediateAction: 'Finalize the physician notification note tied to the elevated reading.',
    immediateActionDetail:
      'Document the BP result, symptoms if any, and any provider guidance or callback expectation before leaving the workflow.',
    clickpath: [
      { id: 'chart', label: 'Open resident chart', detail: 'Start from Jerry Erenberg and go into vitals history.', targetScreen: 'resident_chart' },
      { id: 'vitals', label: 'Review latest vital', detail: 'Confirm the elevated BP reading and associated timestamp.', targetScreen: 'resident_chart' },
      { id: 'note', label: 'Open notification note', detail: 'Create or complete the physician communication note.', targetScreen: 'notification_note' },
      { id: 'orders', label: 'Check follow-up instructions', detail: 'Add callback direction or pending order follow-up if provided.', targetScreen: 'orders' },
    ],
    documentation: [
      { id: 'reading', label: 'Vital reading', detail: 'Include exact BP reading and time taken.' },
      { id: 'symptoms', label: 'Associated symptoms', detail: 'Note symptoms denied or observed.' },
      { id: 'provider', label: 'Provider contact details', detail: 'Who was contacted, when, and by whom.' },
      { id: 'instructions', label: 'Follow-up direction', detail: 'Document new instructions, repeat checks, or pending response.' },
    ],
    fieldGuide: [
      { id: 'bp-field', field: 'Vital result', guidance: 'Carry the exact BP and time into the notification note.' },
      { id: 'symptom-field', field: 'Symptoms', guidance: 'Document symptoms present or denied before completing provider communication.' },
      { id: 'provider-field', field: 'Provider direction', guidance: 'Record callback details, new orders, or pending response status.' },
    ],
    doNotMiss: [
      { id: 'callback', label: 'Callback status', detail: 'Do not leave the note without documenting whether the provider responded.' },
      { id: 'repeat-check', label: 'Repeat vitals', detail: 'Add repeat-check timing if instructed or clinically indicated.' },
    ],
    sources: [
      { id: 'pro-028', type: 'Procedure', code: 'PRO-028', title: 'Vital Sign Escalation Protocol' },
      { id: 'pol-031', type: 'Policy', code: 'POL-031', title: 'Provider Notification Standards' },
    ],
    completionTitle: 'Provider communication documented',
    completionNote:
      'The elevated reading, provider contact, and follow-up expectations are collected in one place and ready for the next nurse to review.',
    completionChecklist: [
      'BP result documented',
      'Symptoms status captured',
      'Provider contact logged',
      'Repeat-check plan recorded',
    ],
    allowedScreens: ['workflow_board', 'resident_chart', 'notification_note', 'orders', 'review_complete'],
    completionScreen: 'review_complete',
  },
]

export const eldermarkWorkflowIdByCardId: Record<string, string> = {
  'ward-metformin': 'medication-refusal',
  'morris-wound': 'wound-documentation',
  'erenberg-bp': 'hypertension-notification',
}

export const eldermarkWorkflowIdByResidentId: Record<string, string> = {
  ward: 'medication-refusal',
  morris: 'wound-documentation',
  erenberg: 'hypertension-notification',
}
