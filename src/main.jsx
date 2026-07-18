import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const demoJourney = [
  ['dashboard', 'Dashboard', "Start with what needs attention first."],
  ['dashboard', "Today's Schedule", 'Sarah Johnson appears as the 2:00 PM crown evaluation.'],
  ['profile', 'Patient History', 'Open Sarah Johnson and let the patient story lead.'],
  ['profile', 'DentOS Copilot', 'Copilot summarizes available history with review controls.'],
  ['history', 'Clinical Replay', 'Watch the timeline unfold around tooth #30.'],
  ['chart', 'Tooth #30', 'Select the tooth and connect chart, imaging, and history.'],
  ['smilelens', 'SmileLens', 'Translate the clinical story into a calm patient explanation.'],
  ['smilelens', 'Treatment Comparison', 'Show options, estimate, visits, and recovery.'],
  ['dashboard', 'ClaimAssist', 'Draft documentation remains review-controlled.'],
  ['patients', 'RecallFlow', 'Schedule follow-up and keep recall work visible.'],
  ['analytics', 'InsightHub Impact', 'Close with measurable operational impact.'],
  ['portal', 'Patient Portal', 'Send an editable take-home summary.'],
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
    <article className={`copilot-card ${compact ? 'compact' : ''}`}>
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
    <article className="metric live-metric">
      <span className="tile-icon"><Icon name={metric.icon} fill={metric.icon === 'sync'} /></span>
      <small><i />{metric.status}</small>
      <p>{metric.label}</p>
      <strong>{metric.value}</strong>
      <span>{metric.detail}</span>
      <em>{metric.updated}</em>
    </article>
  );
}

function DailyBrief({ setScreen }) {
  const actions = [
    ['Review Today', 'dashboard'],
    ['Fill Open Time', 'dashboard'],
    ['Review Authorization', 'dashboard'],
    ['View Recall List', 'patients'],
    ['Open Copilot', 'copilot'],
  ];
  return (
    <article className="panel daily-brief">
      <div className="panel-title">
        <div>
          <small>Powered by Nova Intelligence</small>
          <h2>DentOS Copilot Daily Brief</h2>
        </div>
        <ReviewRequiredBadge />
      </div>
      <p>Good morning, Dr. Smith.</p>
      <strong>Today's priorities:</strong>
      <ul>
        <li>Sarah Johnson has a crown evaluation at 2:00 PM</li>
        <li>Two patients are overdue for hygiene recall</li>
        <li>One insurance authorization needs additional documentation</li>
        <li>One patient has an important medical alert</li>
        <li>A 45-minute opening may be filled from the waitlist</li>
      </ul>
      <div className="action-row">{actions.map(([label, target]) => <ScreenButton key={label} onClick={() => setScreen(target)}>{label}</ScreenButton>)}</div>
      <AIProvenancePanel sources={['Today\'s schedule', 'RecallFlow activity', 'Pending authorization queue', 'Medical alert flags']} />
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
    <article className={`panel timeline-panel ${compact ? 'compact' : ''} ${replay ? 'clinical-replay' : ''}`}>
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

function TopBar({ setScreen, startDemo }) {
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
        <ScreenButton aria-label="Help"><Icon name="help" /></ScreenButton>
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

function PresentationDemoControls({ active, step, setStep, exitDemo, setScreen, setProfileTab }) {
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
      <ScreenButton onClick={() => move(step + 1)} disabled={step === demoJourney.length - 1}>Next<Icon name="chevron_right" /></ScreenButton>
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
  ];
  return (
    <section className={`floating-copilot ${open ? 'open' : ''}`}>
      {open && <div className="floating-panel"><div><strong>DentOS Copilot</strong><p>How can I help today?</p></div>{actions.map(([label, target]) => <ScreenButton key={label} onClick={() => { setScreen(target); setOpen(false); }}>{label}</ScreenButton>)}</div>}
      <ScreenButton className="floating-ai" onClick={() => setOpen(!open)} aria-label="Open DentOS Copilot"><Icon name="auto_awesome" fill /></ScreenButton>
    </section>
  );
}

function Shell({ screen, setScreen, startDemo, demoProps, children }) {
  return (
    <>
      <Sidebar screen={screen} setScreen={setScreen} />
      <TopBar setScreen={setScreen} startDemo={startDemo} />
      <main className={`content ${demoProps?.active ? 'presentation-mode' : ''}`}>{children}</main>
      <FloatingCopilot setScreen={setScreen} />
      <MobileNav screen={screen} setScreen={setScreen} />
      <PresentationDemoControls {...demoProps} setScreen={setScreen} />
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
        <DailyBrief setScreen={setScreen} />
        <article className="panel health-panel"><h2>Practice Health</h2><div className="gauge"><span>92</span><small>Excellent</small></div><p>Strong confirmation rate and clean schedule flow.</p></article>
      </section>
      <section className="priority-strip">
        {[
          ['flag', "Today's Priorities", 'Sarah Johnson, authorization review, recall outreach'],
          ['group', "Today's Patients", '18 scheduled, 16 confirmed'],
          ['warning', "Today's Risks", '1 cancellation risk, 1 medical alert'],
          ['trending_up', "Today's Opportunities", 'Fill one 45-minute opening'],
        ].map(([icon, title, text]) => <article className="panel" key={title}><Icon name={icon} /><div><h2>{title}</h2><p>{text}</p></div></article>)}
      </section>
      <section className="metric-grid">{data.metrics.map((metric) => <LiveMetricCard metric={metric} key={metric.label} />)}</section>
      <section className="dashboard-focus-grid">
        <section className="focus-column">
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
      <section className="insight-bar"><Icon name="auto_awesome" fill /><div><strong>DentOS Copilot</strong><p><b>Powered by Nova Intelligence.</b> 8 patients are due for recall follow-up, including 3 who responded to recent reminders.</p></div><ScreenButton onClick={() => setScreen('patients')}>Open RecallFlow</ScreenButton></section>
      <section className="panel table-panel patient-table">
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
  const [viewMode, setViewMode] = useState('clinician');
  const [timelineFilter, setTimelineFilter] = useState('All activity');
  return (
    <Shell screen="profile" setScreen={setScreen} {...shellProps}>
      <section className="patient-hero patient-hero-premium panel">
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
            <article className="panel score"><small>Smile Score</small><strong>{data.patient.smileScore}</strong><span>Stable, improved since last visit</span><i /></article>
            <article className="panel"><small>Balance</small><strong>{data.patient.balance}</strong><span>Estimated patient portion</span></article>
            <article className="panel"><small>Next Visit</small><strong>2:00 PM</strong><span>Crown evaluation</span></article>
            <article className="panel alert-metric"><small>Medical Alerts</small><strong>2</strong><span>Penicillin allergy, asthma</span></article>
          </section>
          <section className="patient-workspace">
          <div className="patient-main">
            <PatientTimeline filter={timelineFilter} setFilter={setTimelineFilter} />
            <DentalChartPreview setScreen={setScreen} />
            <article className="panel treatment-summary"><div className="panel-title"><h2>Treatment</h2><ScreenButton onClick={() => setScreen('smilelens')}>Open SmileLens</ScreenButton></div><p>{data.patient.plan}. Treatment is under consideration and remains clinician-reviewed.</p><div className="status-stack"><Badge tone="lavender">Crown evaluation</Badge><Badge tone="warning">Not finalized</Badge><Badge tone="aqua">Patient-friendly summary available</Badge></div></article>
            <article className="panel imaging-preview"><div className="panel-title"><h2>Imaging Preview</h2><ScreenButton onClick={() => setScreen('chart')}>Review</ScreenButton></div><div className="image-row">{data.imaging.map((image) => <figure key={image.title}><img alt={image.title} src={image.src} /><figcaption>{image.title}<span>{image.date}</span></figcaption></figure>)}</div></article>
          </div>
          <aside className="patient-aside">
            <InfoPanel title="Medical Alerts" icon="warning" alert items={data.patient.alerts} />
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
        <ul><li>Your dentist is reviewing this area and may discuss treatment options with you.</li><li>You may see a visual comparison of possible treatment paths and typical appointment steps.</li><li>Cost and insurance estimates are placeholders until reviewed by the practice team.</li></ul>
      )}
      <ScreenButton><Icon name="summarize" />Generate Take-Home Summary</ScreenButton>
    </article>
  );
}

function InfoPanel({ title, icon, items, alert = false }) {
  return <article className={`panel info-panel ${alert ? 'danger' : ''}`}><h2><Icon name={icon} fill={alert} />{title}</h2>{items.map((item) => <p key={item}>{item}</p>)}</article>;
}

function DentalChartPreview({ setScreen }) {
  return <article className="panel odontogram-preview"><div className="panel-title"><h2>Digital Dental Chart</h2><ScreenButton onClick={() => setScreen('chart')}>Open Chart</ScreenButton></div><div className="teeth-simple">{[1, 2, 3, '...', 16, 32, 31, 30, '...', 17].map((tooth, index) => <ScreenButton className={tooth === 30 ? 'under-review' : tooth === 3 ? 'filled' : ''} key={`${tooth}-${index}`}>{tooth}</ScreenButton>)}</div></article>;
}

function SelectedToothPanel({ setScreen }) {
  return (
    <article className="panel tooth-detail">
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
    <article className="panel tooth-visualization cinematic-tooth">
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
  const upper = [1, '2-13', 14, 15];
  const lower = [32, 31, 30, 29, '28-17'];
  return (
    <Shell screen="chart" setScreen={setScreen} {...shellProps}>
      <section className="chart-workspace connected-tooth-workspace">
        <article className="panel chart-header connected-header"><div><Badge tone="aqua">Sarah Johnson</Badge><h1>Tooth #30 clinical workspace</h1><p>The selected tooth remains visible while notes, imaging, and treatment considerations stay connected to the patient story.</p></div><div><ScreenButton><Icon name="add" />Add Finding</ScreenButton><ScreenButton onClick={() => setScreen('smilelens')}>Open SmileLens</ScreenButton></div></article>
        <div className="chart-main">
          <ToothVisualization />
          <article className="panel odontogram"><small>Upper Maxillary Arch</small><div className="arch upper">{upper.map((tooth) => <Tooth key={tooth} tooth={tooth} />)}</div><div className="arch lower">{lower.map((tooth) => <Tooth key={tooth} tooth={tooth} selected={tooth === 30} />)}</div><small>Lower Mandibular Arch</small><div className="legend">{['Healthy', 'Filling', 'Crown', 'Area under review', 'Implant', 'Missing'].map((label) => <span key={label}><i />{label}</span>)}</div></article>
        </div>
        <aside className="chart-side"><SelectedToothPanel setScreen={setScreen} /><CopilotInsightCard compact onOpenChart={() => setScreen('chart')} onOpenTimeline={() => setScreen('profile')} /></aside>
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
    <article className={`panel insight-hub ${compact ? 'compact' : ''}`}>
      <div className="panel-title"><div><h2>InsightHub Analytics</h2><p>Executive-ready stories that answer: so what?</p></div></div>
      <div className="insight-grid">{data.analytics.map(([icon, title, metric, explanation, action, module]) => <ActionableInsightCard action={action} explanation={explanation} icon={icon} key={title} metric={metric} module={module} setScreen={setScreen} title={title} />)}</div>
    </article>
  );
}

function ActionableInsightCard({ icon, title, metric, explanation, action, module, setScreen }) {
  const target = module === 'RecallFlow' ? 'patients' : module === 'Treatment Plans' ? 'profile' : module === 'ClaimAssist' ? 'dashboard' : 'dashboard';
  return <section className="actionable-insight"><Icon name={icon} /><div><h3>{title}</h3><strong>{metric}</strong><p>{explanation}</p><ScreenButton onClick={() => setScreen(target)}>{action}</ScreenButton><small>Linked module: {module}</small></div></section>;
}

function CopilotWorkspace({ setScreen, shellProps }) {
  return (
    <Shell screen="copilot" setScreen={setScreen} {...shellProps}>
      <header className="page-head"><h1>DentOS Copilot</h1><p>Powered by Nova Intelligence. Draft workflow support with sources, review states, and clinician control.</p></header>
      <section className="copilot-workspace"><CopilotInsightCard onOpenChart={() => setScreen('chart')} onOpenTimeline={() => setScreen('profile')} /><DailyBrief setScreen={setScreen} /><PatientTimeline compact filter="All activity" setFilter={() => {}} /></section>
    </Shell>
  );
}

function SmileLens({ setScreen, shellProps }) {
  const [viewMode, setViewMode] = useState('patient');
  return (
    <Shell screen="smilelens" setScreen={setScreen} {...shellProps}>
      <section className="smilelens-hero panel vision-layout">
        <div>
          <Badge tone="lavender">SmileLens</Badge>
          <h1>Explain treatment options without overwhelming the patient.</h1>
          <p>Your dentist is reviewing tooth #30 and may discuss options after evaluating imaging, symptoms, and the existing chart entry.</p>
          <div className="smilelens-actions"><ScreenButton><Icon name="download" />Download Summary</ScreenButton><ScreenButton><Icon name="mail" />Email Patient</ScreenButton><ScreenButton><Icon name="compare_arrows" />Compare Options</ScreenButton></div>
        </div>
        <div className="smilelens-stage">
          <ToothVisualization />
          <div className="annotation-layers">
            {['Clinical Notes', 'Imaging', 'History', 'Treatment Consideration', 'Patient Explanation'].map((item, index) => <span key={item} style={{ animationDelay: `${index * 240}ms` }}>{item}</span>)}
          </div>
        </div>
      </section>
      <section className="smilelens-grid">
        <article className="panel treatment-comparison">
          <div className="panel-title"><h2>Treatment Comparison</h2><PatientViewToggle mode={viewMode} setMode={setViewMode} /></div>
          <div className="comparison-cards">
            {[
              ['Monitor', 'Track symptoms and review again if sensitivity changes.', '1 visit', 'Lower immediate cost'],
              ['Restore', 'Discuss a restorative option if clinical review supports it.', '1-2 visits', 'Estimate pending'],
              ['Crown Evaluation', 'Review whether a crown may protect the tooth long term.', '2 visits', 'Insurance estimate needed'],
            ].map(([title, text, visits, estimate]) => <section key={title}><h3>{title}</h3><p>{text}</p><Badge tone="aqua">{visits}</Badge><Badge tone="lavender">{estimate}</Badge></section>)}
          </div>
        </article>
        <article className="panel patient-mode-card premium"><h2>{viewMode === 'patient' ? 'Patient Explanation' : 'Clinician Planning Notes'}</h2><p>{viewMode === 'patient' ? 'Your dentist is reviewing this area because sensitivity has been mentioned more than once. The next step is to look at the tooth, review images, and talk through options in plain language.' : 'Clinician view keeps tooth number, imaging references, prior notes, treatment considerations, and draft documentation controls visible.'}</p><ScreenButton><Icon name="summarize" />Generate Take-Home Summary</ScreenButton></article>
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
  const startDemo = () => { setDemoActive(true); setDemoStep(0); setProfileTab('Overview'); setScreen('dashboard'); };
  const shellProps = {
    startDemo,
    demoProps: {
      active: demoActive,
      step: demoStep,
      setStep: setDemoStep,
      exitDemo: () => setDemoActive(false),
      setProfileTab,
    },
  };
  if (screen === 'login') return <Login setScreen={setScreen} startDemo={startDemo} />;
  if (screen === 'patients') return <Patients setScreen={setScreen} shellProps={shellProps} />;
  if (screen === 'profile') return <Profile setScreen={setScreen} shellProps={shellProps} profileTab={profileTab} setProfileTab={setProfileTab} />;
  if (screen === 'chart') return <Chart setScreen={setScreen} shellProps={shellProps} />;
  if (screen === 'smilelens') return <SmileLens setScreen={setScreen} shellProps={shellProps} />;
  if (screen === 'analytics') return <Analytics setScreen={setScreen} shellProps={shellProps} />;
  if (screen === 'copilot') return <CopilotWorkspace setScreen={setScreen} shellProps={shellProps} />;
  if (screen === 'portal') return <PatientPortal setScreen={setScreen} shellProps={shellProps} />;
  return <Dashboard setScreen={setScreen} shellProps={shellProps} />;
}

createRoot(document.getElementById('root')).render(<App />);
