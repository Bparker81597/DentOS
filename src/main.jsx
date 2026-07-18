import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const demoJourney = [
  ['dashboard', 'What Needs Attention Today?', "Start with the DentOS Practice Coach Experience."],
  ['dashboard', 'Role-Specific Morning Brief', 'See the day through the selected role.'],
  ['profile', 'Proactive Sarah Johnson Recommendation', 'Open the connected patient recommendation.'],
  ['profile', 'Why Am I Seeing This?', 'Explain source categories and record links.'],
  ['profile', 'Connected Record View', 'Show how patient records relate without implying causation.'],
  ['chart', 'Tooth #30 Review', 'Select the tooth and connect chart, imaging, and history.'],
  ['smilelens', 'SmileLens Patient View', 'Translate the review into reassuring patient language.'],
  ['dashboard', 'ClaimAssist Action', 'Draft documentation remains review-controlled.'],
  ['patients', 'Recall Opportunity', 'Schedule follow-up and keep recall work visible.'],
  ['analytics', 'InsightHub Practice Impact', 'Close with operational impact and next action.'],
  ['portal', 'Patient Portal', 'Patient-friendly summary remains editable before sharing.'],
];

const data = {
  patient: {
    initials: 'SJ',
    name: 'Sarah Johnson',
    age: 34,
    dob: 'May 12, 1990',
    id: '#SJ-88021',
    status: 'Active Patient',
    smileScore: 87,
    provider: 'Dr. Smith',
    phone: '(555) 123-4567',
    insurance: 'Delta Dental PPO',
    lastVisit: 'May 12, 2024',
    nextVisit: 'Crown evaluation at 2:00 PM',
    balance: '$186.00',
    recallStatus: 'Current',
    primaryTooth: '#30',
    concern: 'Recurring sensitivity',
    plan: 'Review imaging and discuss treatment options',
    treatmentStatus: 'Not finalized',
    photo: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=320&q=80',
    alerts: ['Penicillin allergy', 'Asthma - seasonal, carries Albuterol inhaler'],
  },
  metrics: [
    {
      icon: 'calendar_today',
      label: "Today's Schedule",
      value: '18 patients',
      detail: '16 confirmed, 1 pending confirmation, 1 cancellation risk',
      updated: 'Updated 1 minute ago',
      status: 'Live',
    },
    {
      icon: 'payments',
      label: "Today's Production",
      value: '$12,840',
      detail: 'Up 8% compared with the same time yesterday',
      updated: 'Updated 2 minutes ago',
      status: 'On track',
    },
    {
      icon: 'sync',
      label: 'RecallFlow',
      value: '8 due',
      detail: '2 appointments booked today',
      updated: 'Last campaign activity: 14 minutes ago',
      status: 'Active',
    },
    {
      icon: 'verified_user',
      label: 'Pending Authorizations',
      value: '4 open',
      detail: '1 requires additional documentation',
      updated: 'Updated 7 minutes ago',
      status: 'Review',
    },
  ],
  schedule: [
    ['09:00 AM', 'Johnathan Doe', 'Crown Prep', 'Dr. Smith', 'Operatory 1', 'In Chair'],
    ['09:45 AM', 'Maria Rodriguez', 'Hygiene', 'Hyg. Kelly', 'Hygiene 1', 'Checked In'],
    ['10:30 AM', 'Samuel Jackson', 'Root Canal Follow-up', 'Dr. Smith', 'Operatory 2', 'Confirmed'],
    ['02:00 PM', 'Sarah Johnson', 'Crown Evaluation', 'Dr. Smith', 'Operatory 3', 'Confirmed'],
  ],
  patients: [
    {
      initials: 'SJ',
      name: 'Sarah Johnson',
      meta: 'Age: 34 - ID: #SJ-88021',
      status: 'Active Patient',
      alert: 'Penicillin',
      next: 'Today, 2:00 PM',
      last: 'May 12, 2024',
      provider: 'Dr. Smith',
      context: 'Crown Evaluation',
      balance: '$186.00',
      plan: 'Tooth #30 under review',
    },
    {
      initials: 'AM',
      name: 'Arthur Miller',
      meta: 'Age: 74 - ID: #PT-9012',
      status: 'Recall Overdue',
      alert: 'High Risk',
      next: 'Not Scheduled',
      last: 'Mar 02, 2024',
      provider: 'Dr. Varma',
      context: 'Hygiene',
      balance: '$0.00',
      plan: 'Recall outreach',
    },
    {
      initials: 'RK',
      name: 'Rebecca Kim',
      meta: 'Age: 28 - ID: #PT-1123',
      status: 'High Priority',
      alert: 'Latex Allergy',
      next: 'Tomorrow, 10:30 AM',
      last: 'May 01, 2024',
      provider: 'Dr. Smith',
      context: 'Follow-up',
      balance: '$420.00',
      plan: 'Treatment consult',
    },
  ],
  timeline: [
    {
      year: '2022',
      date: 'March 2022',
      title: 'Routine cleaning completed',
      summary: 'No major concerns documented during hygiene visit.',
      provider: 'Hyg. Kelly',
      type: 'Preventive hygiene',
      attachments: ['Clinical note'],
      tooth: null,
      category: 'Hygiene',
      icon: 'cleaning_services',
      link: 'View hygiene note',
    },
    {
      year: '2023',
      date: 'February 2023',
      title: 'Filling completed on tooth #18',
      summary: 'Existing chart entry updated after restorative treatment.',
      provider: 'Dr. Smith',
      type: 'Restorative treatment',
      attachments: ['Treatment note', 'Chart entry'],
      tooth: '#18',
      category: 'Treatment',
      icon: 'construction',
      link: 'Open treatment note',
    },
    {
      year: '2024',
      date: 'January 2024',
      title: 'Patient reported sensitivity near tooth #30',
      summary: 'Patient-reported symptom documented during exam.',
      provider: 'Dr. Smith',
      type: 'Patient concern',
      attachments: ['Clinical note', 'Communication'],
      tooth: '#30',
      category: 'Patient concern',
      icon: 'chat_bubble',
      link: 'Open clinical note',
    },
    {
      year: '2024',
      date: 'May 2024',
      title: 'Sensitivity mentioned again during hygiene visit',
      summary: 'Prior visit history suggests this area may be useful to review.',
      provider: 'Hyg. Kelly',
      type: 'Hygiene visit',
      attachments: ['Hygiene note', 'Imaging metadata'],
      tooth: '#30',
      category: 'Hygiene',
      icon: 'history',
      link: 'View hygiene note',
    },
    {
      year: 'Current',
      date: 'Current Visit',
      title: 'Crown evaluation and imaging review planned',
      summary: 'Treatment options are being considered. Treatment is not finalized.',
      provider: 'Dr. Smith',
      type: 'Crown evaluation',
      attachments: ['Imaging', 'Draft treatment options', 'Insurance estimate'],
      tooth: '#30',
      category: 'Imaging',
      icon: 'image_search',
      link: 'Review imaging',
    },
  ],
  imaging: [
    { title: 'Bitewing review', date: 'Jan 12, 2024', src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=420&q=80' },
    { title: 'Intraoral reference', date: 'May 12, 2024', src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=420&q=80' },
  ],
  copilotSources: [
    'Three clinical notes mentioning sensitivity',
    'A chart entry associated with tooth #30',
    'One previous imaging record',
    "Today's appointment type",
  ],
  analytics: [
    ['assignment', 'Unscheduled Treatment', '6 treatment plans', 'Estimated value: $18,400', 'Review patient follow-up list', 'Treatment Plans'],
    ['sync', 'Recall Opportunity', '8 patients overdue', '3 have responded to recent reminders', 'Open RecallFlow', 'RecallFlow'],
    ['event_busy', 'Cancellation Pattern', 'Tuesday afternoons show the highest cancellation rate', 'Pattern may reflect confirmation timing, not a guaranteed cause', 'Review confirmation workflow', 'Schedule'],
    ['payments', 'Insurance Delay', '4 claims older than 21 days', 'Additional documentation may speed review', 'Open ClaimAssist', 'ClaimAssist'],
  ],
};

const practiceCoachData = {
  rules: [
    'Sarah rule: if repeated sensitivity mentions, related tooth, today appointment, and imaging exist, surface connected-record review.',
    'Insurance rule: if authorization is pending, an attachment is missing, and appointment is near, surface documentation readiness.',
    'Schedule rule: if open chair time, matching recall duration, consent, and time preference exist, surface recall match.',
  ],
  assignments: ['Dr. Smith', 'Alex Morgan, Hygienist', 'Jordan Lee, Assistant', 'Front Desk Team', 'Insurance Team', 'Office Manager'],
  recommendations: {
    dentist: {
      title: "Review Before Today's Evaluation",
      priority: 'Clinical Review',
      category: 'Clinical Review',
      summary: 'Sarah Johnson has reported sensitivity near tooth #30 during three recorded visits. Treatment remains under consideration.',
      why: 'Reviewing connected records before the appointment may reduce time spent searching across the chart and support a more informed conversation.',
      impact: 'Clinical Review: related notes, imaging, and chart history may be useful during the 2:00 PM evaluation.',
      action: 'Review Patient Record',
      secondary: ['Open Tooth #30', 'Review Imaging', 'View Sources'],
      reviewer: 'Dr. Smith',
      safety: 'Clinical review required',
      status: 'New',
      timestamp: 'Updated 2 minutes ago',
      sources: ['Previous clinical notes', 'Existing chart entry', 'May imaging', 'Crown evaluation scheduled today', 'Insurance authorization pending'],
      categories: ['Clinical Notes', 'Patient Timeline', 'Dental Chart', 'Imaging', 'Appointment', 'Insurance'],
      lesson: 'Learn Patient Review',
    },
    hygienist: {
      title: 'Periodontal Update Opportunity',
      priority: 'Medium',
      category: 'Clinical Review',
      summary: 'Five hygiene patients scheduled today do not have a recent periodontal chart entry in the prototype data.',
      why: 'An updated record may support continuity and help the team identify what requires dentist review.',
      impact: 'Documentation Quality: preventive care notes and handoff context may be easier to review later.',
      action: "Review Today's Hygiene Patients",
      secondary: ['View Schedule', 'Start Tutorial', 'Dismiss'],
      reviewer: 'Alex Morgan, Hygienist',
      safety: 'Workflow guidance',
      status: 'New',
      timestamp: 'Updated 6 minutes ago',
      sources: ['Hygiene schedule', 'Periodontal chart recency', 'Recall status', 'Clinical handoff queue'],
      categories: ['Schedule', 'Patient Timeline', 'Clinical Notes'],
      lesson: 'Learn Hygiene Workflow',
    },
    assistant: {
      title: 'Appointment Preparation',
      priority: 'High',
      category: 'Operations',
      summary: "Sarah Johnson's 2:00 PM crown evaluation has related imaging and a recorded penicillin allergy.",
      why: 'Keeping the correct chart, imaging, and recorded alerts easy to access may support a smoother handoff.',
      impact: 'Appointment Readiness: room flow and documentation support could be affected if records are hard to find.',
      action: 'Open Appointment Preparation',
      secondary: ['Review Imaging', 'Assign', 'Dismiss'],
      reviewer: 'Jordan Lee, Assistant',
      safety: 'Administrative review required',
      status: 'New',
      timestamp: 'Updated 4 minutes ago',
      sources: ['Appointment type', 'Imaging records', 'Recorded medical alerts', 'Operatory assignment'],
      categories: ['Appointment', 'Imaging', 'Medical Alert'],
      lesson: 'Learn Medical Alert Workflow',
    },
    'front-desk': {
      title: 'Patient Forms Incomplete',
      priority: 'Medium',
      category: 'Patient Communication',
      summary: 'The first appointment tomorrow has not completed the required online forms in the seeded demo data.',
      why: 'Incomplete forms may delay check-in and reduce available appointment time.',
      impact: 'Patient Experience: check-in may take longer if the forms are completed at arrival.',
      action: 'Send Form Reminder',
      secondary: ['Call Patient', 'Open Appointment', 'Dismiss'],
      reviewer: 'Front Desk Team',
      safety: 'Communication preferences should be reviewed',
      status: 'New',
      timestamp: 'Updated 12 minutes ago',
      sources: ['Tomorrow schedule', 'Forms queue', 'Communication preferences', 'Check-in readiness'],
      categories: ['Schedule', 'Patient Communication', 'Forms'],
      lesson: 'Learn Patient Communication',
    },
    manager: {
      title: 'Open Chair Opportunity',
      priority: 'Medium',
      category: 'Operations',
      summary: 'A 45-minute opening remains available at 3:30 PM. Three recall patients have previously requested afternoon appointments.',
      why: 'Filling the opening may improve schedule utilization while helping an overdue patient return to care.',
      impact: 'Schedule Utilization: the opening could be matched to recall patients with consent and compatible duration.',
      action: 'Review Matching Recall Patients',
      secondary: ['Open RecallFlow', 'Assign', 'Snooze'],
      reviewer: 'Office Manager',
      safety: 'Operational recommendation',
      status: 'New',
      timestamp: 'Updated 14 minutes ago',
      sources: ['Open schedule block', 'Recall preference', 'Appointment-duration match', 'Communication consent status'],
      categories: ['Schedule', 'Recall', 'Operations', 'Communication'],
      lesson: 'Learn RecallFlow',
    },
    insurance: {
      title: 'Authorization Documentation Incomplete',
      priority: 'High',
      category: 'Insurance',
      summary: "Sarah Johnson's crown evaluation has one supporting attachment still missing.",
      why: 'Insurance review and patient cost discussions may be delayed if documentation remains incomplete.',
      impact: 'Insurance Processing: patient cost expectations may remain uncertain until reviewed by the practice team.',
      action: 'Review ClaimAssist',
      secondary: ['View Missing Item', 'Open Patient Record', 'Assign Follow-Up'],
      reviewer: 'Insurance Team',
      safety: 'Insurance estimates are not guarantees of payment.',
      status: 'New',
      timestamp: 'Updated 7 minutes ago',
      sources: ['Pending authorization', 'Missing attachment checklist', 'Treatment estimate placeholder', 'Appointment timing'],
      categories: ['Insurance', 'Appointment', 'Documentation'],
      lesson: 'Learn ClaimAssist',
    },
    'new-team': {
      title: 'Suggested Next Step',
      priority: 'Informational',
      category: 'Learning',
      summary: 'You are viewing the patient workspace. Start with identity, alerts, appointment context, and recent timeline activity.',
      why: 'This sequence helps new team members orient themselves before opening deeper clinical details.',
      impact: 'Staff Workflow: following a consistent review order may reduce confusion during handoffs.',
      action: 'Show Me How',
      secondary: ['Start Tutorial', 'Open Academy', 'Dismiss'],
      reviewer: 'New Team Member',
      safety: 'Product tutorial',
      status: 'New',
      timestamp: 'Updated now',
      sources: ['Current page', 'Selected role', 'DentOS Academy path'],
      categories: ['Product Tutorial', 'Workflow Guidance'],
      lesson: 'Learn Patient Review',
    },
    general: {
      title: 'Review Today’s Connected Priorities',
      priority: 'Medium',
      category: 'Operations',
      summary: 'DentOS noticed a patient review, insurance documentation item, and recall opportunity connected to today’s schedule.',
      why: 'Seeing these together helps the team choose a safe starting point without searching every module.',
      impact: 'Staff Workflow: the day may run more smoothly when review, documentation, and outreach are sequenced.',
      action: 'View Full Brief',
      secondary: ['Review Schedule', 'Open Coach Center', 'Dismiss'],
      reviewer: 'Dental Team',
      safety: 'Human review required',
      status: 'New',
      timestamp: 'Updated 2 minutes ago',
      sources: ['Today schedule', 'Patient timeline', 'Claim queue', 'RecallFlow'],
      categories: ['Schedule', 'Clinical Review', 'Insurance', 'Recall'],
      lesson: 'Learn Dashboard Basics',
    },
  },
  connectedRecords: {
    nodes: [
      ['sarah', 'Sarah Johnson', 'Recorded', 'Patient'],
      ['tooth30', 'Tooth #30', 'Under Review', 'Dental Chart'],
      ['sensitivity', 'Reported Sensitivity', 'Patient Reported', 'Patient Timeline'],
      ['imaging', 'May Imaging', 'Recorded', 'Imaging'],
      ['evaluation', 'Crown Evaluation', 'Scheduled', 'Appointment'],
      ['notes', 'Clinical Notes', 'Recorded', 'Clinical Notes'],
      ['insurance', 'Insurance Authorization', 'Pending', 'Insurance'],
      ['summary', 'Take-Home Summary', 'Draft', 'Patient Portal'],
    ],
    edges: [
      ['Sarah Johnson', 'related to', 'Reported Sensitivity'],
      ['Reported Sensitivity', 'associated with', 'Tooth #30'],
      ['Tooth #30', 'related to', 'May Imaging'],
      ['Tooth #30', 'scheduled for', 'Crown Evaluation'],
      ['Clinical Notes', 'mention', 'Reported Sensitivity'],
      ['Crown Evaluation', 'associated with', 'Insurance Authorization'],
      ['Crown Evaluation', 'based on available records', 'Take-Home Summary'],
    ],
  },
};

const learningData = {
  roles: [
    ['dentist', 'Dentist', 'Patient review, imaging, SmileLens, treatment communication, Copilot review.'],
    ['hygienist', 'Dental Hygienist', 'Hygiene workflow, patient education, timeline updates, recall preparation.'],
    ['assistant', 'Dental Assistant', 'Room preparation, imaging support, chart updates, clinical handoffs.'],
    ['front-desk', 'Front Desk', 'Scheduling, check-in, confirmations, RecallFlow, forms, balances.'],
    ['manager', 'Office Manager', 'InsightHub, production, utilization, claims, operational opportunities.'],
    ['insurance', 'Insurance Coordinator', 'ClaimAssist, authorizations, documentation, estimates, follow-up.'],
    ['new-team', 'New Team Member', 'Navigation, patient search, terminology, common workflows.'],
    ['general', 'General Product Tour', 'A balanced overview across core DentOS modules.'],
  ],
  primaryRoles: ['dentist', 'hygienist', 'assistant', 'front-desk', 'manager', 'insurance'],
  moreRoles: ['new-team', 'general'],
  roleIcons: {
    dentist: 'dentistry',
    hygienist: 'health_and_safety',
    assistant: 'clinical_notes',
    'front-desk': 'event_available',
    manager: 'monitoring',
    insurance: 'payments',
    'new-team': 'person_add',
    general: 'explore',
  },
  rolePreview: {
    dentist: ['Clinical concerns', 'Medical alerts', 'Imaging review', 'Tooth #30 workflow', 'SmileLens approval', 'Copilot source review'],
    hygienist: ['Hygiene schedule', 'Medical updates', 'Periodontal context', 'Patient education', 'Recall preparation', 'Clinical notes'],
    assistant: ['Room preparation', 'Imaging support', 'Procedure details', 'Chart updates', 'Documentation tasks', 'Patient handoffs'],
    'front-desk': ['Scheduling', 'Patient check-in', 'Appointment confirmation', 'RecallFlow', 'Forms', 'Balances'],
    manager: ['Production', 'Schedule utilization', 'Recall performance', 'Claim delays', 'Patient flow', 'Operational risks'],
    insurance: ['ClaimAssist', 'Authorizations', 'Attachments', 'Insurance estimates', 'Missing information', 'Aging claims'],
    'new-team': ['Navigation', 'Patient search', 'Dental terms', 'Help Center', 'Safety labels', 'Escalation guidance'],
    general: ['Dashboard', 'Patient workspace', 'Timeline', 'SmileLens', 'Copilot', 'InsightHub'],
  },
  roleActions: {
    dentist: ['Review a Clinical Alert', 'Open Sarah Johnson', 'Review Tooth #30'],
    hygienist: ['Review Hygiene Patients', 'Open Sarah Johnson', 'Prepare Patient Education'],
    assistant: ['Review Room Prep', 'Open Imaging Support', 'Add a Clinical Note'],
    'front-desk': ["Review Today's Schedule", 'Confirm an Appointment', 'Open RecallFlow'],
    manager: ['Open InsightHub', 'Review Schedule Utilization', 'Review Aging Claims'],
    insurance: ['Open ClaimAssist', 'Review Missing Documentation', 'Review Pending Authorization'],
    'new-team': ['Open DentOS Academy', 'Search Help', 'Review Patient Workspace'],
    general: ['Continue Product Tour', 'Open Sarah Johnson', 'Explore DentOS Academy'],
  },
  roleCopy: {
    dentist: {
      dashboard: 'Review patients with clinical concerns, medical alerts, imaging, or treatment decisions that may require your attention.',
      profile: 'Start with identity, alerts, timeline, tooth context, and source-reviewed Copilot summaries before discussing treatment options.',
      chart: 'Use the selected tooth workspace to connect chart entries, imaging, symptoms, and treatment considerations under clinician review.',
      smilelens: 'Use SmileLens to prepare a patient-friendly explanation after the clinical story and options have been reviewed.',
    },
    hygienist: {
      dashboard: 'Review hygiene patients, medical updates, periodontal information, overdue recalls, and education opportunities.',
      profile: 'Use the timeline to find hygiene history, patient-reported concerns, and education opportunities before handoff.',
      chart: 'Review tooth context and notes that may affect hygiene education or escalation to the dentist.',
      smilelens: 'Use patient-friendly visuals to support preventive education and clarify what the dentist may review.',
    },
    assistant: {
      dashboard: 'Review room-preparation needs, imaging, procedure details, medical alerts, and documentation tasks.',
      profile: 'Confirm patient details, alerts, imaging needs, and handoff notes before the clinical visit begins.',
      chart: 'Use the tooth panel to keep imaging, chart status, and note-taking support connected.',
      smilelens: 'Prepare visual materials and draft summaries for clinician review before patient sharing.',
    },
    'front-desk': {
      dashboard: 'Review confirmation status, incomplete forms, balances, open chair time, and patients who may require outreach.',
      profile: 'Use contact, insurance, next-visit, communication, and balance details to support patient flow.',
      chart: 'Clinical chart details stay visible for context, but front desk workflows should route clinical questions to the care team.',
      smilelens: 'Use approved patient-friendly summaries to support follow-up communication without adding clinical conclusions.',
    },
    manager: {
      dashboard: 'Review production, schedule utilization, recall opportunities, claim delays, and workflow issues affecting the practice.',
      profile: 'Use the patient story to understand how clinical, administrative, and communication workflows connect.',
      chart: 'Review how selected-tooth context supports operational readiness without replacing clinical judgment.',
      smilelens: 'Use SmileLens as a communication workflow that may support treatment acceptance after clinician review.',
    },
    insurance: {
      dashboard: 'Review pending authorizations, missing documentation, claim age, insurance estimates, and follow-up requirements.',
      profile: 'Use insurance, treatment status, timeline records, and draft documentation cues to prepare review-ready claim support.',
      chart: 'Look for chart entries, imaging references, and treatment status that may support documentation after review.',
      smilelens: 'Use treatment concepts and estimates as placeholders that require practice review before sharing.',
    },
    'new-team': {
      dashboard: 'Learn where daily priorities, patients, risks, opportunities, and help resources live.',
      profile: 'Learn how DentOS organizes one patient story across identity, timeline, alerts, chart, and education tools.',
      chart: 'Learn how a selected tooth connects related records without creating a diagnosis.',
      smilelens: 'Learn how clinical concepts can be translated into patient-friendly language after review.',
    },
    general: {
      dashboard: 'Use the dashboard to understand what needs attention first across the practice.',
      profile: 'Use the patient workspace to understand Sarah Johnson’s story in one connected view.',
      chart: 'Use the tooth workspace to see how DentOS connects records, imaging, and actions.',
      smilelens: 'Use SmileLens to see how DentOS supports calm patient communication.',
    },
  },
  learningPaths: {
    dentist: ['Dashboard', 'Patient Workspace', 'Medical Alerts', 'Timeline', 'Tooth Workspace', 'Imaging', 'DentOS Copilot', 'SmileLens'],
    'front-desk': ['Dashboard', 'Schedule', 'Check-In', 'Patient Communication', 'RecallFlow', 'Forms and Balances', 'Help Center'],
    manager: ['Dashboard', 'InsightHub', 'Schedule Utilization', 'Recall Performance', 'Claim Delays', 'Operational Opportunities'],
    insurance: ['Dashboard', 'ClaimAssist', 'Authorizations', 'Required Attachments', 'Insurance Estimates', 'Follow-Up'],
    general: ['Welcome to DentOS', 'Dashboard Basics', 'Finding a Patient', 'Reviewing a Patient', 'Patient Timeline', 'Dental Chart and Tooth Selection', 'DentOS Copilot', 'SmileLens', 'ClaimAssist', 'RecallFlow', 'InsightHub', 'Patient Portal'],
  },
  dentalContext: {
    Sensitivity: 'Repeated sensitivity does not establish a diagnosis. It is a patient-reported symptom that may prompt a dentist to review examination findings, history, and imaging.',
    'Tooth #30': 'Tooth #30 is the lower-right first permanent molar in the Universal Numbering System.',
    Crown: 'A crown is a restoration that covers the visible portion of a tooth. Whether a crown is appropriate depends on clinical evaluation.',
    'Medical Alert': "Recorded medical alerts should be verified according to the dental practice's clinical workflow before treatment.",
    'Copilot Safety': 'Copilot does not diagnose Sarah or decide whether a crown is appropriate. It summarizes available records for review.',
  },
  completion: {
    dashboard: ['Review daily priorities', 'Identify schedule risks', 'Find practice opportunities', 'Open DentOS Copilot', 'Continue into patient review'],
    profile: ['Review patient identity and alerts', 'Scan Sarah Johnson’s timeline', 'Find tooth #30 context', 'Use patient-friendly explanation tools'],
    chart: ['Select tooth #30', 'Review existing chart context', 'Open imaging and notes', 'Keep treatment under consideration'],
    smilelens: ['Switch between clinician and patient views', 'Compare treatment concepts', 'Keep summaries editable', 'Generate take-home education after review'],
    copilot: ['Review Copilot sources', 'Understand confidence labels', 'Keep AI documentation in draft', 'Approve, edit, or dismiss content'],
  },
  badges: ['DentOS Basics', 'Patient Workspace', 'Scheduling Essentials', 'SmileLens Guide', 'ClaimAssist Basics', 'RecallFlow Ready', 'Copilot Reviewer'],
  progress: { completedLessons: 6, totalLessons: 10, completedTutorials: 4, currentPath: 'Front Desk Learning Path', recentLesson: 'Tooth #30 selected-tooth workflow' },
  tutorials: {
    dashboard: [
      ['Daily Brief', '[data-tour="daily-brief"]', 'This is your DentOS Copilot Daily Brief. It summarizes actionable practice priorities using available schedule and workflow information.'],
      ["Today's Patients", '[data-tour="todays-patients"]', 'Review upcoming patients, confirmation status, visit types, and relevant alerts.'],
      ['Risks', '[data-tour="timeline"]', 'This area identifies possible workflow issues such as missing authorizations, cancellations, incomplete forms, or medical alerts.'],
      ['Opportunities', '[data-tour="insighthub"]', 'Review open appointment time, overdue recalls, incomplete treatment follow-up, and other practice opportunities.'],
      ['Practice Health', '[data-tour="practice-health"]', 'These metrics summarize production, scheduling, claims, and patient activity.'],
      ['Copilot Review', '[data-tour="daily-brief"]', 'DentOS Copilot supports staff with summaries and draft actions. Final decisions remain with the dental team.'],
    ],
    profile: [
      ['Patient Header', '[data-tour="patient-header"]', 'Review the patient identity, provider, insurance, next appointment, and communication actions.'],
      ['Medical Alerts', '[data-tour="medical-alerts"]', 'Important medical information should be reviewed before treatment. DentOS displays recorded alerts but does not replace clinical verification.'],
      ['Smile Score', '[data-tour="smile-score"]', 'This is a communication and engagement indicator within the prototype. It is not a medical diagnosis.'],
      ['Timeline', '[data-tour="timeline"]', 'The timeline combines visits, reported concerns, imaging, treatment, communication, and insurance events.'],
      ['Tooth #30', '[data-tour="dental-chart"]', 'Select a tooth to review related chart entries, history, imaging, symptoms, and treatment considerations.'],
      ['DentOS Copilot', '[data-tour="copilot"]', 'Copilot summarizes information already present in the record and provides links to supporting sources.'],
      ['Patient View', '[data-tour="patient-view"]', 'Switch to patient-friendly language to support treatment conversations.'],
      ['Take-Home Summary', '[data-tour="patient-view"]', 'Generate an editable patient summary before sharing it through the patient portal.'],
    ],
    chart: [
      ['Tooth Workspace', '[data-tour="tooth-workspace"]', 'Tooth #30 remains visible while chart status, imaging, notes, history, and treatment considerations stay connected.'],
      ['Visualization', '[data-tour="tooth-visualization"]', 'Use the visualization to orient clinical and patient conversations. It is a communication layer, not a diagnosis.'],
      ['Selected-Tooth Panel', '[data-tour="selected-tooth"]', 'Review existing chart entries, symptoms, imaging, and treatment status before taking action.'],
      ['Review Controls', '[data-tour="selected-tooth"]', 'Actions like notes, comparison, SmileLens, and monitoring remain under staff control.'],
    ],
    smilelens: [
      ['Large Tooth View', '[data-tour="smilelens-visual"]', 'SmileLens helps explain an area under review using calm visuals and editable patient language.'],
      ['Treatment Comparison', '[data-tour="treatment-comparison"]', 'Compare treatment concepts visually. Options should be reviewed and customized by the dentist before presentation.'],
      ['Education Mode', '[data-tour="education-mode"]', 'Training View explains how to present concepts, simplify terms, and keep estimates clear.'],
      ['Take-Home Summary', '[data-tour="smilelens-actions"]', 'Generate or email an editable patient summary only after review.'],
    ],
    copilot: [
      ['How Copilot Works', '[data-tour="copilot"]', 'Copilot summarizes available information. It does not diagnose, approve treatment, or submit final claims autonomously.'],
      ['Sources', '[data-tour="copilot"]', 'Sources should be reviewed. Confidence reflects available support, not medical certainty.'],
      ['Draft Control', '[data-tour="copilot"]', 'AI-generated documentation remains a draft until edited and approved by an authorized user.'],
    ],
    analytics: [
      ['Insight Stories', '[data-tour="insighthub"]', 'InsightHub turns practice data into evidence, suggested action, and expected outcome.'],
      ['Operational Follow-up', '[data-tour="insighthub"]', 'Each insight links back to the relevant workflow so the team knows what to do next.'],
    ],
    patients: [
      ['RecallFlow', '[data-tour="recallflow"]', 'RecallFlow helps staff review due patients, communication status, and follow-up actions while respecting preferences.'],
      ['Patient List', '[data-tour="patient-list"]', 'Use status, visit context, and alerts to decide who needs attention.'],
    ],
    portal: [
      ['Patient Portal', '[data-tour="patient-portal"]', 'The portal preview shows editable take-home education and next steps before sharing with the patient.'],
    ],
    academy: [
      ['Learning Path', '[data-tour="learning-path"]', 'DentOS Academy organizes role-based learning, product tutorials, and dental fundamentals.'],
      ['Dental Terms', '[data-tour="dental-fundamentals"]', 'Search plain-language dental terminology without leaving the DentOS visual system.'],
      ['Treatment Library', '[data-tour="treatment-library"]', 'Review patient-friendly treatment education with careful language and workflow context.'],
    ],
  },
  terms: [
    ['Enamel', 'The hard outer surface of a tooth.', 'Staff context: often referenced when discussing wear, chips, sensitivity, or restorations.', 'Patient explanation: enamel protects the tooth, like a strong outer shell.', 'Dental Chart, SmileLens'],
    ['Dentin', 'The layer beneath enamel.', 'Staff context: may be discussed when sensitivity is reported or a restoration is reviewed.', 'Patient explanation: dentin can feel sensitive when exposed or irritated.', 'SmileLens, Patient Timeline'],
    ['Pulp', 'The soft inner tooth area containing nerves and blood vessels.', 'Staff context: referenced in education around symptoms and treatment conversations.', 'Patient explanation: the center of the tooth can be sensitive and is reviewed by your dentist.', 'Tooth Workspace'],
    ['Crown', 'The visible part of a tooth or a restoration that covers part of a tooth.', 'Staff context: a crown may be discussed after clinical evaluation.', 'Patient explanation: a crown is like a protective cover your dentist may consider.', 'SmileLens, Treatment Library'],
    ['Sensitivity', 'A patient-reported feeling such as discomfort to cold, pressure, or sweets.', 'Staff context: document as reported and connect it to clinical review.', 'Patient explanation: sensitivity is a signal your dentist may want to evaluate.', 'Patient Workspace'],
    ['Restoration', 'A dental repair such as a filling or crown.', 'Staff context: review existing restorations when evaluating a tooth.', 'Patient explanation: a restoration is previous dental work used to repair or protect a tooth.', 'Dental Chart'],
    ['Occlusion', 'How upper and lower teeth meet when biting.', 'Staff context: may be relevant to comfort, wear, and restoration planning.', 'Patient explanation: this means how your bite comes together.', 'SmileLens'],
  ],
  treatments: [
    ['Dental filling', 'A restoration often used to repair a small area of tooth structure.', 'Usually one visit', 'Your dentist may discuss a filling after evaluating the tooth. Recovery varies by patient.', 'Related: chart notes, SmileLens explanation, claim documentation.'],
    ['Crown', 'A protective restoration that may cover a tooth after evaluation.', 'Often two visits', 'A crown may be considered to protect a tooth long term. Treatment depends on clinical evaluation.', 'Related: SmileLens comparison, insurance estimate, ClaimAssist.'],
    ['Root canal', 'A treatment concept involving the inner part of a tooth.', 'Varies', 'Your dentist may discuss this when symptoms and records suggest more evaluation is needed.', 'Related: imaging references and patient education.'],
    ['Dental implant', 'A replacement option for a missing tooth area.', 'Multiple visits', 'Implant planning depends on clinical evaluation and patient-specific factors.', 'Related: treatment library and insurance documentation.'],
    ['Deep cleaning', 'A periodontal treatment concept for gum health.', 'Often staged', 'Your dental team may discuss this when gum measurements and records support it.', 'Related: hygiene notes and recall planning.'],
    ['Routine cleaning', 'Preventive hygiene care.', 'One visit', 'Routine cleaning supports ongoing oral health and recall workflows.', 'Related: RecallFlow and patient timeline.'],
  ],
  helpArticles: ['Start Guided Tour', 'Learn This Page', 'How DentOS Copilot Works', 'Tooth numbering basics', 'Claim narrative basics', 'RecallFlow communication preferences', 'Keyboard shortcuts', 'Restart Onboarding'],
};

const navItems = [
  ['dashboard', 'Dashboard', 'dashboard'],
  ['group', 'Patients', 'patients'],
  ['calendar_month', 'Schedule', 'dashboard'],
  ['dentistry', 'Clinical', 'chart'],
  ['image', 'Imaging', 'chart'],
  ['assignment', 'SmileLens', 'smilelens'],
  ['sync', 'RecallFlow', 'patients'],
  ['payments', 'ClaimAssist', 'dashboard'],
  ['analytics', 'InsightHub', 'analytics'],
  ['auto_awesome', 'DentOS Copilot', 'copilot'],
  ['school', 'DentOS Academy', 'academy'],
];

function Icon({ name, fill = false }) {
  return (
    <span className="material-symbols-outlined" aria-hidden="true" style={{ fontVariationSettings: fill ? "'FILL' 1" : undefined }}>
      {name}
    </span>
  );
}

function ScreenButton({ children, className = '', ...props }) {
  return <button className={className} type="button" {...props}>{children}</button>;
}

function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function ConfidenceBadge() {
  return <Badge tone="lavender">Confidence: Medium</Badge>;
}

function ReviewRequiredBadge() {
  return <Badge tone="warning">Clinician review required</Badge>;
}

function getRoleMeta(role) {
  const entry = learningData.roles.find(([id]) => id === role) || learningData.roles.find(([id]) => id === 'general');
  return { id: entry[0], title: entry[1], description: entry[2], icon: learningData.roleIcons[entry[0]] || 'school' };
}

function getRoleCopy(role, screen, fallback) {
  const normalized = screen === 'history' ? 'profile' : screen;
  return learningData.roleCopy[role]?.[normalized] || learningData.roleCopy.general?.[normalized] || fallback;
}

function getTutorialForScreen(screen, role = 'general') {
  const normalized = screen === 'history' ? 'profile' : screen;
  const baseSteps = learningData.tutorials[normalized] || learningData.tutorials.dashboard;
  return baseSteps.map(([title, selector, copy], index) => ({
    title,
    selector,
    copy: index === 0 ? getRoleCopy(role, normalized, copy) : copy,
    contentType: normalized === 'copilot' ? 'AI Safety Guidance' : title.includes('Insurance') ? 'Insurance Education' : 'Product Tutorial',
    dentalContext:
      title.includes('Tooth') ? 'Tooth #30'
        : title.includes('Medical') ? 'Medical Alert'
          : title.includes('Smile') || title.includes('Treatment') ? 'Crown'
            : title.includes('Copilot') || title.includes('Sources') ? 'Copilot Safety'
              : title.includes('Timeline') ? 'Sensitivity'
                : null,
  }));
}

function getPlacement(rect, tooltipWidth = 390, tooltipHeight = 320) {
  if (!rect || typeof window === 'undefined') return { style: {}, placement: 'center' };
  const margin = 18;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const spaces = {
    right: viewportWidth - (rect.left + rect.width) - margin,
    left: rect.left - margin,
    bottom: viewportHeight - (rect.top + rect.height) - margin,
    top: rect.top - margin,
  };
  const centeredLeft = Math.min(viewportWidth - tooltipWidth - margin, Math.max(margin, rect.left + rect.width / 2 - tooltipWidth / 2));
  if (spaces.right >= tooltipWidth) return { placement: 'right', style: { left: rect.left + rect.width + margin, top: Math.min(viewportHeight - tooltipHeight - margin, Math.max(margin, rect.top + rect.height / 2 - tooltipHeight / 2)) } };
  if (spaces.left >= tooltipWidth) return { placement: 'left', style: { left: rect.left - tooltipWidth - margin, top: Math.min(viewportHeight - tooltipHeight - margin, Math.max(margin, rect.top + rect.height / 2 - tooltipHeight / 2)) } };
  if (spaces.bottom >= tooltipHeight) return { placement: 'bottom', style: { left: centeredLeft, top: rect.top + rect.height + margin } };
  if (spaces.top >= tooltipHeight) return { placement: 'top', style: { left: centeredLeft, top: rect.top - tooltipHeight - margin } };
  return { placement: 'center', style: { left: Math.max(margin, (viewportWidth - tooltipWidth) / 2), top: Math.max(margin, (viewportHeight - tooltipHeight) / 2) } };
}

function RoleSelector({ role, setRole, compact = false }) {
  const renderRole = (id) => {
    const meta = getRoleMeta(id);
    const selected = role === id;
    return (
      <ScreenButton
        aria-label={`${meta.title}${selected ? ', selected' : ''}`}
        aria-selected={selected}
        className={selected ? 'active' : ''}
        key={id}
        onClick={() => setRole(id)}
        role="option"
      >
        <span className="role-icon"><Icon name={meta.icon} /></span>
        <strong>{meta.title}</strong>
        {!compact && <span>{meta.description}</span>}
        {selected && <em><Icon name="check" />Selected</em>}
      </ScreenButton>
    );
  };
  return (
    <section className={`role-selector ${compact ? 'compact' : ''}`} role="listbox" aria-label="Learning path roles">
      {learningData.primaryRoles.map(renderRole)}
      {!compact && (
        <details className="more-roles">
          <summary>More Learning Paths</summary>
          <div>{learningData.moreRoles.map(renderRole)}</div>
        </details>
      )}
    </section>
  );
}

function OnboardingModal({ open, role, setRole, onClose, startTour, setScreen }) {
  if (!open) return null;
  const selectedRole = getRoleMeta(role);
  const preview = learningData.rolePreview[role] || learningData.rolePreview.general;
  return (
    <section className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <article className="welcome-modal">
        <header className="welcome-header">
          <Badge tone="aqua">First-time onboarding</Badge>
          <h1 id="welcome-title">Welcome to DentOS</h1>
          <p>Choose your role so we can personalize your learning experience.</p>
        </header>
        <div className="welcome-grid">
          <div>
            <h2>Role Selection</h2>
            <RoleSelector role={role} setRole={setRole} />
          </div>
          <aside className="role-preview" aria-live="polite">
            <small>Selected learning path</small>
            <h2><Icon name={selectedRole.icon} />{selectedRole.title}</h2>
            <p>You will learn:</p>
            <ul>{preview.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        </div>
        <div className="modal-actions">
          <ScreenButton onClick={() => { setScreen('dashboard'); onClose(); startTour('dashboard'); }}>Start Guided Tour</ScreenButton>
          <ScreenButton onClick={onClose}>Explore on My Own</ScreenButton>
          <ScreenButton className="text-link" onClick={() => { setScreen('academy'); onClose(); }}>Watch Product Overview</ScreenButton>
          <ScreenButton className="text-link" onClick={onClose}>Skip for Now</ScreenButton>
        </div>
      </article>
    </section>
  );
}

function TutorialLauncher({ screen, startTour }) {
  return (
    <ScreenButton className="learn-page" onClick={() => startTour(screen)}>
      <Icon name="school" />Learn This Page
    </ScreenButton>
  );
}

function GuidedTour({ activeTour, step, setStep, closeTour, role = 'general' }) {
  const [rect, setRect] = useState(null);
  const [showContext, setShowContext] = useState(false);
  const [completed, setCompleted] = useState(false);
  const steps = useMemo(() => activeTour ? getTutorialForScreen(activeTour, role) : [], [activeTour, role]);
  const current = steps[step];
  useEffect(() => {
    if (!current) return undefined;
    const update = () => {
      const target = document.querySelector(current.selector);
      if (!target) {
        setRect(null);
        return;
      }
      const bounds = target.getBoundingClientRect();
      setRect({ top: bounds.top, left: bounds.left, width: bounds.width, height: bounds.height });
      target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [current?.selector]);
  useEffect(() => {
    setShowContext(false);
    setCompleted(false);
  }, [activeTour, step]);
  useEffect(() => {
    if (!activeTour) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') closeTour();
      if (event.key === 'ArrowRight') setStep((value) => Math.min(value + 1, steps.length - 1));
      if (event.key === 'ArrowLeft') setStep((value) => Math.max(value - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTour, closeTour, setStep, steps.length]);
  if (!activeTour || !current) return null;
  const complete = step === steps.length - 1;
  const roleMeta = getRoleMeta(role);
  const lessonName = activeTour === 'profile' ? 'Reviewing a Patient' : `${activeTour[0].toUpperCase()}${activeTour.slice(1)} Basics`;
  const remaining = Math.max(0, steps.length - step - 1);
  const progress = ((step + 1) / steps.length) * 100;
  const placement = getPlacement(rect);
  const completionItems = learningData.completion[activeTour] || ['Understand the module purpose', 'Find key actions', 'Know where review is required'];
  const roleActions = learningData.roleActions[role] || learningData.roleActions.general;
  const finishTour = () => {
    const stored = JSON.parse(localStorage.getItem('dentos-tutorial-completions') || '{}');
    localStorage.setItem('dentos-tutorial-completions', JSON.stringify({ ...stored, [activeTour]: true }));
    setCompleted(true);
  };
  if (completed) {
    return (
      <section className="tour-layer" aria-label="Guided tutorial completion">
        <article className="tour-tooltip completion" role="dialog" aria-modal="false" style={placement.style} data-placement={placement.placement}>
          <Badge tone="aqua">Lesson complete</Badge>
          <h2>{lessonName} Complete</h2>
          <p>You now know how to use this module in the {roleMeta.title} learning path.</p>
          <ul>{completionItems.map((item) => <li key={item}>{item}</li>)}</ul>
          <small>Recommended next actions</small>
          <div className="next-actions">{roleActions.slice(0, 3).map((action) => <Badge tone="lavender" key={action}>{action}</Badge>)}</div>
          <div className="tour-actions">
            <ScreenButton onClick={closeTour}>Continue to Recommended Lesson</ScreenButton>
            <ScreenButton onClick={closeTour}>Return to Dashboard</ScreenButton>
            <ScreenButton onClick={() => { setCompleted(false); setStep(0); }}>Review Lesson</ScreenButton>
            <ScreenButton onClick={closeTour}>Explore on My Own</ScreenButton>
          </div>
        </article>
      </section>
    );
  }
  return (
    <section className="tour-layer" aria-label="Guided tutorial">
      {rect && <div className="tour-highlight" style={{ top: rect.top - 8, left: rect.left - 8, width: rect.width + 16, height: rect.height + 16 }} />}
      <article className="tour-tooltip" role="dialog" aria-modal="false" style={placement.style} data-placement={placement.placement}>
        <div className="tour-header">
          <small>{lessonName}</small>
          <strong>Step {step + 1} of {steps.length}</strong>
          <span>{remaining === 1 ? '1 step remaining' : `${remaining} steps remaining`}</span>
          <div className="tour-progress" aria-label={`${Math.round(progress)} percent complete`}><i style={{ width: `${progress}%` }} /></div>
        </div>
        <Badge tone={current.contentType === 'AI Safety Guidance' ? 'warning' : 'aqua'}>{current.contentType}</Badge>
        <h2>{current.title}</h2>
        <p>{current.copy}</p>
        {current.dentalContext && (
          <div className="dental-context">
            <ScreenButton onClick={() => setShowContext(!showContext)}>{showContext ? 'Hide Dental Context' : 'Show Dental Context'}</ScreenButton>
            {showContext && <p><strong>Dental Context:</strong> {learningData.dentalContext[current.dentalContext]}</p>}
          </div>
        )}
        {complete && <strong>You are ready to use this DentOS module.</strong>}
        <div className="tour-actions">
          <ScreenButton onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Previous</ScreenButton>
          <ScreenButton onClick={() => complete ? finishTour() : setStep(step + 1)}>{complete ? 'Finish' : 'Next'}</ScreenButton>
          <ScreenButton onClick={closeTour}>Skip Tour</ScreenButton>
          <ScreenButton onClick={closeTour} aria-label="Exit tutorial"><Icon name="close" /></ScreenButton>
        </div>
      </article>
    </section>
  );
}

function ContextualLearningPanel({ topic, closePanel }) {
  if (!topic) return null;
  const term = learningData.terms.find(([name]) => name === topic) || learningData.terms[4];
  return (
    <aside className="learning-panel" role="complementary" aria-label="Contextual learning panel">
      <div className="panel-title"><div><small>Contextual Learning</small><h2>{term[0]}</h2></div><ScreenButton onClick={closePanel} aria-label="Close contextual learning"><Icon name="close" /></ScreenButton></div>
      <p><strong>Simple definition:</strong> {term[1]}</p>
      <p><strong>Clinical context:</strong> {term[2]}</p>
      <p><strong>Patient-friendly explanation:</strong> {term[3]}</p>
      <div className="diagram-placeholder"><Icon name="dentistry" /><span>Diagram placeholder</span></div>
      <Badge tone="aqua">Relevant role: clinical team</Badge>
      <Badge tone="lavender">Related module: {term[4]}</Badge>
      <p className="learning-disclaimer">This educational content supports product training and patient communication. It does not replace clinical education, professional judgment, diagnosis, or treatment planning.</p>
    </aside>
  );
}

function ContextualHelpButton({ topic = 'Sensitivity', openLearning }) {
  return <ScreenButton className="context-help" onClick={() => openLearning(topic)}><Icon name="help" />What does this mean?</ScreenButton>;
}

function AIProvenancePanel({ sources = data.copilotSources }) {
  return (
    <details className="source-panel">
      <summary>Why this insight appeared</summary>
      <p>DentOS Copilot reviewed:</p>
      <ul>{sources.map((source) => <li key={source}>{source}</li>)}</ul>
    </details>
  );
}

function PatientViewToggle({ mode, setMode }) {
  return (
    <div className="segmented" role="tablist" aria-label="Clinical explanation mode">
      {['clinician', 'patient'].map((item) => (
        <ScreenButton
          aria-selected={mode === item}
          className={mode === item ? 'active' : ''}
          key={item}
          onClick={() => setMode(item)}
          role="tab"
        >
          {item === 'clinician' ? 'Clinician View' : 'Patient View'}
        </ScreenButton>
      ))}
    </div>
  );
}

function EducationModeToggle({ mode, setMode }) {
  return (
    <div className="segmented" role="tablist" aria-label="SmileLens education mode" data-tour="education-mode">
      {[
        ['clinician', 'Clinician View'],
        ['patient', 'Patient View'],
        ['training', 'Training View'],
      ].map(([id, label]) => (
        <ScreenButton aria-selected={mode === id} className={mode === id ? 'active' : ''} key={id} onClick={() => setMode(id)} role="tab">
          {label}
        </ScreenButton>
      ))}
    </div>
  );
}

function CopilotInsightCard({ compact = false, onOpenChart, onOpenTimeline }) {
  const [status, setStatus] = useState('AI-assisted observation');
  const [dismissed, setDismissed] = useState(false);
  const [stage, setStage] = useState(compact ? 5 : 0);
  useEffect(() => {
    if (compact || dismissed) return undefined;
    const timer = window.setInterval(() => setStage((value) => Math.min(value + 1, 5)), 850);
    return () => window.clearInterval(timer);
  }, [compact, dismissed]);
  if (dismissed) {
    return (
      <article className="copilot-card dismissed">
        <div><Icon name="auto_awesome" fill /><strong>DentOS Copilot Insight dismissed</strong></div>
        <ScreenButton onClick={() => setDismissed(false)}>Restore</ScreenButton>
      </article>
    );
  }
  return (
    <article className={`copilot-card ${compact ? 'compact' : ''}`} data-tour="copilot">
      <div className="copilot-head">
        <span className="round-icon thinking"><Icon name="hub" /></span>
        <div>
          <small>Powered by Nova Intelligence</small>
          <h2>DentOS Copilot Insight</h2>
          <em>{stage < 5 ? 'Reviewing available records...' : 'Ready for clinician review'}</em>
        </div>
        <div className="copilot-state"><Badge tone="aqua">{status}</Badge><ConfidenceBadge /><ReviewRequiredBadge /></div>
      </div>
      <div className="copilot-progress" aria-label="Copilot review progress"><i style={{ width: `${Math.max(18, stage * 20)}%` }} /></div>
      {stage >= 1 && <p className="observation">Sarah has reported sensitivity near tooth #30 during three recent visits. Previous imaging and clinical notes may be helpful during today's evaluation.</p>}
      {stage >= 2 && <section className="record-basis" aria-label="Based on available records">
        <strong>Based on available records</strong>
        <ul>
          {['Clinical notes', 'Prior visit history', 'Existing dental chart entries', 'Previous imaging metadata'].map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>}
      {stage >= 3 && <p className="safety-copy">Review recommended before clinical decision-making.</p>}
      {stage >= 4 && <AIProvenancePanel />}
      {stage >= 5 && <div className="copilot-actions">
        <ScreenButton onClick={onOpenChart}><Icon name="image_search" />Review Imaging</ScreenButton>
        <ScreenButton onClick={onOpenTimeline}><Icon name="timeline" />Open Timeline</ScreenButton>
        <ScreenButton onClick={() => setStatus('Patient-friendly version')}><Icon name="edit_note" />Create Patient Explanation</ScreenButton>
        <ScreenButton onClick={() => navigator.clipboard?.writeText('Sarah has reported sensitivity near tooth #30 during three recent visits.')}><Icon name="content_copy" />Copy</ScreenButton>
        <ScreenButton onClick={() => setStatus('Approved')}><Icon name="check_circle" />Approve</ScreenButton>
        <ScreenButton onClick={() => setStatus('Draft')}><Icon name="edit" />Edit</ScreenButton>
        <ScreenButton onClick={() => setDismissed(true)}><Icon name="close" />Dismiss</ScreenButton>
      </div>}
    </article>
  );
}

function LiveMetricCard({ metric }) {
  return (
    <article className="metric live-metric" data-tour="practice-health">
      <span className="tile-icon"><Icon name={metric.icon} fill={metric.icon === 'sync'} /></span>
      <small><i />{metric.status}</small>
      <p>{metric.label}</p>
      <strong>{metric.value}</strong>
      <span>{metric.detail}</span>
      <em>{metric.updated}</em>
    </article>
  );
}

function getCoachRecommendation(role = 'general') {
  return practiceCoachData.recommendations[role] || practiceCoachData.recommendations.general;
}

function DailyBrief({ setScreen, role = 'general' }) {
  const recommendation = getCoachRecommendation(role);
  const actions = [
    ['Review Today', 'dashboard'],
    ['Fill Open Time', 'dashboard'],
    ['Review Authorization', 'dashboard'],
    ['View Recall List', 'patients'],
    ['Open Copilot', 'copilot'],
  ];
  return (
    <article className="panel daily-brief" data-tour="daily-brief">
      <div className="panel-title">
        <div>
          <small>Powered by Nova Intelligence</small>
          <h2>Good Morning, Dr. Smith</h2>
        </div>
        <ReviewRequiredBadge />
      </div>
      <p>DentOS reviewed today’s schedule and available records.</p>
      <strong>Before the first appointment</strong>
      <ul>
        <li>{recommendation.summary}</li>
        <li>One patient has an important medical alert</li>
        <li>One authorization is missing an attachment</li>
        <li>Two recall patients may match an open afternoon appointment</li>
      </ul>
      <strong>Suggested starting point: {recommendation.action}</strong>
      <div className="action-row">{actions.map(([label, target]) => <ScreenButton key={label} onClick={() => setScreen(target)}>{label}</ScreenButton>)}</div>
      <em>Updated 2 minutes ago</em>
      <AIProvenancePanel sources={['Today\'s schedule', 'RecallFlow activity', 'Pending authorization queue', 'Medical alert flags']} />
    </article>
  );
}

function ExplainableRecommendationCard({ recommendation, setScreen, compact = false }) {
  const [status, setStatus] = useState(recommendation.status);
  const [snooze, setSnooze] = useState('');
  const [assignee, setAssignee] = useState(recommendation.reviewer);
  const [dismissReason, setDismissReason] = useState('');
  const target = recommendation.action.includes('Claim') ? 'dashboard'
    : recommendation.action.includes('Recall') ? 'patients'
      : recommendation.action.includes('Tooth') ? 'chart'
        : recommendation.action.includes('Patient') || recommendation.action.includes('Record') ? 'profile'
          : recommendation.action.includes('Tutorial') || recommendation.action.includes('How') ? 'academy'
            : 'dashboard';
  return (
    <article className={`panel coach-card ${compact ? 'compact' : ''}`} data-tour="practice-coach">
      <div className="coach-head">
        <span className="round-icon"><Icon name="support_agent" /></span>
        <div>
          <small>DentOS Practice Coach</small>
          <h2>{recommendation.title}</h2>
        </div>
        <div className="status-stack"><Badge tone={recommendation.priority === 'High' ? 'warning' : recommendation.priority === 'Clinical Review' ? 'lavender' : 'aqua'}>Priority: {recommendation.priority}</Badge><Badge>Status: {status}</Badge></div>
      </div>
      <p>{recommendation.summary}</p>
      <section className="coach-explain">
        <h3>Why this matters</h3>
        <p>{recommendation.why}</p>
        <h3>Possible impact</h3>
        <p>{recommendation.impact}</p>
      </section>
      <div className="coach-meta">
        <span><strong>Reviewer:</strong> {assignee}</span>
        <span><strong>{recommendation.safety}</strong></span>
        <span>{recommendation.timestamp}</span>
      </div>
      <details className="source-panel coach-source">
        <summary>Why am I seeing this?</summary>
        <p>DentOS surfaced this because these available records are connected:</p>
        <ul>{recommendation.sources.map((source) => <li key={source}>{source}</li>)}</ul>
        <strong>Source categories</strong>
        <div className="badge-row">{recommendation.categories.map((category) => <Badge tone="lavender" key={category}>{category}</Badge>)}</div>
        <div className="action-row"><ScreenButton>Open Source</ScreenButton><ScreenButton>View All Sources</ScreenButton></div>
      </details>
      <div className="coach-actions">
        <ScreenButton onClick={() => { setStatus('In Progress'); setScreen(target); }}>{recommendation.action}</ScreenButton>
        {recommendation.secondary.slice(0, 3).map((action) => <ScreenButton key={action} onClick={() => {
          if (action === 'Dismiss') setStatus('Dismissed');
          if (action === 'Snooze') setStatus('Snoozed');
          if (action === 'Assign') setStatus('Assigned');
          if (action.includes('Tooth')) setScreen('chart');
          if (action.includes('Imaging')) setScreen('chart');
          if (action.includes('Patient')) setScreen('profile');
          if (action.includes('Recall')) setScreen('patients');
          if (action.includes('Tutorial') || action.includes('Learn')) setScreen('academy');
        }}>{action}</ScreenButton>)}
        <ScreenButton onClick={() => setStatus('Reviewed')}>Mark Reviewed</ScreenButton>
      </div>
      <div className="coach-controls">
        <label>Snooze<select value={snooze} onChange={(event) => { setSnooze(event.target.value); if (event.target.value) setStatus('Snoozed'); }}><option value="">Choose time</option>{['Later Today', 'Tomorrow', 'Next Business Day', 'Custom Date'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Assign<select value={assignee} onChange={(event) => { setAssignee(event.target.value); setStatus('Assigned'); }}>{practiceCoachData.assignments.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Dismiss reason<select value={dismissReason} onChange={(event) => { setDismissReason(event.target.value); if (event.target.value) setStatus('Dismissed'); }}><option value="">Optional reason</option>{['Already handled', 'Not relevant', 'Duplicate', 'Incorrect data', 'Will review manually'].map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <ScreenButton className="learn-workflow" onClick={() => setScreen('academy')}><Icon name="school" />{recommendation.lesson}</ScreenButton>
    </article>
  );
}

function PracticeCoachPanel({ role = 'general', setScreen, compact = false }) {
  return <ExplainableRecommendationCard recommendation={getCoachRecommendation(role)} setScreen={setScreen} compact={compact} />;
}

function PracticeCoachActivityCenter({ role = 'general', setScreen }) {
  const [filter, setFilter] = useState('All');
  const items = Object.entries(practiceCoachData.recommendations).map(([itemRole, rec]) => ({ ...rec, role: getRoleMeta(itemRole).title }));
  const filtered = filter === 'All' ? items : items.filter((item) => item.category === filter || item.status === filter);
  return (
    <article className="panel coach-activity">
      <div className="panel-title"><div><small>DentOS Practice Coach</small><h2>Activity Center</h2></div><Badge tone="aqua">{getRoleMeta(role).title}</Badge></div>
      <div className="chips">{['All', 'Clinical Review', 'Scheduling', 'Insurance', 'Recall', 'Patient Communication', 'Operations', 'Completed'].map((item) => <ScreenButton className={filter === item ? 'selected' : ''} key={item} onClick={() => setFilter(item)}>{item}</ScreenButton>)}</div>
      <div className="coach-list">{filtered.map((item) => <section key={`${item.role}-${item.title}`}><div><strong>{item.title}</strong><span>{item.role} - {item.priority} - {item.timestamp}</span></div><Badge>{item.status}</Badge><ScreenButton onClick={() => setScreen(item.action.includes('Claim') ? 'dashboard' : item.action.includes('Recall') ? 'patients' : 'profile')}>{item.action}</ScreenButton></section>)}</div>
    </article>
  );
}

function ConnectedRecordView({ compact = false, setScreen }) {
  const [focus, setFocus] = useState('Tooth #30');
  const [filter, setFilter] = useState('All');
  const nodes = practiceCoachData.connectedRecords.nodes.filter(([, , status, category]) => filter === 'All' || status === filter || category === filter);
  return (
    <article className={`panel connected-record-view ${compact ? 'compact' : ''}`}>
      <div className="panel-title"><div><small>Connected Record View</small><h2>How These Records Relate</h2><p>Relationships show related records only. They do not imply causation or confirmation.</p></div><ScreenButton onClick={() => setScreen('profile')}>Return to Patient</ScreenButton></div>
      <div className="chips">{['All', 'Recorded', 'Patient Reported', 'Scheduled', 'Draft', 'Pending', 'Under Review'].map((item) => <ScreenButton className={filter === item ? 'selected' : ''} key={item} onClick={() => setFilter(item)}>{item}</ScreenButton>)}</div>
      <div className="record-graph" role="img" aria-label="Connected Record View showing Sarah Johnson, Tooth #30, reported sensitivity, imaging, evaluation, notes, insurance authorization, and take-home summary relationships.">
        {nodes.map(([id, label, status, category], index) => <ScreenButton className={focus === label ? 'active' : ''} key={id} onClick={() => setFocus(label)} style={{ '--x': `${18 + (index % 4) * 24}%`, '--y': `${18 + Math.floor(index / 4) * 34}%` }}><strong>{label}</strong><span>{status}</span><small>{category}</small></ScreenButton>)}
      </div>
      <ul className="record-list">{practiceCoachData.connectedRecords.edges.map(([from, relation, to]) => <li key={`${from}-${to}`}><strong>{from}</strong> {relation} <strong>{to}</strong></li>)}</ul>
      <div className="action-row"><ScreenButton onClick={() => setFocus('Tooth #30')}>Focus on selected tooth</ScreenButton><ScreenButton onClick={() => setFocus('Crown Evaluation')}>Focus on today’s visit</ScreenButton><ScreenButton>View related record</ScreenButton></div>
    </article>
  );
}

function PatientTimeline({ filter, setFilter, compact = false, replay = false }) {
  const [expanded, setExpanded] = useState(compact ? null : 'Current Visit');
  const [replayIndex, setReplayIndex] = useState(0);
  const filters = ['All activity', 'Clinical', 'Imaging', 'Treatment', 'Communications', 'Insurance'];
  const visible = data.timeline.filter((event) => {
    if (filter === 'All activity') return true;
    if (filter === 'Clinical') return ['Hygiene', 'Patient concern'].includes(event.category);
    if (filter === 'Communications') return event.category === 'Patient concern';
    return event.category === filter;
  });
  useEffect(() => {
    if (!replay) return undefined;
    setReplayIndex(0);
    const timer = window.setInterval(() => setReplayIndex((value) => (value + 1) % data.timeline.length), 3200);
    return () => window.clearInterval(timer);
  }, [replay]);
  return (
    <article className={`panel timeline-panel ${compact ? 'compact' : ''} ${replay ? 'clinical-replay' : ''}`} data-tour="timeline">
      <div className="panel-title">
        <div><h2>{replay ? 'Clinical Replay' : 'Patient Timeline'}</h2><p>{replay ? 'The patient story unfolds around tooth #30.' : `Chronological history for ${data.patient.name}`}</p></div>
        {compact && <ScreenButton className="text-action">View Full Timeline</ScreenButton>}
      </div>
      {!compact && (
        <div className="timeline-filters" role="tablist" aria-label="Timeline filters">
          {filters.map((item) => <ScreenButton className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item}</ScreenButton>)}
        </div>
      )}
      <ol className="timeline-list">
        {visible.slice(0, compact ? 3 : visible.length).map((event, index, list) => (
          <React.Fragment key={`${event.date}-${event.title}`}>
            {!compact && (index === 0 || event.year !== list[index - 1].year) && <li className="year-separator">{event.year}</li>}
            <TimelineEvent event={event} active={replay && index === replayIndex} expanded={expanded === event.date || (replay && index === replayIndex)} onToggle={() => setExpanded(expanded === event.date ? null : event.date)} />
          </React.Fragment>
        ))}
      </ol>
    </article>
  );
}

function TimelineEvent({ event, expanded, active = false, onToggle }) {
  return (
    <li className={`timeline-event ${expanded ? 'expanded' : ''} ${active ? 'active-replay' : ''}`}>
      <span className="timeline-icon"><Icon name={event.icon} /></span>
      <div>
        <ScreenButton className="timeline-main" onClick={onToggle} aria-expanded={expanded}>
          <time>{event.date}</time>
          <h3>{event.title}</h3>
          <Icon name={expanded ? 'expand_less' : 'expand_more'} />
        </ScreenButton>
        <p>{event.summary}</p>
        <footer><span>{event.provider}</span><Badge>{event.type}</Badge>{event.tooth && <Badge tone="aqua">Tooth {event.tooth}</Badge>}<Badge>{event.category}</Badge><a href="#" onClick={(eventClick) => eventClick.preventDefault()}>{event.link}</a></footer>
        {expanded && (
          <section className="timeline-details">
            <strong>Quick summary</strong>
            <p>{event.summary} Attachments are available for review before documentation or patient communication.</p>
            <div>{event.attachments.map((attachment) => <Badge tone="lavender" key={attachment}>{attachment}</Badge>)}</div>
          </section>
        )}
      </div>
    </li>
  );
}

function Sidebar({ screen, setScreen }) {
  return (
    <aside className="side-nav">
      <ScreenButton className="brand" onClick={() => setScreen('dashboard')}>
        <span className="brand-icon"><Icon name="dentistry" fill /></span>
        <span><strong>PTL DentOS</strong><small>Clinical Intelligence</small></span>
      </ScreenButton>
      <nav className="nav-list" aria-label="Primary navigation">
        {navItems.map(([icon, label, target]) => (
          <ScreenButton className={screen === target || (screen === 'profile' && target === 'patients') ? 'active' : ''} key={label} onClick={() => setScreen(target)}>
            <Icon name={icon} fill={screen === target} /><span>{label}</span>
          </ScreenButton>
        ))}
      </nav>
      <div className="side-card"><Icon name="verified" fill /><div><strong>Clinical Sync</strong><span><i /></span></div></div>
    </aside>
  );
}

function HelpMenu({ setScreen, startTour, restartOnboarding }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="notification-wrap">
      <ScreenButton aria-label="Help" onClick={() => setOpen(!open)}><Icon name="help" /></ScreenButton>
      {open && (
        <section className="help-menu">
          <h3>Help Center</h3>
          <label><Icon name="search" /><input placeholder="Search help, terms, treatments..." aria-label="Search help" /></label>
          {learningData.helpArticles.map((article) => (
            <ScreenButton key={article} onClick={() => {
              if (article === 'DentOS Academy') setScreen('academy');
              if (article === 'Start Guided Tour' || article === 'Learn This Page') startTour('dashboard');
              if (article === 'Restart Onboarding') restartOnboarding();
            }}>{article}</ScreenButton>
          ))}
          <ScreenButton onClick={() => setScreen('academy')}>DentOS Academy</ScreenButton>
        </section>
      )}
    </div>
  );
}

function TopBar({ setScreen, startDemo, startTour, restartOnboarding }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  return (
    <header className="top-bar">
      <label className="search-box">
        <Icon name="search" />
        <input aria-label="Search patients, charts, or clinical notes" placeholder="Search patients, charts, or clinical notes..." />
        <div className="search-suggestions" aria-label="Search suggestions">
          <strong>Suggestions</strong>
          <ScreenButton onClick={() => setScreen('profile')}>Sarah Johnson</ScreenButton>
          <ScreenButton onClick={() => setScreen('chart')}>Tooth #30</ScreenButton>
          <ScreenButton onClick={() => setScreen('patients')}>RecallFlow list</ScreenButton>
        </div>
      </label>
      <div className="top-actions">
        <div className="notification-wrap">
          <ScreenButton aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Icon name="notifications" /></ScreenButton>
          {notificationsOpen && <section className="notification-center"><h3>Notifications</h3><p>Sarah Johnson checked in for crown evaluation prep.</p><p>ClaimAssist needs one attachment reviewed.</p></section>}
        </div>
        <HelpMenu setScreen={setScreen} startTour={startTour} restartOnboarding={restartOnboarding} />
        <ScreenButton className="demo-pill" onClick={startDemo}><Icon name="play_circle" />Presentation Demo</ScreenButton>
        <ScreenButton className="primary-pill" onClick={() => setScreen('patients')}><Icon name="add" />Add New Patient</ScreenButton>
        <div className="user"><span><strong>Dr. Smith</strong><small>Lead Clinician</small></span><img alt="Dr. Smith" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=160&q=80" /></div>
      </div>
    </header>
  );
}

function MobileNav({ screen, setScreen }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {[
        ['calendar_today', 'Schedule', 'dashboard'],
        ['person', 'Patients', 'patients'],
        ['query_stats', 'InsightHub', 'analytics'],
        ['auto_awesome', 'Copilot', 'copilot'],
      ].map(([icon, label, target]) => (
        <ScreenButton className={screen === target ? 'active' : ''} key={label} onClick={() => setScreen(target)}>
          <Icon name={icon} fill={screen === target} /><span>{label}</span>
        </ScreenButton>
      ))}
    </nav>
  );
}

function PresentationDemoControls({ active, step, setStep, exitDemo, setScreen, setProfileTab, startTour, role, setRole }) {
  if (!active) return null;
  const [, title, note] = demoJourney[step];
  const move = (nextStep) => {
    const bounded = Math.max(0, Math.min(demoJourney.length - 1, nextStep));
    const [target] = demoJourney[bounded];
    setStep(bounded);
    setScreen(target === 'history' ? 'profile' : target);
    if (target === 'history') setProfileTab('History');
    if (target === 'profile') setProfileTab('Overview');
  };
  return (
    <section className="demo-controls" aria-label="Presentation demo controls">
      <ScreenButton onClick={() => move(step - 1)} disabled={step === 0}><Icon name="chevron_left" />Previous</ScreenButton>
      <div><strong>Step {step + 1} of {demoJourney.length}</strong><span>Current Focus: {title}</span><em>{note}</em></div>
      <label className="demo-role-select">
        <span>Current View</span>
        <select value={role} onChange={(event) => setRole(event.target.value)}>
          {['dentist', 'front-desk', 'manager', 'insurance', 'general'].map((id) => <option value={id} key={id}>{getRoleMeta(id).title}</option>)}
        </select>
      </label>
      <ScreenButton onClick={() => move(step + 1)} disabled={step === demoJourney.length - 1}>Next<Icon name="chevron_right" /></ScreenButton>
      <ScreenButton onClick={() => startTour(demoJourney[step][0] === 'history' ? 'profile' : demoJourney[step][0])}>Show explanation</ScreenButton>
      <ScreenButton onClick={exitDemo}>Exit Demo</ScreenButton>
    </section>
  );
}

function FloatingCopilot({ setScreen }) {
  const [open, setOpen] = useState(false);
  const actions = [
    ['Summarize Patient', 'profile'],
    ['Review Tooth', 'chart'],
    ['Explain Treatment', 'smilelens'],
    ['Generate Notes', 'copilot'],
    ['Patient Version', 'smilelens'],
    ['Insurance Draft', 'dashboard'],
    ['Find Recall Patients', 'patients'],
    ['Review Sources', 'copilot'],
    ['Open Practice Coach', 'dashboard'],
  ];
  return (
    <section className={`floating-copilot ${open ? 'open' : ''}`}>
      {open && <div className="floating-panel"><div><strong>DentOS Copilot</strong><p>How can I help today?</p></div>{actions.map(([label, target]) => <ScreenButton key={label} onClick={() => { setScreen(target); setOpen(false); }}>{label}</ScreenButton>)}</div>}
      <ScreenButton className="floating-ai" onClick={() => setOpen(!open)} aria-label="Open DentOS Copilot"><Icon name="auto_awesome" fill /></ScreenButton>
    </section>
  );
}

function Shell({ screen, setScreen, startDemo, startTour, activeTour, tourStep, setTourStep, closeTour, openLearning, learningTopic, closeLearning, restartOnboarding, demoProps, role, setRole, children }) {
  return (
    <>
      <Sidebar screen={screen} setScreen={setScreen} />
      <TopBar setScreen={setScreen} startDemo={startDemo} startTour={startTour} restartOnboarding={restartOnboarding} />
      <main className={`content ${demoProps?.active ? 'presentation-mode' : ''}`}>
        <div className="page-learning-bar"><TutorialLauncher screen={screen} startTour={startTour} /><ContextualHelpButton topic="Sensitivity" openLearning={openLearning} /></div>
        {children}
      </main>
      <GuidedTour activeTour={activeTour} step={tourStep} setStep={setTourStep} closeTour={closeTour} role={role} />
      <ContextualLearningPanel topic={learningTopic} closePanel={closeLearning} />
      <FloatingCopilot setScreen={setScreen} />
      <MobileNav screen={screen} setScreen={setScreen} />
      <PresentationDemoControls {...demoProps} setScreen={setScreen} startTour={startTour} role={role} setRole={setRole} />
    </>
  );
}

function Login({ setScreen, startDemo }) {
  const [visible, setVisible] = useState(false);
  return (
    <main className="login-screen">
      <section className="login-art">
        <div className="art-card">
          <img alt="Clinical dental technology visualization" src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80" />
          <div className="glass-strip">
            <span className="round-icon"><Icon name="auto_awesome" fill /></span>
            <div><small>Powered by Nova Intelligence</small><strong>DentOS Copilot</strong></div>
            <em>Review-ready workflow support</em>
          </div>
        </div>
        <p className="copyright">PTL DentOS - Clinical Intelligence Layer</p>
      </section>
      <section className="login-form">
        <ScreenButton className="brand login-brand" onClick={() => setScreen('dashboard')}>
          <span className="brand-icon"><Icon name="dentistry" fill /></span>
          <span><strong>PTL DentOS</strong><small>Clinical Intelligence</small></span>
        </ScreenButton>
        <form onSubmit={(event) => { event.preventDefault(); setScreen('dashboard'); }}>
          <h1>Sign in to your practice</h1>
          <p>Dental intelligence, patient communication, and workflow support with clinician control.</p>
          <label><span>Workspace Email</span><div className="input-wrap"><Icon name="mail" /><input type="email" placeholder="name@practice.com" /></div></label>
          <label><span>Security Password</span><div className="input-wrap"><Icon name="lock" /><input type={visible ? 'text' : 'password'} placeholder="password" /><ScreenButton aria-label="Toggle password visibility" onClick={() => setVisible(!visible)}><Icon name={visible ? 'visibility_off' : 'visibility'} /></ScreenButton></div></label>
          <label className="check-row"><input type="checkbox" />Remember this device for 30 days</label>
          <ScreenButton className="submit">Sign in to Workspace <Icon name="arrow_forward" /></ScreenButton>
          <ScreenButton className="demo-login" onClick={startDemo}><Icon name="play_circle" />Start Presentation Demo</ScreenButton>
        </form>
        <div className="security-note"><Icon name="lock" /><span><strong>Designed with HIPAA-aligned security principles</strong>Protected workflows for dental teams, patient records, and review-controlled AI assistance.</span></div>
      </section>
    </main>
  );
}

function Dashboard(props) {
  const { setScreen, shellProps } = props;
  const role = shellProps.role || 'general';
  return (
    <Shell screen="dashboard" setScreen={setScreen} {...shellProps}>
      <header className="page-head dashboard-hero">
        <div>
          <Badge tone="aqua">Live practice awareness</Badge>
          <h1>What needs attention today?</h1>
          <p>Sarah Johnson's 2:00 PM crown evaluation, one authorization, and two recall opportunities shape the day.</p>
        </div>
        <div className="hero-pulse"><Icon name="monitoring" /><strong>Updated 2 min ago</strong></div>
      </header>
      <section className="attention-grid">
        <DailyBrief setScreen={setScreen} role={role} />
        <article className="panel health-panel"><h2>Practice Health</h2><div className="gauge"><span>92</span><small>Excellent</small></div><p>Strong confirmation rate and clean schedule flow.</p></article>
      </section>
      <section className="practice-coach-grid">
        <PracticeCoachPanel role={role} setScreen={setScreen} />
        <PracticeCoachActivityCenter role={role} setScreen={setScreen} />
      </section>
      <section className="priority-strip">
        {[
          ['flag', "Today's Priorities", 'Sarah Johnson, authorization review, recall outreach'],
          ['group', "Today's Patients", '18 scheduled, 16 confirmed'],
          ['warning', "Today's Risks", '1 cancellation risk, 1 medical alert'],
          ['trending_up', "Today's Opportunities", 'Fill one 45-minute opening'],
        ].map(([icon, title, text]) => <article className="panel" key={title}><Icon name={icon} /><div><h2>{title}</h2><p>{text}</p></div></article>)}
      </section>
      <section className="metric-grid" data-tour="practice-health">{data.metrics.map((metric) => <LiveMetricCard metric={metric} key={metric.label} />)}</section>
      <section className="dashboard-focus-grid">
        <section className="focus-column" data-tour="todays-patients">
          <h2>Today's Patients</h2>
          <article className="panel table-panel appointments">
            <div className="panel-title"><h2>Schedule flow</h2><ScreenButton aria-label="Filter schedule"><Icon name="filter_list" /></ScreenButton></div>
            <table>
              <thead><tr><th>Time</th><th>Patient</th><th>Type</th><th>Provider</th><th>Status</th></tr></thead>
              <tbody>{data.schedule.map((row) => <tr key={row.join()}>{[row[0], row[1], row[2], row[3], row[5]].map((cell, index) => <td key={`${cell}-${index}`}>{index === 4 ? <mark>{cell}</mark> : cell}</td>)}</tr>)}</tbody>
            </table>
          </article>
        </section>
        <section className="focus-column">
          <h2>Today's Risks</h2>
          <PatientTimeline compact filter="All activity" setFilter={() => {}} />
        </section>
        <section className="focus-column full">
          <h2>Today's Opportunities</h2>
          <InsightHub compact setScreen={setScreen} />
        </section>
      </section>
    </Shell>
  );
}

function Patients({ setScreen, shellProps }) {
  return (
    <Shell screen="patients" setScreen={setScreen} {...shellProps}>
      <header className="page-row"><div><h1>Patient Directory</h1><p>Manage and monitor 1,248 active clinical records</p></div><div className="chips">{['All Patients', 'Active', 'Inactive', 'Overdue', 'High Priority'].map((chip, i) => <ScreenButton className={i === 0 ? 'selected' : ''} key={chip}>{chip}</ScreenButton>)}</div></header>
      <section className="insight-bar" data-tour="recallflow"><Icon name="auto_awesome" fill /><div><strong>DentOS Copilot</strong><p><b>Powered by Nova Intelligence.</b> 8 patients are due for recall follow-up, including 3 who responded to recent reminders.</p></div><ScreenButton onClick={() => setScreen('patients')}>Open RecallFlow</ScreenButton></section>
      <section className="panel table-panel patient-table" data-tour="patient-list">
        <table>
          <thead><tr><th>Patient Details</th><th>Status & Alerts</th><th>Visits</th><th>Clinical Context</th><th>Outstanding</th><th>Actions</th></tr></thead>
          <tbody>{data.patients.map((patient) => (
            <tr key={patient.name} onClick={() => setScreen('profile')}>
              <td><div className="patient-cell"><span>{patient.initials}</span><div><strong>{patient.name}</strong><small>{patient.meta}</small></div></div></td>
              <td><div className="tag-stack"><mark>{patient.status}</mark><em>{patient.alert}</em></div></td>
              <td><strong>{patient.next}</strong><small>Last: {patient.last}</small></td>
              <td><strong>{patient.provider}</strong><small className="bubble">{patient.context}</small></td>
              <td><strong className="money">{patient.balance}</strong><small>{patient.plan}</small></td>
              <td><div className="row-actions">{['person', 'chat', 'calendar_add_on', 'clinical_notes'].map((icon) => <ScreenButton aria-label={icon.replaceAll('_', ' ')} key={icon}><Icon name={icon} /></ScreenButton>)}</div></td>
            </tr>
          ))}</tbody>
        </table>
        <footer className="pagination"><p>Showing <b>1 - 25</b> of 1,248 patients</p><div>{['chevron_left', '1', '2', '3', '...', '50', 'chevron_right'].map((item) => <ScreenButton key={item}>{item.includes('chevron') ? <Icon name={item} /> : item}</ScreenButton>)}</div></footer>
      </section>
    </Shell>
  );
}

function Profile({ setScreen, shellProps, profileTab, setProfileTab }) {
  const role = shellProps.role || 'general';
  const [viewMode, setViewMode] = useState('clinician');
  const [timelineFilter, setTimelineFilter] = useState('All activity');
  return (
    <Shell screen="profile" setScreen={setScreen} {...shellProps}>
      <section className="patient-hero patient-hero-premium panel" data-tour="patient-header">
        <img alt={data.patient.name} src={data.patient.photo} />
        <div>
          <div className="patient-title-row">
            <div><Badge tone="aqua">{data.patient.status}</Badge><h1>{data.patient.name}</h1><p>{data.patient.concern} - {data.patient.primaryTooth} - {data.patient.treatmentStatus}</p></div>
            <span className="patient-id">ID {data.patient.id}</span>
          </div>
          <div className="profile-facts">{[
            ['Age', data.patient.age],
            ['DOB', data.patient.dob],
            ['Primary Provider', data.patient.provider],
            ['Insurance', data.patient.insurance],
          ].map(([label, fact]) => <p key={label}><small>{label}</small><strong>{fact}</strong></p>)}</div>
        </div>
        <div className="hero-actions"><ScreenButton><Icon name="chat" />Message</ScreenButton><ScreenButton><Icon name="calendar_add_on" />Schedule</ScreenButton><ScreenButton onClick={() => setScreen('smilelens')}><Icon name="summarize" />Generate Summary</ScreenButton></div>
      </section>
      <nav className="tabs" role="tablist" aria-label="Patient profile tabs">{['Overview', 'History', 'Clinical', 'Imaging', 'Treatment', 'Financial', 'Files', 'Messages'].map((tab) => <ScreenButton aria-selected={profileTab === tab} className={profileTab === tab ? 'active' : ''} key={tab} onClick={() => setProfileTab(tab)} role="tab">{tab}</ScreenButton>)}</nav>
      {profileTab === 'History' ? (
        <PatientTimeline filter={timelineFilter} setFilter={setTimelineFilter} replay />
      ) : (
        <>
          <section className="quick-metrics">
            <article className="panel score" data-tour="smile-score"><small>Smile Score</small><strong>{data.patient.smileScore}</strong><span>Stable, improved since last visit</span><i /></article>
            <article className="panel"><small>Balance</small><strong>{data.patient.balance}</strong><span>Estimated patient portion</span></article>
            <article className="panel"><small>Next Visit</small><strong>2:00 PM</strong><span>Crown evaluation</span></article>
            <article className="panel alert-metric"><small>Medical Alerts</small><strong>2</strong><span>Penicillin allergy, asthma</span></article>
          </section>
          <section className="patient-workspace">
          <div className="patient-main">
            <PatientTimeline filter={timelineFilter} setFilter={setTimelineFilter} />
            <ConnectedRecordView compact setScreen={setScreen} />
            <DentalChartPreview setScreen={setScreen} />
            <article className="panel treatment-summary" data-tour="patient-view"><div className="panel-title"><h2>Treatment</h2><ScreenButton onClick={() => setScreen('smilelens')}>Open SmileLens</ScreenButton></div><p>{data.patient.plan}. Treatment is under consideration and remains clinician-reviewed.</p><div className="status-stack"><Badge tone="lavender">Crown evaluation</Badge><Badge tone="warning">Not finalized</Badge><Badge tone="aqua">Patient-friendly summary available</Badge></div></article>
            <article className="panel imaging-preview"><div className="panel-title"><h2>Imaging Preview</h2><ScreenButton onClick={() => setScreen('chart')}>Review</ScreenButton></div><div className="image-row">{data.imaging.map((image) => <figure key={image.title}><img alt={image.title} src={image.src} /><figcaption>{image.title}<span>{image.date}</span></figcaption></figure>)}</div></article>
          </div>
          <aside className="patient-aside">
            <div data-tour="medical-alerts"><InfoPanel title="Medical Alerts" icon="warning" alert items={data.patient.alerts} /></div>
            <PracticeCoachPanel role={role} setScreen={setScreen} compact />
            <CopilotInsightCard compact onOpenChart={() => setScreen('chart')} onOpenTimeline={() => setProfileTab('History')} />
            <InfoPanel title="Insurance" icon="payments" items={['Delta Dental PPO', 'Estimated coverage placeholder', 'Authorization review may be needed']} />
            <InfoPanel title="Upcoming Tasks" icon="task_alt" items={['Review imaging with Dr. Smith', 'Prepare patient-friendly explanation', 'Confirm insurance estimate']} />
          </aside>
          </section>
          <PatientViewToggle mode={viewMode} setMode={setViewMode} />
          <PatientExplanation mode={viewMode} />
        </>
      )}
    </Shell>
  );
}

function PatientExplanation({ mode }) {
  return (
    <article className="panel patient-mode-card">
      <h2>{mode === 'clinician' ? 'Clinician Review Workspace' : 'Patient-Friendly Explanation'}</h2>
      {mode === 'clinician' ? (
        <ul><li>Tooth #30 has an existing chart entry and patient-reported sensitivity.</li><li>Previous procedures and imaging references are available for review.</li><li>Treatment options are being considered and documentation remains draft until approved.</li></ul>
      ) : (
        <ul><li>Today, your dental team is reviewing tooth #30 because sensitivity has been mentioned during previous visits.</li><li>Your dentist may discuss different options depending on the examination and imaging, such as a filling, a crown, or continued monitoring.</li><li>Your dentist will explain which option, if any, may be appropriate. Cost and insurance estimates are placeholders until reviewed by the practice team.</li></ul>
      )}
      <ScreenButton><Icon name="summarize" />Generate Take-Home Summary</ScreenButton>
    </article>
  );
}

function LearningProgress({ role }) {
  const roleTitle = learningData.roles.find(([id]) => id === role)?.[1] || 'General Product Tour';
  const percent = Math.round((learningData.progress.completedLessons / learningData.progress.totalLessons) * 100);
  const path = learningData.learningPaths[role] || learningData.learningPaths.general;
  return (
    <article className="panel learning-progress" data-tour="learning-path">
      <div className="panel-title"><div><small>Current learning path</small><h2>{roleTitle}</h2></div><Badge tone="aqua">{percent}% complete</Badge></div>
      <div className="learning-bar"><i style={{ width: `${percent}%` }} /></div>
      <p>{learningData.progress.completedLessons} of {learningData.progress.totalLessons} lessons completed. Recently viewed: {learningData.progress.recentLesson}.</p>
      <div className="path-list">{path.map((item, index) => <span key={item}>{index + 1}. {item}</span>)}</div>
      <div className="badge-row">{learningData.badges.map((badge, index) => <Badge tone={index < 4 ? 'aqua' : 'neutral'} key={badge}>DentOS Completion Badge: {badge}</Badge>)}</div>
    </article>
  );
}

function LessonCard({ title, description, action = 'Open lesson' }) {
  return <article className="lesson-card"><h3>{title}</h3><p>{description}</p><ScreenButton>{action}</ScreenButton></article>;
}

function DentalTermCard({ term }) {
  return (
    <article className="lesson-card dental-term">
      <h3>{term[0]}</h3>
      <p><strong>Definition:</strong> {term[1]}</p>
      <p><strong>Staff:</strong> {term[2]}</p>
      <p><strong>Patient:</strong> {term[3]}</p>
      <div className="diagram-placeholder"><Icon name="dentistry" /><span>Simple diagram placeholder</span></div>
      <Badge tone="lavender">Related screens: {term[4]}</Badge>
    </article>
  );
}

function TreatmentLesson({ treatment }) {
  return (
    <article className="lesson-card treatment-lesson">
      <h3>{treatment[0]}</h3>
      <p><strong>What it is:</strong> {treatment[1]}</p>
      <p><strong>Typical workflow:</strong> {treatment[2]}</p>
      <p>{treatment[3]}</p>
      <small>{treatment[4]}</small>
    </article>
  );
}

function InfoPanel({ title, icon, items, alert = false }) {
  return <article className={`panel info-panel ${alert ? 'danger' : ''}`}><h2><Icon name={icon} fill={alert} />{title}</h2>{items.map((item) => <p key={item}>{item}</p>)}</article>;
}

function DentalChartPreview({ setScreen }) {
  return <article className="panel odontogram-preview" data-tour="dental-chart"><div className="panel-title"><h2>Digital Dental Chart</h2><ScreenButton onClick={() => setScreen('chart')}>Open Chart</ScreenButton></div><div className="teeth-simple">{[1, 2, 3, '...', 16, 32, 31, 30, '...', 17].map((tooth, index) => <ScreenButton className={tooth === 30 ? 'under-review' : tooth === 3 ? 'filled' : ''} key={`${tooth}-${index}`}>{tooth}</ScreenButton>)}</div></article>;
}

function SelectedToothPanel({ setScreen }) {
  return (
    <article className="panel tooth-detail" data-tour="selected-tooth">
      <div className="panel-title"><div><small>Tooth #30</small><h2>Selected-Tooth Clinical Viewer</h2></div><Icon name="dentistry" fill /></div>
      <div className="status-stack"><Badge tone="aqua">Existing restoration</Badge><Badge tone="warning">Sensitivity reported</Badge><Badge tone="lavender">Under evaluation</Badge><Badge>Treatment not finalized</Badge></div>
      <div className="tooth-facts">
        {[
          ['Current chart status', 'Area under review'],
          ['Existing restorations', 'Composite restoration noted in history'],
          ['Previous concerns', 'Patient-reported sensitivity across three visits'],
          ['Related procedures', 'Evaluation and imaging review planned'],
          ['Recent symptoms', 'Recurring sensitivity reported by patient'],
          ['Treatment under consideration', 'Crown evaluation and alternative options discussion'],
          ['Last updated', 'May 12, 2024 by Dr. Smith'],
        ].map(([label, value]) => <p key={label}><small>{label}</small><strong>{value}</strong></p>)}
      </div>
      <h3>Imaging thumbnails</h3>
      <div className="xray-grid">{data.imaging.map((image) => <img alt={image.title} key={image.title} src={image.src} />)}<ScreenButton aria-label="Add imaging"><Icon name="add_a_photo" /></ScreenButton></div>
      <div className="tooth-actions">
        {[
          ['Review Imaging', 'chart'],
          ['Add Clinical Note', 'chart'],
          ['Compare Treatment Options', 'smilelens'],
          ['Open SmileLens', 'smilelens'],
          ['Mark for Monitoring', 'chart'],
        ].map(([label, target]) => <ScreenButton key={label} onClick={() => setScreen(target)}>{label}</ScreenButton>)}
      </div>
    </article>
  );
}

function ToothVisualization() {
  const [view, setView] = useState('clinician');
  const [zoom, setZoom] = useState(1);
  const [rotated, setRotated] = useState(false);
  return (
    <article className="panel tooth-visualization cinematic-tooth" data-tour="tooth-visualization">
      <div className="panel-title"><div><h2>Tooth #30 Visualization</h2><p>Interactive mock component ready for future 3D integration</p></div><PatientViewToggle mode={view} setMode={setView} /></div>
      <div className={`tooth-stage ${rotated ? 'rotated' : ''}`} aria-label="3D-style selected tooth visualization">
        <div className="model-shell" style={{ transform: `scale(${zoom}) rotateY(${rotated ? 28 : -14}deg) rotateX(8deg)` }}>
          <span className="model-crown" />
          <span className="model-root one" />
          <span className="model-root two" />
          <i className="marker marker-one">Existing chart entry</i>
          <i className="marker marker-two">Treatment area under review</i>
          <i className="focus-ring" />
        </div>
        <aside>
          <strong>{view === 'clinician' ? 'Clinician overlay' : 'Patient view overlay'}</strong>
          <p>{view === 'clinician' ? 'Shows chart status, imaging references, and documentation controls.' : 'Shows simple explanations, treatment comparison, and appointment expectations.'}</p>
        </aside>
      </div>
      <div className="visual-controls">
        <ScreenButton onClick={() => setRotated(!rotated)}><Icon name="3d_rotation" />Rotate</ScreenButton>
        <ScreenButton onClick={() => setZoom(Math.min(1.2, zoom + 0.08))}><Icon name="zoom_in" />Zoom</ScreenButton>
        <ScreenButton onClick={() => { setZoom(1); setRotated(false); }}><Icon name="restart_alt" />Reset View</ScreenButton>
        {['Show Anatomy', 'Show Treatment Area', 'Compare Options'].map((label) => <ScreenButton key={label}>{label}</ScreenButton>)}
      </div>
    </article>
  );
}

function Chart({ setScreen, shellProps }) {
  const role = shellProps.role || 'general';
  const upper = [1, '2-13', 14, 15];
  const lower = [32, 31, 30, 29, '28-17'];
  return (
    <Shell screen="chart" setScreen={setScreen} {...shellProps}>
      <section className="chart-workspace connected-tooth-workspace" data-tour="tooth-workspace">
        <article className="panel chart-header connected-header"><div><Badge tone="aqua">Sarah Johnson</Badge><h1>Tooth #30 clinical workspace</h1><p>The selected tooth remains visible while notes, imaging, and treatment considerations stay connected to the patient story.</p></div><div><ScreenButton><Icon name="add" />Add Finding</ScreenButton><ScreenButton onClick={() => setScreen('smilelens')}>Open SmileLens</ScreenButton></div></article>
        <div className="chart-main">
          <ToothVisualization />
          <article className="panel odontogram"><small>Upper Maxillary Arch</small><div className="arch upper">{upper.map((tooth) => <Tooth key={tooth} tooth={tooth} />)}</div><div className="arch lower">{lower.map((tooth) => <Tooth key={tooth} tooth={tooth} selected={tooth === 30} />)}</div><small>Lower Mandibular Arch</small><div className="legend">{['Healthy', 'Filling', 'Crown', 'Area under review', 'Implant', 'Missing'].map((label) => <span key={label}><i />{label}</span>)}</div></article>
        </div>
        <aside className="chart-side"><SelectedToothPanel setScreen={setScreen} /><PracticeCoachPanel role={role} setScreen={setScreen} compact /><CopilotInsightCard compact onOpenChart={() => setScreen('chart')} onOpenTimeline={() => setScreen('profile')} /></aside>
      </section>
    </Shell>
  );
}

function Tooth({ tooth, selected = false }) {
  const className = ['tooth', selected ? 'selected under-review' : '', tooth === 14 ? 'implant' : '', tooth === 15 ? 'crown' : '', tooth === 31 ? 'filling' : '', tooth === 32 ? 'missing' : '', String(tooth).includes('-') ? 'range' : ''].filter(Boolean).join(' ');
  return <ScreenButton aria-label={`Tooth ${tooth}${selected ? ' selected, area under review' : ''}`} className={className}><span>{tooth}</span><Icon name={String(tooth).includes('-') ? 'more_horiz' : 'dentistry'} fill={selected} /></ScreenButton>;
}

function InsightHub({ compact = false, setScreen }) {
  return (
    <article className={`panel insight-hub ${compact ? 'compact' : ''}`} data-tour="insighthub">
      <div className="panel-title"><div><h2>InsightHub Analytics</h2><p>Executive-ready stories that answer: so what?</p></div></div>
      {!compact && <section className="coach-impact"><Badge tone="aqua">Practice Coach Impact</Badge><h3>Treatment Acceptance</h3><strong>87%</strong><p>Evidence: patients viewed SmileLens before consultations. Suggested action: continue using patient-friendly summaries where appropriate.</p></section>}
      <div className="insight-grid">{data.analytics.map(([icon, title, metric, explanation, action, module]) => <ActionableInsightCard action={action} explanation={explanation} icon={icon} key={title} metric={metric} module={module} setScreen={setScreen} title={title} />)}</div>
    </article>
  );
}

function ActionableInsightCard({ icon, title, metric, explanation, action, module, setScreen }) {
  const target = module === 'RecallFlow' ? 'patients' : module === 'Treatment Plans' ? 'profile' : module === 'ClaimAssist' ? 'dashboard' : 'dashboard';
  return <section className="actionable-insight"><Icon name={icon} /><div><h3>{title}</h3><strong>{metric}</strong><p>{explanation}</p><ScreenButton onClick={() => setScreen(target)}>{action}</ScreenButton><small>Linked module: {module}</small></div></section>;
}

function CopilotWorkspace({ setScreen, shellProps }) {
  const role = shellProps.role || 'general';
  return (
    <Shell screen="copilot" setScreen={setScreen} {...shellProps}>
      <header className="page-head"><h1>DentOS Copilot</h1><p>Powered by Nova Intelligence. Draft workflow support with sources, review states, and clinician control.</p></header>
      <section className="copilot-workspace"><CopilotInsightCard onOpenChart={() => setScreen('chart')} onOpenTimeline={() => setScreen('profile')} /><PracticeCoachPanel role={role} setScreen={setScreen} /><DailyBrief setScreen={setScreen} role={role} /><PatientTimeline compact filter="All activity" setFilter={() => {}} /></section>
    </Shell>
  );
}

function AcademyDashboard({ setScreen, shellProps, role, setRole }) {
  const [query, setQuery] = useState('');
  const filteredTerms = learningData.terms.filter((term) => term.join(' ').toLowerCase().includes(query.toLowerCase()));
  const filteredTreatments = learningData.treatments.filter((treatment) => treatment.join(' ').toLowerCase().includes(query.toLowerCase()));
  return (
    <Shell screen="academy" setScreen={setScreen} {...shellProps}>
      <header className="page-head academy-hero">
        <Badge tone="aqua">DentOS Academy</Badge>
        <h1>Learn DentOS while you work.</h1>
        <p>Role-based product tutorials, dental fundamentals, patient communication guidance, and workflow education live inside the platform.</p>
      </header>
      <section className="academy-grid">
        <LearningProgress role={role} />
        <article className="panel academy-role-card">
          <div className="panel-title"><div><small>Personalize learning</small><h2>Choose your role</h2></div></div>
          <RoleSelector role={role} setRole={setRole} compact />
          <p>Role changes personalize tutorials, shortcuts, suggested actions, and learning paths. Major prototype features remain visible.</p>
        </article>
        <article className="panel help-search">
          <h2>Search Help</h2>
          <label><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tutorials, dental terms, treatments..." /></label>
          <div>{learningData.helpArticles.map((article) => <Badge key={article}>{article}</Badge>)}</div>
        </article>
        <section className="panel academy-section">
          <h2>Getting Started</h2>
          <div className="lesson-grid">
            <LessonCard title="DentOS Basics" description="Understand dashboard priorities, patient workspace, Copilot review, SmileLens, RecallFlow, and InsightHub." />
            <LessonCard title="Role-Based Learning Paths" description="Follow tutorials tailored to dentists, hygienists, assistants, front desk, managers, and insurance teams." />
            <LessonCard title="Completed Lessons" description="Track DentOS product completion badges. These are product badges, not professional dental certifications." />
          </div>
        </section>
        <section className="panel academy-section" data-tour="dental-fundamentals">
          <h2>Dental Fundamentals</h2>
          <p className="learning-disclaimer">Educational content supports product training and patient communication. It does not replace clinical education, professional judgment, diagnosis, or treatment planning.</p>
          <div className="lesson-grid">{filteredTerms.map((term) => <DentalTermCard term={term} key={term[0]} />)}</div>
        </section>
        <section className="panel academy-section" data-tour="treatment-library">
          <h2>Treatment Library</h2>
          <div className="lesson-grid">{filteredTreatments.map((treatment) => <TreatmentLesson treatment={treatment} key={treatment[0]} />)}</div>
        </section>
        <section className="panel academy-section">
          <h2>Product Tutorials</h2>
          <div className="lesson-grid">
            {Object.keys(learningData.tutorials).map((key) => <LessonCard key={key} title={`${key[0].toUpperCase()}${key.slice(1)} Tutorial`} description={`${learningData.tutorials[key].length} guided steps with workflow context, role usage, and review guidance.`} action="Start Tutorial" />)}
          </div>
        </section>
      </section>
    </Shell>
  );
}

function SmileLens({ setScreen, shellProps }) {
  const role = shellProps.role || 'general';
  const [viewMode, setViewMode] = useState('patient');
  return (
    <Shell screen="smilelens" setScreen={setScreen} {...shellProps}>
      <section className="smilelens-hero panel vision-layout" data-tour="smilelens-visual">
        <div>
          <Badge tone="lavender">SmileLens</Badge>
          <h1>Explain treatment options without overwhelming the patient.</h1>
          <p>{viewMode === 'patient' ? 'Today, your dental team is reviewing tooth #30 because sensitivity has been mentioned during previous visits. Your dentist may discuss different options depending on the examination and imaging.' : 'Your dentist is reviewing tooth #30 and may discuss options after evaluating imaging, symptoms, and the existing chart entry.'}</p>
          <div className="smilelens-actions" data-tour="smilelens-actions"><ScreenButton><Icon name="visibility" />Show Visual Comparison</ScreenButton><ScreenButton><Icon name="quiz" />Common Questions</ScreenButton><ScreenButton><Icon name="summarize" />Generate Take-Home Summary</ScreenButton><ScreenButton onClick={() => setViewMode('clinician')}><Icon name="arrow_back" />Return to Clinician View</ScreenButton></div>
        </div>
        <div className="smilelens-stage">
          <ToothVisualization />
          <div className="annotation-layers">
            {['Clinical Notes', 'Imaging', 'History', 'Treatment Consideration', 'Patient Explanation'].map((item, index) => <span key={item} style={{ animationDelay: `${index * 240}ms` }}>{item}</span>)}
          </div>
        </div>
      </section>
      <section className="smilelens-grid">
        <article className="panel treatment-comparison" data-tour="treatment-comparison">
          <div className="panel-title"><h2>Treatment Comparison</h2><EducationModeToggle mode={viewMode} setMode={setViewMode} /></div>
          <div className="comparison-cards">
            {[
              ['Monitor', 'Track symptoms and review again if sensitivity changes.', '1 visit', 'Lower immediate cost'],
              ['Restore', 'Discuss a restorative option if clinical review supports it.', '1-2 visits', 'Estimate pending'],
              ['Crown Evaluation', 'Review whether a crown may protect the tooth long term.', '2 visits', 'Insurance estimate needed'],
            ].map(([title, text, visits, estimate]) => <section key={title}><h3>{title}</h3><p>{text}</p><Badge tone="aqua">{visits}</Badge><Badge tone="lavender">{estimate}</Badge></section>)}
          </div>
        </article>
        <article className="panel patient-mode-card premium"><h2>{viewMode === 'training' ? 'Training View' : viewMode === 'patient' ? 'Tooth #30' : 'Clinician Planning Notes'}</h2><p>{viewMode === 'training' ? 'Use this section to compare treatment concepts visually. Simplify terminology, make estimates clear, avoid alarm-based language, and keep dentist approval required before sharing.' : viewMode === 'patient' ? 'What happens next: your dentist will review the tooth, explain the findings, and discuss which option, if any, may be appropriate. Possible concepts may include a filling, a crown, or continued monitoring.' : 'Clinician view keeps tooth number, imaging references, prior notes, treatment considerations, and draft documentation controls visible.'}</p>{viewMode === 'training' && <div className="badge-row">{['Explaining a Crown', 'Explaining a Filling', 'Discussing Cost Carefully', 'Discussing Recovery', 'Avoiding Alarm-Based Language'].map((lesson) => <Badge tone="lavender" key={lesson}>{lesson}</Badge>)}</div>}<ScreenButton><Icon name="summarize" />Generate Take-Home Summary</ScreenButton></article>
        <PracticeCoachPanel role={role} setScreen={setScreen} compact />
        <article className="panel treatment-timeline"><h2>Treatment Timeline</h2>{['Evaluation and imaging review', 'Discuss treatment options', 'Confirm insurance estimate', 'Schedule treatment if selected', 'Recovery and follow-up overview'].map((item, index) => <p key={item}><span>{index + 1}</span>{item}</p>)}</article>
        <article className="panel estimate-card"><h2>Estimated Visits</h2><strong>1-2 visits</strong><p>Recovery expectations and cost estimates remain editable before sharing.</p><Badge tone="warning">Estimated insurance coverage placeholder</Badge></article>
      </section>
    </Shell>
  );
}

function PatientPortal({ setScreen, shellProps }) {
  return (
    <Shell screen="portal" setScreen={setScreen} {...shellProps}>
      <header className="page-head"><h1>Patient Portal Preview</h1><p>A calm take-home view for Sarah Johnson with editable education, appointment expectations, and secure messaging.</p></header>
      <section className="portal-grid">
        <article className="panel patient-mode-card premium"><h2>Take-Home Summary Draft</h2><p>Your dentist is reviewing tooth #30 because you have mentioned sensitivity during recent visits. This summary is editable by the practice before it is shared.</p><ScreenButton>Email Patient</ScreenButton></article>
        <article className="panel"><h2>Next Steps</h2><p>Review imaging, discuss options, confirm insurance estimate, and decide together whether treatment is appropriate.</p></article>
      </section>
    </Shell>
  );
}

function Analytics({ setScreen, shellProps }) {
  return <Shell screen="analytics" setScreen={setScreen} {...shellProps}><header className="page-head"><h1>InsightHub</h1><p>Performance insights linked to practical follow-up workflows.</p></header><InsightHub setScreen={setScreen} /></Shell>;
}

function App() {
  const queryDemo = useMemo(() => new URLSearchParams(window.location.search).get('demo') === 'true', []);
  const [screen, setScreen] = useState(queryDemo ? 'dashboard' : 'login');
  const [demoActive, setDemoActive] = useState(queryDemo);
  const [demoStep, setDemoStep] = useState(0);
  const [profileTab, setProfileTab] = useState('Overview');
  const [role, setRoleState] = useState(() => localStorage.getItem('dentos-role') || 'general');
  const [onboardingOpen, setOnboardingOpen] = useState(() => localStorage.getItem('dentos-onboarding-complete') !== 'true' && !queryDemo);
  const [activeTour, setActiveTour] = useState(null);
  const [tourStep, setTourStep] = useState(0);
  const [learningTopic, setLearningTopic] = useState(null);
  const setRole = (nextRole) => {
    setRoleState(nextRole);
    localStorage.setItem('dentos-role', nextRole);
  };
  const startTour = (tourScreen) => {
    setActiveTour(tourScreen === 'history' ? 'profile' : tourScreen);
    setTourStep(0);
  };
  const closeTour = () => setActiveTour(null);
  const closeOnboarding = () => {
    localStorage.setItem('dentos-onboarding-complete', 'true');
    setOnboardingOpen(false);
  };
  const restartOnboarding = () => {
    localStorage.removeItem('dentos-onboarding-complete');
    setOnboardingOpen(true);
  };
  const startDemo = () => { setDemoActive(true); setDemoStep(0); setProfileTab('Overview'); setScreen('dashboard'); };
  const shellProps = {
    role,
    setRole,
    startDemo,
    startTour,
    activeTour,
    tourStep,
    setTourStep,
    closeTour,
    openLearning: setLearningTopic,
    learningTopic,
    closeLearning: () => setLearningTopic(null),
    restartOnboarding,
    demoProps: {
      active: demoActive,
      step: demoStep,
      setStep: setDemoStep,
      exitDemo: () => setDemoActive(false),
      setProfileTab,
      startTour,
    },
  };
  const onboarding = <OnboardingModal open={onboardingOpen && screen !== 'login'} role={role} setRole={setRole} onClose={closeOnboarding} startTour={startTour} setScreen={setScreen} />;
  if (screen === 'login') return <><Login setScreen={setScreen} startDemo={startDemo} />{onboardingOpen && <OnboardingModal open={onboardingOpen} role={role} setRole={setRole} onClose={closeOnboarding} startTour={startTour} setScreen={setScreen} />}</>;
  if (screen === 'patients') return <>{onboarding}<Patients setScreen={setScreen} shellProps={shellProps} /></>;
  if (screen === 'profile') return <>{onboarding}<Profile setScreen={setScreen} shellProps={shellProps} profileTab={profileTab} setProfileTab={setProfileTab} /></>;
  if (screen === 'chart') return <>{onboarding}<Chart setScreen={setScreen} shellProps={shellProps} /></>;
  if (screen === 'smilelens') return <>{onboarding}<SmileLens setScreen={setScreen} shellProps={shellProps} /></>;
  if (screen === 'analytics') return <>{onboarding}<Analytics setScreen={setScreen} shellProps={shellProps} /></>;
  if (screen === 'copilot') return <>{onboarding}<CopilotWorkspace setScreen={setScreen} shellProps={shellProps} /></>;
  if (screen === 'academy') return <>{onboarding}<AcademyDashboard setScreen={setScreen} shellProps={shellProps} role={role} setRole={setRole} /></>;
  if (screen === 'portal') return <>{onboarding}<PatientPortal setScreen={setScreen} shellProps={shellProps} /></>;
  return <>{onboarding}<Dashboard setScreen={setScreen} shellProps={shellProps} /></>;
}

createRoot(document.getElementById('root')).render(<App />);
