import { ArrowUp, CalendarClock, CheckCircle2, MessageSquare } from "lucide-react";
import { departments, statusSteps } from "../data/campusData";

export function ComplaintCard({
  complaint,
  currentStudentId,
  hideVote = false,
  isVoted,
  onMarkResolved,
  onUpvote
}) {
  const department = departments[complaint.department];
  const DepartmentIcon = department.icon;
  const currentStep = statusSteps.indexOf(complaint.status);
  const canResolve = complaint.studentId === currentStudentId && complaint.status !== "Resolved";

  return (
    <article className={`complaint-card priority-${complaint.priority.toLowerCase()}`}>
      {hideVote ? (
        <div className="vote-button readonly-votes" aria-label={`${complaint.votes} votes`}>
          <ArrowUp size={19} aria-hidden="true" />
          <strong>{complaint.votes}</strong>
        </div>
      ) : (
        <button
          className={isVoted ? "vote-button voted" : "vote-button"}
          type="button"
          onClick={() => onUpvote(complaint.id)}
          aria-label={`Upvote ${complaint.title}`}
        >
          <ArrowUp size={19} aria-hidden="true" />
          <strong>{complaint.votes}</strong>
        </button>
      )}

      <div className="complaint-content">
        <div className="complaint-meta">
          <span>{complaint.hostel}</span>
          <span>{complaint.studentId}</span>
          <span>{complaint.createdAt}</span>
          <span className="priority-chip">{complaint.priority}</span>
        </div>
        <h3>{complaint.title}</h3>
        <p>{complaint.description}</p>
        <div className="assignment-row">
          <span className="department-pill">
            <DepartmentIcon size={16} aria-hidden="true" />
            {department.label}
          </span>
          <span className="status-pill">
            <CheckCircle2 size={16} aria-hidden="true" />
            {complaint.status} to {department.owner}
          </span>
        </div>
        <div className="status-track" aria-label={`Status: ${complaint.status}`}>
          {statusSteps.map((step, index) => (
            <span className={index <= currentStep ? "done" : ""} key={step}>
              {step}
            </span>
          ))}
        </div>
        <div className="department-response">
          <div>
            <MessageSquare size={16} aria-hidden="true" />
            <strong>{complaint.departmentNote}</strong>
          </div>
          <span>
            <CalendarClock size={16} aria-hidden="true" />
            {complaint.eta}
          </span>
        </div>
        {canResolve ? (
          <button className="resolve-button" type="button" onClick={() => onMarkResolved(complaint.id)}>
            <CheckCircle2 size={16} aria-hidden="true" />
            Mark resolved
          </button>
        ) : null}
      </div>
    </article>
  );
}
