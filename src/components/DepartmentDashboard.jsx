import { Building2, CheckCircle2, Clock3, LogOut, MessageSquare, ShieldCheck, Trash2 } from "lucide-react";
import { departments, statusSteps } from "../data/campusData";
import { ComplaintCard } from "./ComplaintCard";

export function DepartmentDashboard({
  complaints,
  departmentKey,
  isSuperAdmin = false,
  onDeleteComplaint,
  onLogout,
  onStatusChange,
  userName
}) {
  const department = departments[departmentKey];
  const DepartmentIcon = department.icon;
  const openCount = complaints.filter((item) => item.status !== "Resolved").length;
  const resolvedCount = complaints.filter((item) => item.status === "Resolved").length;
  const sessionName = userName || department.owner;

  return (
    <main className="app-shell">
      <section className="department-hero">
        <div>
          <div className="brand-mark">
            <Building2 size={28} aria-hidden="true" />
            <span>CampusVoice Department</span>
          </div>
          <h1>{isSuperAdmin ? "Super Admin Control" : department.label}</h1>
          <p>
            {isSuperAdmin
              ? "Monitor every department complaint, change any status, and remove invalid complaints."
              : "Review assigned student complaints and update their current progress."}
          </p>
        </div>
        <div className="department-session">
          {isSuperAdmin ? <ShieldCheck size={30} aria-hidden="true" /> : <DepartmentIcon size={30} aria-hidden="true" />}
          <div>
            <span>Signed in as</span>
            <strong>{sessionName}</strong>
          </div>
          <button type="button" onClick={onLogout} aria-label="Log out">
            <LogOut size={17} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="department-summary" aria-label="Department summary">
        <SummaryCard icon={MessageSquare} label={isSuperAdmin ? "Total complaints" : "Assigned complaints"} value={complaints.length} />
        <SummaryCard icon={Clock3} label="Needs action" value={openCount} />
        <SummaryCard icon={CheckCircle2} label="Resolved" value={resolvedCount} />
      </section>

      <section className="department-queue">
        <div className="section-title">
          <div>
            <span className="eyebrow">Department queue</span>
            <h2>{isSuperAdmin ? "All complaints" : "Complaints for your office"}</h2>
          </div>
          <ShieldCheck aria-hidden="true" />
        </div>

        <div className="complaint-list department-list">
          {complaints.map((complaint) => (
            <div className="department-ticket" key={complaint.id}>
              <ComplaintCard
                complaint={complaint}
                currentStudentId=""
                hideVote
                isVoted={false}
                onMarkResolved={() => {}}
                onUpvote={() => {}}
              />
              <div className="department-controls">
                {statusSteps.map((status) => (
                  <button
                    type="button"
                    className={complaint.status === status ? "active" : ""}
                    onClick={() => onStatusChange(complaint.id, status)}
                    key={status}
                  >
                    {status}
                  </button>
                ))}
                {isSuperAdmin ? (
                  <button
                    type="button"
                    className="danger"
                    onClick={() => onDeleteComplaint(complaint.id)}
                    aria-label={`Delete ${complaint.title}`}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    Delete
                  </button>
                ) : null}
              </div>
            </div>
          ))}
          {complaints.length === 0 ? (
            <div className="empty-state">
              <MessageSquare size={28} aria-hidden="true" />
              <strong>No complaints in this queue</strong>
              <span>New routed complaints will appear here.</span>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}

function SummaryCard({ icon: Icon, label, value }) {
  return (
    <div className="department-summary-card">
      <Icon size={22} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
