import { useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { auditEvents, employeeBusinessData,  initialLeaveRequests } from './data/mockEmployees'
import type { LeaveRequest, Role } from './types/iam'
import './styles.css'
import { useAuth } from './hooks/useAuth'
import LoginPage from './LoginPage'

const roleLabels: Record<Role, string> = {
  employee: 'Employee',
  manager: 'Manager',
  'admin': 'HR admin',
}

function App() {
  const auth = useAuth();
  const user = {
  name: auth.claims.preferred_username,
  email: auth.claims.email,
  initials: auth.claims.preferred_username.slice(0, 2).toUpperCase(),
  roles: auth.claims.roles,
}

  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests)
  const [toast, setToast] = useState('');
    if (auth.status === 'Loading') {
    return (
      <div className="login-shell">
        <div className="login-card">
          <p>Loading session…</p>
        </div>
      </div>
    )
  }

  if (auth.status === 'Unauthenticated' || auth.status === 'Error') {
    return <LoginPage />
  }
    const business = employeeBusinessData.find(
  (e) => e.email === user.email
)
if (!business) {
  return (
    <div className="login-shell">
      <div className="login-card">
        <p>No employee record found for {user.email}.</p>
      </div>
    </div>
  )
}


  const pendingRequests = leaveRequests.filter(
    (request) => request.status === 'Pending',
  )
  const expiryLabel = auth.expiry
    ? `${Math.max(0, Math.floor((auth.expiry * 1000 - Date.now()) / 60000))}m remaining`
    : 'Session cleared'

  function flash(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }


  function updateLeave(id: string, status: LeaveRequest['status']) {
    setLeaveRequests((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    )
    flash(`Leave request ${status.toLowerCase()}.`)
  }

  return (
    <div className="app-shell">
      <aside className="side-rail">
        <div className="brand-lockup">
          <div className="brand-mark">
            <i></i>
            <i></i>
            <i></i>
          </div>
          <div>
            <div className="brand-kicker">NEPAL</div>
            <div className="brand-name">IAM Workbench</div>
          </div>
        </div>

        <div className="rail-section-label">Workspace</div>
        <nav className="rail-nav">
          <a className="active">
            <LayoutDashboard size={16} />
            Overview
            <span className="nav-count">01</span>
          </a>
          <a>
            <Users size={16} />
            Directory
          </a>
          <a>
            <KeyRound size={16} />
            Access review
          </a>
          <a>
            <Activity size={16} />
            Audit trail
          </a>
        </nav>

        <div className="rail-bottom">
          <div className="rail-note">
            <div className="rail-note-icon">
              <ShieldCheck size={16} />
            </div>
            <div>
              <strong>Mock environment</strong>
              <span>No provider connected</span>
            </div>
          </div>
          <div className="version-label">WORKBENCH / v0.0.1</div>
        </div>
      </aside>

      <main className="main-canvas">
        <header className="topbar">
          <div>
            <div className="eyebrow">People operations / Access layer</div>
            <h1>
              Employee Management <span>&amp;</span> IAM Workbench
            </h1>
          </div>

          <div className="session-block">
            <div className="session-status">
              <span className="status-dot"></span>
              {auth.status}
              <span className="status-caret">⌄</span>
            </div>
            <div className="user-summary">
              <div className="avatar small">{user.initials}</div>
              <div>
                <strong>{auth.claims.preferred_username}</strong>
                <span>{auth.claims.email}</span>
              </div>
            </div>
            <div className="expiry">
              <span>Access token</span>
              <strong>{expiryLabel}</strong>
            </div>
             <button
    className="quiet-button"
    onClick={() => auth.signOut()}
  >
    Sign out
  </button>
          </div>
        </header>

        <section className="context-strip">
          <div className="context-title">
            <span className="context-index">01</span>
            <div>
              <h2>Overview</h2>
              <p>Review people state and permissions before wiring the provider.</p>
            </div>
          </div>
        
        </section>

       

        <div className="dashboard-grid">
          <section className="primary-column">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Identity / 01</span>
                <h2>My profile</h2>
              </div>
              <span className="section-meta">
                Last synced just now{' '}
                <span className="live-pill">
                  <i></i>Live
                </span>
              </span>
            </div>

            {user.roles.includes('employee') ? (
              <div className="profile-card">
                <div className="profile-top">
                  <div className="avatar large">{user.initials}</div>
                  <div className="profile-main">
                    <div className="profile-name-row">
                      <h3>{user.name}</h3>
                      <span className="lifecycle active">
                        {business.lifecycle}
                      </span>
                    </div>
                    <p>
                      {business.title} <span>·</span>{' '}
                      {business.department}
                    </p>
                    <div className="profile-tags">
                      <span>
                        <UserRound size={13} />
                        {business.location}
                      </span>
                      <span>
                        <BriefcaseBusiness size={13} />
                        Since {business.startDate}
                      </span>
                    </div>
                  </div>
                  <button className="more-button">•••</button>
                </div>

                <div className="profile-details">
                  <div>
                    <span>Work email</span>
                    <strong>{user.email}</strong>
                  </div>
                  <div>
                    <span>Reports to</span>
                    <strong>{business.manager}</strong>
                  </div>
                  <div>
                    <span>Employee ID</span>
                    <strong className="mono">{business.employeeId}</strong>
                  </div>
                </div>

                <div className="profile-footer">
                  <span>
                    <ShieldCheck size={14} />
                    Identity verified by Keycloak
                  </span>
                  <button
                    className="text-button"
                    onClick={() =>
                      flash('Profile detail view is intentionally local-only.')
                    }
                  >
                    View profile <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <Restricted role="employee" />
            )}

            {/* <div className="section-heading leave-heading">
              <div>
                <span className="eyebrow">Time away / 02</span>
                <h2>Leave requests</h2>
              </div>
              <button
                className="text-button"
                onClick={() =>
                  flash('New leave request form is ready for provider wiring.')
                }
              >
                + New request
              </button>
            </div> */}

            {/* {user.roles.includes('employee') ? (
              <div className="table-card">
                <div className="table-header">
                  <span>Request</span>
                  <span>Dates</span>
                  <span>Duration</span>
                  <span>Status</span>
                  <span></span>
                </div>

                {leaveRequests
                  .filter((item) => item.employeeId === business.employeeId)
                  .map((item) => (
                    <div className="table-row" key={item.id}>
                      <div>
                        <strong>{item.type}</strong>
                        <span className="mono">{item.id}</span>
                      </div>
                      <div>
                        <strong>{item.start}</strong>
                        <span>to {item.end}</span>
                      </div>
                      <div>
                        <strong>
                          {item.days} {item.days === 1 ? 'day' : 'days'}
                        </strong>
                      </div>
                      <div>
                        <span
                          className={`status-badge ${item.status.toLowerCase()}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <button className="row-more">···</button>
                    </div>
                  ))}

                <div className="table-footer">
                  Showing{' '}
                  {
                    leaveRequests.filter(
                      (item) => item.employeeId === business.employeeId,
                    ).length
                  }{' '}
                  of{' '}
                  {
                    leaveRequests.filter(
                      (item) => item.employeeId === business.employeeId,
                    ).length
                  }{' '}
                  requests
                  <span>All data is local mock state</span>
                </div>
              </div>
            ) : (
              <Restricted role="employee" />
            )} */}
          </section>

          <aside className="secondary-column">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Team control / 03</span>
                <h2>Manager queue</h2>
              </div>
              <span className="count-badge">
                {pendingRequests.length} pending
              </span>
            </div>

            {user.roles.includes('manager') ? (
              <div className="queue-card">
                {pendingRequests.map((item) => (
                  <div className="queue-item" key={item.id}>
                    <div className="queue-head">
                      <div className="avatar tiny">
                        {item.employeeName
                          .split(' ')
                          .map((part) => part[0])
                          .join('')}
                      </div>
                      <div>
                        <strong>{item.employeeName}</strong>
                        <span>
                          {item.type} <b>·</b> {item.days}d
                        </span>
                      </div>
                      <span className="queue-id mono">{item.id}</span>
                    </div>

                    <div className="queue-dates">
                      <span>{item.start}</span>
                      <span>→</span>
                      <span>{item.end}</span>
                    </div>

                    <p>“{item.note}”</p>

                    <div className="queue-actions">
                      <button
                        className="approve-button"
                        onClick={() => updateLeave(item.id, 'Approved')}
                      >
                        <Check size={14} />
                        Approve
                      </button>
                      <button
                        className="reject-button"
                        onClick={() => updateLeave(item.id, 'Rejected')}
                      >
                        <X size={14} />
                        Reject
                      </button>
                    </div>
                  </div>
                ))}

                {pendingRequests.length === 0 && (
                  <div className="empty-state">
                    <Check size={20} />
                    Queue cleared
                    <br />
                    <span>No pending requests remain.</span>
                  </div>
                )}

              </div>
            ) : (
              <Restricted role="manager" />
            )}

            {user.roles.includes('manager') && (
              <div className="directory-card">
                <div className="directory-head">
                  <div>
                    <span className="eyebrow">Team directory</span>
                    <h3>Product design team</h3>
                  </div>
                  <span className="directory-count">
                    {
                      employeeBusinessData.filter(
                        (item) => item.department === 'Product Design',
                      ).length
                    }{' '}
                    people
                  </span>
                </div>

                {employeeBusinessData
                  .filter((item) => item.department === 'Product Design')
                  .map((item) => (
                    <div className="directory-row" key={item.employeeId}>
                      <div className="avatar tiny">{item.initials}</div>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.title}</span>
                      </div>
                      <span className="directory-location">{item.location}</span>
                      <ArrowUpRight size={14} />
                    </div>
                  ))}
              </div>
            )}

            <div className="section-heading admin-heading">
              <div>
                <span className="eyebrow">People data / 04</span>
                <h2>HR admin view</h2>
              </div>
              <LockKeyhole size={16} className="muted-icon" />
            </div>

            {user.roles.includes('admin') ? (
              <div className="admin-card">
                <div className="admin-table-head">
                  <span>Employee</span>
                  <span>Compensation</span>
                  <span>JML state</span>
                </div>

                {employeeBusinessData.slice(0, 4).map((item) => (
                  <div className="admin-row" key={item.employeeId}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.title}</span>
                    </div>
                    <strong className="salary">{item.salary}</strong>
                    <span
                      className={`lifecycle ${item.lifecycle
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {item.lifecycle}
                    </span>
                  </div>
                ))}

                <div className="admin-footer">
                  Compensation fields visible under{' '}
                  <span className="mono">admin</span> role
                </div>
              </div>
            ) : (
              <Restricted role="admin" />
            )}

            {/* <div className="audit-mini">
              <div className="audit-mini-head">
                <div>
                  <span className="eyebrow">Audit trail</span>
                  <h3>Recent access events</h3>
                </div>
                <button className="icon-button small">
                  <ArrowUpRight size={15} />
                </button>
              </div>

              {auditEvents.slice(0, 3).map((event) => (
                <div className="audit-line" key={event.id}>
                  <span
                    className={`audit-dot ${event.outcome.toLowerCase()}`}
                  ></span>
                  <div>
                    <strong>{event.action}</strong>
                    <span>
                      {event.actor} <b>·</b> {event.timestamp}
                    </span>
                  </div>
                  <span className="audit-outcome">{event.outcome}</span>
                </div>
              ))}
            </div> */}
          </aside>
        </div>
      </main>

      {toast && (
        <div className="toast">
          <Check size={15} />
          {toast}
        </div>
      )}
    </div>
  )
}

function Restricted({ role }: { role: Role }) {
  return (
    <div className="restricted">
      <div className="lock-circle">
        <LockKeyhole size={17} />
      </div>
      <div>
        <strong>Access restricted</strong>
        <span>
          Requires <b>{roleLabels[role]}</b> role to view this section.
        </span>
      </div>
      <span className="restricted-code mono">403 / ROLE_REQUIRED</span>
    </div>
  )
}

export default App