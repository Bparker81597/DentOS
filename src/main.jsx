import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  ['dashboard', 'Dashboard', 'dashboard'],
  ['group', 'Patients', 'patients'],
  ['calendar_month', 'Schedule', 'dashboard'],
  ['dentistry', 'Clinical', 'chart'],
  ['image', 'Imaging', 'profile'],
  ['assignment', 'Treatment Plans', 'profile'],
  ['sync', 'RecallFlow', 'patients'],
  ['payments', 'ClaimAssist', 'dashboard'],
  ['analytics', 'Analytics', 'dashboard'],
  ['auto_awesome', 'NovaDental AI', 'profile'],
];

const patients = [
  {
    initials: 'JD',
    name: 'Jane Doe',
    meta: 'Age: 32 - ID: #PT-8821',
    status: 'Active Patient',
    alert: 'Penicillin',
    next: 'Oct 12, 09:00 AM',
    last: 'Sep 15, 2023',
    provider: 'Dr. Smith',
    context: 'Routine Check',
    balance: '$1,240.00',
    plan: 'Bridge Prep Pending',
  },
  {
    initials: 'AM',
    name: 'Arthur Miller',
    meta: 'Age: 74 - ID: #PT-9012',
    status: 'Recall Overdue',
    alert: 'High Risk',
    next: 'Not Scheduled',
    last: 'Mar 02, 2023',
    provider: 'Dr. Varma',
    context: 'Hygiene Only',
    balance: '$0.00',
    plan: 'All Cleared',
  },
  {
    initials: 'RK',
    name: 'Rebecca Kim',
    meta: 'Age: 28 - ID: #PT-1123',
    status: 'High Priority',
    alert: 'Latex Allergy',
    next: 'Today, 02:30 PM',
    last: 'Oct 01, 2023',
    provider: 'Dr. Smith',
    context: 'Emergency',
    balance: '$4,850.00',
    plan: 'Root Canal + Crown',
  },
];

const appointments = [
  ['09:00 AM', 'Johnathan Doe', 'Crown Prep', 'Dr. Smith', 'Operatory 1', 'In Chair'],
  ['09:45 AM', 'Maria Rodriguez', 'Hygiene', 'Hyg. Kelly', 'Hygiene 1', 'Checked In'],
  ['10:30 AM', 'Samuel Jackson', 'Root Canal', 'Dr. Smith', 'Operatory 2', 'Confirmed'],
];

function Icon({ name, fill = false }) {
  return (
    <span className="material-symbols-outlined" style={{ fontVariationSettings: fill ? "'FILL' 1" : undefined }}>
      {name}
    </span>
  );
}

function Sidebar({ screen, setScreen }) {
  return (
    <aside className="side-nav">
      <button className="brand" onClick={() => setScreen('dashboard')} type="button">
        <span className="brand-icon"><Icon name="dentistry" fill /></span>
        <span>
          <strong>PTL DentOS</strong>
          <small>Clinical Intelligence</small>
        </span>
      </button>
      <nav className="nav-list">
        {navItems.map(([icon, label, target]) => (
          <button
            className={screen === target || (screen === 'profile' && target === 'patients') ? 'active' : ''}
            key={label}
            onClick={() => setScreen(target)}
            type="button"
          >
            <Icon name={icon} fill={screen === target} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="side-card">
        <Icon name="verified" fill />
        <div>
          <strong>Clinical Sync</strong>
          <span><i /></span>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ setScreen }) {
  return (
    <header className="top-bar">
      <label className="search-box">
        <Icon name="search" />
        <input placeholder="Search patients, charts, or clinical notes..." />
      </label>
      <div className="top-actions">
        <button type="button" aria-label="Notifications"><Icon name="notifications" /></button>
        <button type="button" aria-label="Help"><Icon name="help" /></button>
        <button className="primary-pill" onClick={() => setScreen('patients')} type="button">
          <Icon name="add" />
          Add New Patient
        </button>
        <div className="user">
          <span>
            <strong>Dr. Smith</strong>
            <small>Lead Clinician</small>
          </span>
          <img alt="Dr. Smith" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=160&q=80" />
        </div>
      </div>
    </header>
  );
}

function Shell({ screen, setScreen, children }) {
  return (
    <>
      <Sidebar screen={screen} setScreen={setScreen} />
      <TopBar setScreen={setScreen} />
      <main className="content">{children}</main>
      <MobileNav screen={screen} setScreen={setScreen} />
    </>
  );
}

function MobileNav({ screen, setScreen }) {
  return (
    <nav className="mobile-nav">
      {[
        ['calendar_today', 'Schedule', 'dashboard'],
        ['person', 'Patients', 'patients'],
        ['query_stats', 'Analytics', 'dashboard'],
        ['auto_awesome', 'Nova AI', 'profile'],
      ].map(([icon, label, target]) => (
        <button className={screen === target ? 'active' : ''} key={label} onClick={() => setScreen(target)} type="button">
          <Icon name={icon} fill={screen === target} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function Login({ setScreen }) {
  const [visible, setVisible] = useState(false);
  return (
    <main className="login-screen">
      <section className="login-art">
        <div className="art-card">
          <img
            alt="AI dental model visualization"
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80"
          />
          <div className="glass-strip">
            <span className="round-icon"><Icon name="auto_awesome" fill /></span>
            <div>
              <small>Neural Engine</small>
              <strong>Active Analysis</strong>
            </div>
            <em>99.8% Accuracy</em>
          </div>
        </div>
        <p className="copyright">PARKER TECH LABS 2024 - CLINICAL INTELLIGENCE LAYER</p>
      </section>
      <section className="login-form">
        <button className="brand login-brand" onClick={() => setScreen('dashboard')} type="button">
          <span className="brand-icon"><Icon name="dentistry" fill /></span>
          <span>
            <strong>PTL DentOS</strong>
            <small>Clinical Intelligence</small>
          </span>
        </button>
        <form onSubmit={(event) => { event.preventDefault(); setScreen('dashboard'); }}>
          <h1>Sign in to your practice</h1>
          <p>The Intelligent AI Copilot for Modern Dentistry</p>
          <label>
            <span>Workspace Email</span>
            <div className="input-wrap"><Icon name="mail" /><input type="email" placeholder="name@practice.com" /></div>
          </label>
          <label>
            <span>Security Password</span>
            <div className="input-wrap">
              <Icon name="lock" />
              <input type={visible ? 'text' : 'password'} placeholder="password" />
              <button onClick={() => setVisible(!visible)} type="button"><Icon name={visible ? 'visibility_off' : 'visibility'} /></button>
            </div>
          </label>
          <label className="check-row"><input type="checkbox" />Remember this device for 30 days</label>
          <button className="submit" type="submit">Sign in to Workspace <Icon name="arrow_forward" /></button>
        </form>
        <div className="security-note">
          <Icon name="auto_awesome" fill />
          <span><strong>Nova AI Security Enabled</strong>Your session is protected by Parker Tech Labs' zero-trust dental cloud architecture.</span>
        </div>
      </section>
    </main>
  );
}

function Dashboard({ setScreen }) {
  const cards = [
    ['calendar_today', "Today's Schedule", '18 Patients', '+2 walk-ins'],
    ['auto_awesome', 'AI Alerts', '3 Priority', 'Nova'],
    ['payments', 'Production Today', '$12,750', '+12%'],
    ['person_add', 'New Patients', '2 Profiles', 'Today'],
  ];
  return (
    <Shell screen="dashboard" setScreen={setScreen}>
      <header className="page-head">
        <h1>Good morning, Dr. Smith</h1>
        <p>Practice performance is up 12% compared to last Tuesday.</p>
      </header>
      <section className="metric-grid">
        {cards.map(([icon, label, value, tag], index) => (
          <article className={index === 1 ? 'metric ai-card' : 'metric'} key={label}>
            <span className="tile-icon"><Icon name={icon} fill={index === 1} /></span>
            <small>{tag}</small>
            <p>{label}</p>
            <strong>{value}</strong>
          </article>
        ))}
      </section>
      <section className="dashboard-grid">
        <article className="panel health-panel">
          <h2>Practice Health Score</h2>
          <div className="gauge"><span>92</span><small>Excellent</small></div>
          <p>Highest growth month in 2024. Clinical efficiency is at 98%.</p>
        </article>
        <article className="panel ai-brief">
          <div className="panel-title"><h2>NovaDental AI Daily Brief</h2><button>View Full Report</button></div>
          <div className="brief-grid">
            <div className="brief-item"><Icon name="sync" /><strong>Two overdue recalls</strong><span>Priority patients with complex treatment plans need outreach.</span></div>
            <div className="brief-item"><Icon name="verified_user" /><strong>One insurance authorization pending</strong><span>Sarah Miller's implant auth needs secondary documentation.</span></div>
            <blockquote>Imaging analysis from yesterday shows potential sub-gingival decay on patient 4022.</blockquote>
          </div>
        </article>
        <article className="panel table-panel appointments">
          <div className="panel-title"><h2>Upcoming Appointments</h2><button><Icon name="filter_list" /></button></div>
          <table>
            <thead><tr><th>Time</th><th>Patient</th><th>Type</th><th>Provider</th><th>Room</th><th>Status</th></tr></thead>
            <tbody>{appointments.map((row) => <tr key={row.join()}>{row.map((cell, index) => <td key={cell} data-label={['Time', 'Patient', 'Type', 'Provider', 'Room', 'Status'][index]}>{index === 5 ? <mark>{cell}</mark> : cell}</td>)}</tr>)}</tbody>
          </table>
        </article>
        <article className="panel image-stack">
          <h2>Recent Imaging</h2>
          {['Bitewing Left', 'Panoramic', 'Periapical 4022'].map((label, index) => (
            <button key={label} type="button">
              <img alt={label} src={`https://images.unsplash.com/photo-${index === 0 ? '1588776814546-1ffcf47267a5' : index === 1 ? '1629909615184-74f495363b67' : '1606811841689-23dfddce3e95'}?auto=format&fit=crop&w=520&q=80`} />
              <span>{label}<small>{index === 0 ? '2m ago' : index === 1 ? '15m ago' : '1h ago'}</small></span>
            </button>
          ))}
        </article>
        <article className="panel chart-panel">
          <div className="panel-title"><div><h2>Treatment Category Volume</h2><p>Last 30 Days Activity</p></div></div>
          <div className="bars">{[60, 75, 45, 90, 70, 30].map((height, index) => <i key={index} style={{ height: `${height}%` }}><span>{['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][index]}</span></i>)}</div>
        </article>
      </section>
    </Shell>
  );
}

function Patients({ setScreen }) {
  return (
    <Shell screen="patients" setScreen={setScreen}>
      <header className="page-row">
        <div><h1>Patient Directory</h1><p>Manage and monitor 1,248 active clinical records</p></div>
        <div className="chips">{['All Patients', 'Active', 'Inactive', 'Overdue', 'High Priority'].map((chip, i) => <button className={i === 0 ? 'selected' : ''} key={chip}>{chip}</button>)}</div>
      </header>
      <section className="insight-bar">
        <Icon name="auto_awesome" fill />
        <div><strong>Nova AI Insight</strong><p>There are <b>8 patients</b> with pending high-value treatment plans who have not had a recall in 6 months.</p></div>
        <button>Generate Reachout Campaign</button>
      </section>
      <section className="panel table-panel patient-table">
        <table>
          <thead><tr><th>Patient Details</th><th>Status & Alerts</th><th>Visits</th><th>Clinical Context</th><th>Outstanding</th><th>Actions</th></tr></thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.name} onClick={() => setScreen('profile')}>
                <td data-label="Patient"><div className="patient-cell"><span>{patient.initials}</span><div><strong>{patient.name}</strong><small>{patient.meta}</small></div></div></td>
                <td data-label="Status"><div className="tag-stack"><mark>{patient.status}</mark><em>{patient.alert}</em></div></td>
                <td data-label="Visits"><strong>{patient.next}</strong><small>Last: {patient.last}</small></td>
                <td data-label="Context"><strong>{patient.provider}</strong><small className="bubble">{patient.context}</small></td>
                <td data-label="Outstanding"><strong className="money">{patient.balance}</strong><small>{patient.plan}</small></td>
                <td data-label="Actions"><div className="row-actions">{['person', 'chat', 'calendar_add_on', 'clinical_notes'].map((icon) => <button key={icon}><Icon name={icon} /></button>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
        <footer className="pagination"><p>Showing <b>1 - 25</b> of 1,248 patients</p><div>{['chevron_left', '1', '2', '3', '...', '50', 'chevron_right'].map((item) => <button key={item}>{item.includes('chevron') ? <Icon name={item} /> : item}</button>)}</div></footer>
      </section>
    </Shell>
  );
}

function Profile({ setScreen }) {
  return (
    <Shell screen="profile" setScreen={setScreen}>
      <section className="patient-hero panel">
        <img alt="Sarah Johnson" src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=320&q=80" />
        <div>
          <h1>Sarah Johnson <span>ID: #SJ-88021</span></h1>
          <div className="profile-facts">
            {['34 / May 12, 1990', 'Dr. Michael Smith', '(555) 123-4567', 'Delta Dental Premier'].map((fact, index) => <p key={fact}><small>{['Age / DOB', 'Provider', 'Contact', 'Insurance'][index]}</small><strong>{fact}</strong></p>)}
          </div>
        </div>
        <div className="hero-actions"><button onClick={() => setScreen('chart')}><Icon name="add" />New Appointment</button><button>Edit Profile</button></div>
      </section>
      <nav className="tabs">{['Overview', 'History', 'Clinical', 'Imaging', 'Treatment', 'Financial', 'Files', 'Messages'].map((tab, i) => <button className={i === 0 ? 'active' : ''} key={tab}>{tab}</button>)}</nav>
      <section className="profile-grid">
        <div className="left-stack">
          <div className="mini-grid">
            <article className="panel score"><small>Smile Score</small><strong>87</strong><span>+4 pts vs last month</span><i /></article>
            <article className="panel"><small>Visits</small><strong>Mar 20, 2024</strong><span>Next visit</span></article>
            <article className="panel"><small>Balance</small><strong>$142.00</strong><span>Co-pay pending</span></article>
          </div>
          <article className="panel ai-brief">
            <div className="panel-title"><h2>NovaDental AI Intelligence</h2><button>Ask Nova</button></div>
            <blockquote>Patient has reported sensitivity near tooth #30. AI analysis shows a Grade 2 radiolucency on the distal-occlusal surface.</blockquote>
            <div className="action-row"><button onClick={() => setScreen('chart')}><Icon name="image_search" />Review Imaging</button><button>Generate Summary</button><button>Create Explanation</button></div>
          </article>
          <DentalChartPreview setScreen={setScreen} />
        </div>
        <aside className="right-stack">
          <InfoPanel title="Medical Alerts" icon="warning" alert items={['Penicillin Allergy - severe reaction reported 2018', 'Asthma - seasonal, carries Albuterol inhaler']} />
          <InfoPanel title="Active Treatment" icon="task_alt" items={['Tooth #30 MO Composite - $285.00', 'Prophylaxis Cleaning - $120.00']} />
          <InfoPanel title="Recent Activity" icon="history" items={['Jan 12, 2024 - Bitewing X-Rays Taken', 'Dec 05, 2023 - Insurance Verification', 'Nov 22, 2023 - Patient Messaging']} />
        </aside>
      </section>
    </Shell>
  );
}

function InfoPanel({ title, icon, items, alert = false }) {
  return (
    <article className={`panel info-panel ${alert ? 'danger' : ''}`}>
      <h2><Icon name={icon} fill={alert} />{title}</h2>
      {items.map((item) => <p key={item}>{item}</p>)}
    </article>
  );
}

function DentalChartPreview({ setScreen }) {
  return (
    <article className="panel odontogram-preview">
      <div className="panel-title"><h2>Digital Dental Chart</h2><button onClick={() => setScreen('chart')}>Open Chart</button></div>
      <div className="teeth-simple">
        {[1, 2, 3, '...', 16, 32, 31, 30, '...', 17].map((tooth) => <button className={tooth === 30 ? 'decay' : tooth === 3 ? 'filled' : ''} key={`${tooth}`}>{tooth}</button>)}
      </div>
    </article>
  );
}

function Chart({ setScreen }) {
  const upper = [1, '2-13', 14, 15];
  const lower = [32, 31, 30, 29, '28-17'];
  return (
    <Shell screen="chart" setScreen={setScreen}>
      <section className="chart-workspace">
        <div className="chart-main">
          <article className="panel chart-header">
            <div><h1>Interactive Odontogram</h1><p>Last updated 2 days ago by Dr. Sarah Smith</p></div>
            <div><button><Icon name="add" />Add Finding</button><button>Export</button></div>
          </article>
          <article className="panel odontogram">
            <small>Upper Maxillary Arch</small>
            <div className="arch upper">{upper.map((tooth) => <Tooth key={tooth} tooth={tooth} />)}</div>
            <div className="arch lower">{lower.map((tooth) => <Tooth key={tooth} tooth={tooth} selected={tooth === 30} />)}</div>
            <small>Lower Mandibular Arch</small>
            <div className="legend">{['Healthy', 'Filling', 'Crown', 'Decay', 'Implant', 'Missing'].map((label) => <span key={label}><i />{label}</span>)}</div>
          </article>
        </div>
        <aside className="chart-side">
          <article className="panel tooth-detail">
            <div className="panel-title"><div><small>Tooth #30</small><h2>Clinical Insight</h2></div><Icon name="dentistry" fill /></div>
            <div className="alert-box"><Icon name="warning" /><strong>Active Decay Identified</strong><p>Nova AI detected suspicious radiolucency in distal cervical region.</p></div>
            <div className="data-grid"><p><small>Current Status</small><strong>Infection Risk</strong></p><p><small>Procedure Count</small><strong>3 Historical</strong></p></div>
            <h3>Procedure History</h3>
            <ul><li>Composite Filling - Oct 2022</li><li>Routine Scaling - May 2021</li></ul>
            <h3>Recent Imaging</h3>
            <div className="xray-grid">
              <img alt="Molar x-ray" src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=300&q=80" />
              <img alt="Dental clinical close-up" src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=300&q=80" />
              <button><Icon name="add_a_photo" /></button>
            </div>
            <div className="treatment-box"><strong>Endodontic Consultation</strong><span>Evaluate for root canal vs extraction</span><button>Schedule Appointment</button></div>
          </article>
          <article className="panel risk-card"><h2>Patient Risk Profile</h2><span>Caries Risk <b>High</b><i style={{ width: '85%' }} /></span><span>Periodontal Stability <b>Stable</b><i style={{ width: '30%' }} /></span></article>
        </aside>
      </section>
    </Shell>
  );
}

function Tooth({ tooth, selected = false }) {
  const className = [
    'tooth',
    selected ? 'selected decay' : '',
    tooth === 14 ? 'implant' : '',
    tooth === 15 ? 'crown' : '',
    tooth === 31 ? 'filling' : '',
    tooth === 32 ? 'missing' : '',
    String(tooth).includes('-') ? 'range' : '',
  ].filter(Boolean).join(' ');
  return <button className={className} type="button"><span>{tooth}</span><Icon name={String(tooth).includes('-') ? 'more_horiz' : 'dentistry'} fill={selected} /></button>;
}

function App() {
  const [screen, setScreen] = useState('login');
  if (screen === 'login') return <Login setScreen={setScreen} />;
  if (screen === 'patients') return <Patients setScreen={setScreen} />;
  if (screen === 'profile') return <Profile setScreen={setScreen} />;
  if (screen === 'chart') return <Chart setScreen={setScreen} />;
  return <Dashboard setScreen={setScreen} />;
}

createRoot(document.getElementById('root')).render(<App />);
