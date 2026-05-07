import { LogOut, Megaphone } from "lucide-react";

export function Hero({ stats, studentId, onLogout }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="brand-mark">
          <Megaphone size={28} aria-hidden="true" />
          <span>CampusVoice</span>
        </div>
        <h1>Raise hostel and college issues in one disciplined queue.</h1>
        <p>
          Students can submit concerns, the frontend predicts the right office, screens
          unsafe language, and lets the campus community upvote urgent complaints.
        </p>
      </div>
      <div className="hero-panel" aria-label="CampusVoice summary">
        <div className="student-session">
          <span>Signed in as</span>
          <strong>{studentId}</strong>
          <button type="button" onClick={onLogout} aria-label="Log out">
            <LogOut size={17} aria-hidden="true" />
          </button>
        </div>
        <Metric value={stats.total} label="Active complaints" />
        <Metric value={stats.routed} label="Sent to departments" />
        <Metric value={stats.totalVotes} label="Student upvotes" />
        <Metric value={stats.urgent} label="High priority signals" className="alert-metric" />
      </div>
    </section>
  );
}

function Metric({ value, label, className = "" }) {
  return (
    <div className={`metric ${className}`}>
      <span>{value}</span>
      <small>{label}</small>
    </div>
  );
}
