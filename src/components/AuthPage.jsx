import {
  Bell,
  Building2,
  CheckCircle2,
  CircleArrowRight,
  ClipboardList,
  IdCard,
  Mail,
  Megaphone,
  Phone,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Wifi,
  Wrench,
  Zap
} from "lucide-react";

export function AuthPage({
  authMode,
  authError,
  authRole,
  departmentLoginForm,
  loginForm,
  registerForm,
  onAuthModeChange,
  onAuthRoleChange,
  onDepartmentLoginChange,
  onDepartmentLoginSubmit,
  onLoginChange,
  onRegisterChange,
  onLoginSubmit,
  onRegisterSubmit
}) {
  function openStudentLogin() {
    onAuthRoleChange("student");
    onAuthModeChange("login");
  }

  function openStudentRegister() {
    onAuthRoleChange("student");
    onAuthModeChange("register");
  }

  return (
    <main className="login-shell">
      <nav className="landing-nav" aria-label="CampusVoice navigation">
        <a className="brand-mark" href="#home">
          <Megaphone size={28} aria-hidden="true" />
          <span>CampusVoice</span>
        </a>
        <div>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#access" onClick={openStudentLogin}>
            Login
          </a>
          <a className="nav-action" href="#access" onClick={openStudentRegister}>
            Register
          </a>
        </div>
      </nav>

      <section className="landing-hero" id="home">
        <div className="landing-copy">
          <div className="brand-mark">
            <Megaphone size={28} aria-hidden="true" />
            <span>CampusVoice</span>
          </div>
          <h1>CampusVoice</h1>
          <p>
            A hostel complaint portal where students report issues, departments manage queues,
            and administrators keep campus services accountable.
          </p>
          <div className="landing-actions">
            <a className="primary-link" href="#access" onClick={openStudentRegister}>
              <UserRound size={18} aria-hidden="true" />
              Register
            </a>
            <a className="secondary-link" href="#access" onClick={openStudentLogin}>
              <CircleArrowRight size={18} aria-hidden="true" />
              Login
            </a>
          </div>
          <div className="login-highlights" aria-label="CampusVoice summary">
            <span>
              <ShieldCheck size={16} aria-hidden="true" />
              Discipline filter
            </span>
            <span>
              <TrendingUp size={16} aria-hidden="true" />
              Upvote urgent issues
            </span>
            <span>
              <Bell size={16} aria-hidden="true" />
              Department tracking
            </span>
          </div>
        </div>

        <div className="landing-visual" aria-label="CampusVoice dashboard preview">
          <div className="visual-topbar">
            <span>Live complaint queue</span>
            <strong>42 active</strong>
          </div>
          <div className="visual-ticket urgent">
            <Zap aria-hidden="true" />
            <div>
              <strong>Electrical</strong>
              <span>Urgent fan and socket issues routed to hostel office</span>
            </div>
          </div>
          <div className="visual-ticket">
            <Wifi aria-hidden="true" />
            <div>
              <strong>Network</strong>
              <span>WiFi complaints grouped for support review</span>
            </div>
          </div>
          <div className="visual-grid">
            <span>
              <Wrench aria-hidden="true" />
              Maintenance
            </span>
            <span>
              <ClipboardList aria-hidden="true" />
              Admin desk
            </span>
          </div>
        </div>
      </section>

      <section className="landing-info" id="about" aria-label="About CampusVoice">
        <div>
          <span className="eyebrow">About</span>
          <h2>Built for faster campus complaint resolution</h2>
        </div>
        <p>
          CampusVoice keeps reports, votes, department assignment, and status changes in one
          place so students and staff work from the same complaint record.
        </p>
      </section>

      <section className="landing-features" aria-label="CampusVoice information">
        <InfoItem icon={Megaphone} title="Student reporting" text="Students submit hostel and campus issues with location details." />
        <InfoItem icon={TrendingUp} title="Community priority" text="Votes show which complaints affect more students." />
        <InfoItem icon={Building2} title="Department queues" text="Department admins update assigned complaints as work moves forward." />
        <InfoItem icon={ShieldCheck} title="Superadmin control" text="The superadmin can monitor, update, and remove complaints when needed." />
      </section>

      <section className="landing-access" id="access" aria-label="CampusVoice access">
        <div className="access-copy">
          <span className="eyebrow">Access</span>
          <h2>Login or create your student account</h2>
          <p>
            Students use the board to raise issues and vote. Department users and the superadmin
            use the same access panel with their department ID.
          </p>
          <div className="access-steps" aria-label="Complaint workflow">
            <span>
              <CheckCircle2 size={16} aria-hidden="true" />
              Submit
            </span>
            <span>
              <CheckCircle2 size={16} aria-hidden="true" />
              Route
            </span>
            <span>
              <CheckCircle2 size={16} aria-hidden="true" />
              Resolve
            </span>
          </div>
        </div>

        <div className="login-card">
          <div className="login-icon" aria-hidden="true">
            {authRole === "student" ? <IdCard size={34} /> : <Building2 size={34} />}
          </div>

          <div className="role-tabs" aria-label="Login role">
            <button
              type="button"
              className={authRole === "student" ? "active" : ""}
              onClick={() => onAuthRoleChange("student")}
            >
              <UserRound size={16} aria-hidden="true" />
              Student
            </button>
            <button
              type="button"
              className={authRole === "department" ? "active" : ""}
              onClick={() => onAuthRoleChange("department")}
            >
              <Building2 size={16} aria-hidden="true" />
              Department
            </button>
          </div>

          {authRole === "department" ? (
            <DepartmentLoginForm
              authError={authError}
              form={departmentLoginForm}
              onChange={onDepartmentLoginChange}
              onSubmit={onDepartmentLoginSubmit}
            />
          ) : (
            <>
              <div className="auth-tabs" aria-label="Authentication mode">
                <button
                  type="button"
                  className={authMode === "login" ? "active" : ""}
                  onClick={() => onAuthModeChange("login")}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={authMode === "register" ? "active" : ""}
                  onClick={() => onAuthModeChange("register")}
                >
                  Register
                </button>
              </div>

              {authMode === "register" ? (
                <RegisterForm
                  authError={authError}
                  form={registerForm}
                  onChange={onRegisterChange}
                  onSubmit={onRegisterSubmit}
                />
              ) : (
                <LoginForm
                  authError={authError}
                  form={loginForm}
                  onChange={onLoginChange}
                  onSubmit={onLoginSubmit}
                />
              )}
            </>
          )}
        </div>
      </section>

      <section className="landing-contact" id="contact" aria-label="Contact CampusVoice">
        <div>
          <span className="eyebrow">Contact</span>
          <h2>Campus support desk</h2>
          <p>For account access, department mapping, or urgent complaint handling, contact the campus support team.</p>
        </div>
        <div className="contact-list">
          <a href="mailto:support@campusvoice.edu">
            <Mail size={18} aria-hidden="true" />
            support@campusvoice.edu
          </a>
          <a href="tel:+910000000000">
            <Phone size={18} aria-hidden="true" />
            +91 00000 00000
          </a>
          <span>
            <Building2 size={18} aria-hidden="true" />
            Student Affairs Desk
          </span>
        </div>
      </section>
    </main>
  );
}

function InfoItem({ icon: Icon, title, text }) {
  return (
    <article className="info-item">
      <Icon size={22} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function DepartmentLoginForm({ authError, form, onChange, onSubmit }) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label>
        Department ID
        <input
          className="student-id-input"
          value={form.department}
          onChange={(event) => onChange("department", event.target.value)}
          placeholder="DEPT-ELEC or SUPER-ADMIN"
          autoFocus
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          placeholder="Enter department password"
          required
        />
      </label>
      {authError ? <p className="login-error">{authError}</p> : null}
      <button className="primary-action" type="submit">
        <ShieldCheck size={18} aria-hidden="true" />
        Login as department admin
      </button>
    </form>
  );
}

function RegisterForm({ authError, form, onChange, onSubmit }) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label>
        Student ID
        <input
          className="student-id-input"
          value={form.studentId}
          onChange={(event) => onChange("studentId", event.target.value)}
          placeholder="Example: STU-22041"
          autoFocus
          required
        />
      </label>
      <label>
        Email ID
        <input
          type="email"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          placeholder="student@campus.edu"
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          placeholder="Minimum 6 characters"
          required
        />
      </label>
      {authError ? <p className="login-error">{authError}</p> : null}
      <button className="primary-action" type="submit">
        <ShieldCheck size={18} aria-hidden="true" />
        Register
      </button>
    </form>
  );
}

function LoginForm({ authError, form, onChange, onSubmit }) {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <label>
        Student ID or Email
        <input
          value={form.identifier}
          onChange={(event) => onChange("identifier", event.target.value)}
          placeholder="STU-22041 or student@campus.edu"
          autoFocus
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          placeholder="Enter password"
          required
        />
      </label>
      {authError ? <p className="login-error">{authError}</p> : null}
      <button className="primary-action" type="submit">
        <ShieldCheck size={18} aria-hidden="true" />
        Login
      </button>
    </form>
  );
}
