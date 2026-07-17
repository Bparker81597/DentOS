import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  FileText,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  MessageSquareText,
  ScanLine,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound,
} from 'lucide-react';
import './styles.css';

const appointments = [
  { time: '8:00', patient: 'Maya Hart', provider: 'Dr. Kim', room: 'Chair 1', kind: 'Crown prep', status: 'Ready' },
  { time: '8:30', patient: 'Owen Brooks', provider: 'Dr. Patel', room: 'Chair 4', kind: 'Hygiene', status: 'In chair' },
  { time: '9:15', patient: 'Lina Chen', provider: 'Dr. Kim', room: 'Chair 2', kind: 'Implant consult', status: 'Forms' },
  { time: '10:00', patient: 'Marcus Lee', provider: 'Dr. Rivera', room: 'Chair 5', kind: 'Emergency', status: 'X-ray' },
];

const stats = [
  { label: 'Patients today', value: '38', delta: '+12%', icon: UsersRound },
  { label: 'Production', value: '$24.8k', delta: '+8%', icon: CircleDollarSign },
  { label: 'On-time flow', value: '94%', delta: '+5%', icon: Gauge },
  { label: 'Open claims', value: '17', delta: '-6', icon: FileText },
];

const tasks = [
  'Verify insurance for 10:45 implant consult',
  'Send post-op instructions to Casey Monroe',
  'Review unsigned treatment plan for room 3',
  'Confirm lab case arrival for tomorrow morning',
];

const treatmentPlan = [
  { title: 'Diagnostics', detail: 'Bitewings, intraoral scan, periodontal chart', progress: 100 },
  { title: 'Treatment', detail: 'Crown prep, temp, shade match, lab submission', progress: 72 },
  { title: 'Follow-up', detail: 'Seat crown, occlusion check, hygiene recall', progress: 34 },
];

function App() {
  return (
    <main className="shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={24} /></div>
          <div>
            <p>DentOS</p>
            <span>Practice Command Center</span>
          </div>
        </div>
        <nav>
          {[
            [LayoutDashboard, 'Dashboard'],
            [CalendarDays, 'Schedule'],
            [ScanLine, 'Imaging'],
            [ClipboardList, 'Treatment'],
            [MessageSquareText, 'Messages'],
            [Settings, 'Settings'],
          ].map(([Icon, label]) => (
            <button className={label === 'Dashboard' ? 'active' : ''} key={label}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Friday, July 17</p>
            <h1>DentOS</h1>
          </div>
          <div className="search">
            <Search size={18} />
            <span>Search patients, claims, treatment plans</span>
          </div>
        </header>

        <section className="hero-band">
          <div className="hero-copy">
            <p className="eyebrow">Live Practice Flow</p>
            <h2>Every chair, claim, and clinical handoff in one place.</h2>
            <div className="hero-actions">
              <button><Sparkles size={18} /> Optimize day</button>
              <button className="ghost"><ShieldCheck size={18} /> Audit readiness</button>
            </div>
          </div>
          <div className="hero-visual" aria-label="Dental operations visualization">
            <div className="scan-card">
              <Stethoscope size={34} />
              <span>Op 2</span>
              <strong>Implant consult</strong>
            </div>
            <div className="pulse pulse-one" />
            <div className="pulse pulse-two" />
            <div className="tooth-grid">
              {Array.from({ length: 16 }).map((_, index) => <i key={index} />)}
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {stats.map(({ label, value, delta, icon: Icon }) => (
            <article className="stat-card" key={label}>
              <Icon size={20} />
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{delta}</small>
            </article>
          ))}
        </section>

        <section className="content-grid">
          <article className="panel schedule">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Chair Schedule</p>
                <h3>Morning clinical flow</h3>
              </div>
              <button className="icon-button" aria-label="Open schedule"><ChevronRight size={20} /></button>
            </div>
            <div className="appointment-list">
              {appointments.map((appt) => (
                <div className="appointment" key={`${appt.time}-${appt.patient}`}>
                  <time>{appt.time}</time>
                  <div>
                    <strong>{appt.patient}</strong>
                    <span>{appt.kind} with {appt.provider}</span>
                  </div>
                  <p>{appt.room}</p>
                  <em>{appt.status}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Treatment Pipeline</p>
                <h3>Crown workflow</h3>
              </div>
              <Activity size={22} />
            </div>
            <div className="pipeline">
              {treatmentPlan.map((item) => (
                <div className="stage" key={item.title}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </div>
                  <div className="bar"><i style={{ width: `${item.progress}%` }} /></div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel tasks">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Operations</p>
                <h3>Priority tasks</h3>
              </div>
              <Clock3 size={22} />
            </div>
            {tasks.map((task) => (
              <label className="task" key={task}>
                <input type="checkbox" />
                <span>{task}</span>
              </label>
            ))}
          </article>

          <article className="panel insight">
            <CheckCircle2 size={28} />
            <p className="eyebrow">Revenue Cycle</p>
            <h3>11 claims are ready to submit with clean attachments.</h3>
            <button>Review batch</button>
          </article>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
