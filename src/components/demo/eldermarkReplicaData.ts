export interface EldermarkNavItem {
  id: string
  label: string
  badge?: string
}

export interface EldermarkResidentRow {
  id: string
  name: string
  room: string
  dob: string
  admit: string
  discharge: string
}

export interface EldermarkWorkflowCard {
  id: string
  resident: string
  time: string
  task: string
  tone: 'urgent' | 'warn' | 'normal' | 'done'
  tag: string
  assignee?: string
  secondaryTag?: string
}

export interface EldermarkWorkflowColumn {
  id: string
  title: string
  count: string
  countTone: 'neutral' | 'red' | 'yellow' | 'green'
  cards: EldermarkWorkflowCard[]
}

export const eldermarkNavItems: EldermarkNavItem[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'care', label: 'Care' },
  { id: 'schedule', label: 'Schedule', badge: '3' },
  { id: 'residents', label: 'Residents' },
  { id: 'configuration', label: 'Configuration' },
]

export const eldermarkResidents: EldermarkResidentRow[] = [
  { id: 'anderson', name: 'Anderson, An...', room: '', dob: '', admit: '09/22/2023', discharge: '---' },
  { id: 'baker', name: 'Baker, Ba...', room: '', dob: '', admit: '09/23/2023', discharge: '---' },
  { id: 'ward', name: 'Ward, Clayton', room: '04', dob: '03/14/1941', admit: '09/15/2023', discharge: '---' },
  { id: 'erenberg', name: 'Erenberg, Jer...', room: '07', dob: '09/16/1957', admit: '09/10/2023', discharge: '---' },
  { id: 'johnson-john', name: 'Johnson, John', room: '20', dob: '', admit: '10/16/2023', discharge: '---' },
  { id: 'johnson-maria', name: 'Johnson, Maria', room: '01', dob: '05/24/1966', admit: '09/22/2023', discharge: '---' },
  { id: 'kim', name: 'Kim, Dorothy', room: '11', dob: '08/02/1948', admit: '10/01/2023', discharge: '---' },
  { id: 'langley', name: 'Langley, Robert', room: '09', dob: '06/11/1943', admit: '08/04/2023', discharge: '11/02/2023' },
  { id: 'morris', name: 'Morris, Elaine', room: '05', dob: '01/19/1952', admit: '09/28/2023', discharge: '---' },
  { id: 'okafor', name: 'Okafor, Samuel', room: '14', dob: '11/30/1945', admit: '10/05/2023', discharge: '---' },
  { id: 'patel', name: 'Patel, Ravi', room: '03', dob: '04/07/1960', admit: '10/12/2023', discharge: '---' },
  { id: 'vance', name: 'Vance, Patricia', room: '08', dob: '12/30/1952', admit: '10/01/2023', discharge: '---' },
  { id: 'yuen', name: 'Yuen, Margaret', room: '16', dob: '07/14/1939', admit: '09/18/2023', discharge: '---' },
]

export const eldermarkWorkflowColumns: EldermarkWorkflowColumn[] = [
  {
    id: 'pending',
    title: 'Pending',
    count: '5',
    countTone: 'red',
    cards: [
      {
        id: 'ward-metformin',
        resident: 'Ward, Clayton',
        time: 'Overdue',
        task: 'Metformin 500mg - AM dose not recorded. Verify administration.',
        tone: 'urgent',
        tag: 'Rx',
        assignee: 'NJ',
      },
      {
        id: 'morris-wound',
        resident: 'Morris, Elaine',
        time: '08:00',
        task: 'Stage 2 wound - coccyx. Dressing change and photo documentation required.',
        tone: 'urgent',
        tag: 'Wound Care',
        assignee: 'TL',
      },
      {
        id: 'erenberg-bp',
        resident: 'Erenberg, Jerry',
        time: '10:00',
        task: 'BP 158/94 at last check. Physician notification pending.',
        tone: 'warn',
        tag: 'Vitals',
        assignee: 'SA',
      },
      {
        id: 'kim-inr',
        resident: 'Kim, Dorothy',
        time: '11:00',
        task: 'Warfarin lab (PT/INR) ordered - specimen not yet collected.',
        tone: 'warn',
        tag: 'Lab',
        assignee: 'PJ',
      },
      {
        id: 'vance-speech',
        resident: 'Vance, Patricia',
        time: '12:00',
        task: 'Speech therapy evaluation - dysphagia protocol. Initial assessment.',
        tone: 'normal',
        tag: 'Therapy',
        assignee: 'MR',
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    count: '4',
    countTone: 'yellow',
    cards: [
      {
        id: 'johnson-insulin',
        resident: 'Johnson, John',
        time: 'Since 09:15',
        task: 'Sliding scale insulin - glucose 224. Dose calculated, awaiting RN confirmation.',
        tone: 'warn',
        tag: 'Rx',
        assignee: 'NJ',
      },
      {
        id: 'okafor-diet',
        resident: 'Okafor, Samuel',
        time: 'Since 08:40',
        task: 'Dietitian consult in progress - low sodium diet reassessment following edema.',
        tone: 'normal',
        tag: 'Diet',
        assignee: 'BW',
      },
      {
        id: 'anderson-mds',
        resident: 'Anderson',
        time: 'Since 10:00',
        task: 'Quarterly MDS assessment in progress. Section GG functional scoring.',
        tone: 'normal',
        tag: 'Assessment',
        assignee: 'SA',
      },
      {
        id: 'patel-pt',
        resident: 'Patel, Ravi',
        time: 'Since 09:50',
        task: 'PT session active - gait training, parallel bars. 30-minute session.',
        tone: 'normal',
        tag: 'Therapy',
        assignee: 'MR',
      },
    ],
  },
  {
    id: 'awaiting-review',
    title: 'Awaiting Review',
    count: '3',
    countTone: 'neutral',
    cards: [
      {
        id: 'yuen-cbc',
        resident: 'Yuen, Margaret',
        time: 'Submitted 08:30',
        task: 'CBC + CMP results received. MD review and order signature needed.',
        tone: 'normal',
        tag: 'Lab',
        secondaryTag: 'MD Order',
        assignee: 'DR',
      },
      {
        id: 'maria-lisinopril',
        resident: 'Johnson, Maria',
        time: 'Submitted 09:00',
        task: 'New Rx: Lisinopril 10mg QD - pharmacy has dispensed, awaiting MAR update.',
        tone: 'normal',
        tag: 'Rx',
        assignee: 'PJ',
      },
      {
        id: 'baker-fall',
        resident: 'Baker',
        time: 'Submitted 10:10',
        task: 'Fall risk reassessment complete. Score: High (14). DON review required.',
        tone: 'normal',
        tag: 'Assessment',
        assignee: 'TL',
      },
    ],
  },
  {
    id: 'completed',
    title: 'Completed Today',
    count: '6',
    countTone: 'green',
    cards: [
      {
        id: 'ward-vitals',
        resident: 'Ward, Clayton',
        time: '07:45',
        task: 'Morning vitals recorded. BP 122/78, HR 72, O2 97%.',
        tone: 'done',
        tag: 'Vitals',
      },
      {
        id: 'langley-discharge',
        resident: 'Langley, Robert',
        time: '08:10',
        task: 'Discharge summary signed and filed. All Rx reconciled.',
        tone: 'done',
        tag: 'Discharge',
      },
      {
        id: 'kim-coumadin',
        resident: 'Kim, Dorothy',
        time: '08:30',
        task: 'Coumadin 5mg administered. INR pending from morning draw.',
        tone: 'done',
        tag: 'Rx',
      },
      {
        id: 'erenberg-ot',
        resident: 'Erenberg, Jerry',
        time: '09:00',
        task: 'OT session completed - ADL retraining, dressing independence.',
        tone: 'done',
        tag: 'Therapy',
      },
      {
        id: 'morris-pain',
        resident: 'Morris, Elaine',
        time: '09:30',
        task: 'Pain assessment completed. Score 3/10. No intervention needed.',
        tone: 'done',
        tag: 'Assessment',
      },
      {
        id: 'vance-photo',
        resident: 'Vance, Patricia',
        time: '10:05',
        task: 'Wound photo and measurement documented. Improvement noted.',
        tone: 'done',
        tag: 'Wound Care',
      },
    ],
  },
]
