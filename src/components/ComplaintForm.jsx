import { AlertTriangle, BadgeCheck, Eye, Send, ShieldCheck } from "lucide-react";
import { departments, quickIssues } from "../data/campusData";

export function ComplaintForm({
  form,
  flagged,
  predictedDepartment,
  onChange,
  onQuickIssue,
  onSubmit
}) {
  const selectedDepartment = form.department || predictedDepartment;
  const SelectedIcon = departments[selectedDepartment].icon;

  return (
    <form className="complaint-form" onSubmit={onSubmit}>
      <div className="section-title">
        <div>
          <span className="eyebrow">New query</span>
          <h2>Submit a complaint</h2>
        </div>
        <ShieldCheck aria-hidden="true" />
      </div>

      <div className="quick-issues" aria-label="Quick issue templates">
        {quickIssues.map((issue) => {
          const IssueIcon = issue.icon;
          return (
            <button type="button" key={issue.label} onClick={() => onQuickIssue(issue)}>
              <IssueIcon size={15} aria-hidden="true" />
              {issue.label}
            </button>
          );
        })}
      </div>

      <label>
        Complaint title
        <input
          name="title"
          value={form.title}
          onChange={onChange}
          placeholder="Example: Fan not working in room 214"
        />
      </label>

      <label>
        Details
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Describe the issue clearly so the department can act on it."
          rows="5"
        />
      </label>

      <label>
        Hostel or location
        <input
          name="hostel"
          value={form.hostel}
          onChange={onChange}
          placeholder="Example: B Block, third floor"
        />
      </label>

      <label>
        Category
        <select name="department" value={selectedDepartment} onChange={onChange}>
          {Object.entries(departments).map(([key, department]) => (
            <option value={key} key={key}>
              {department.label}
            </option>
          ))}
        </select>
      </label>

      <div className={flagged.length ? "moderation blocked" : "moderation"}>
        {flagged.length ? <AlertTriangle aria-hidden="true" /> : <BadgeCheck aria-hidden="true" />}
        <div>
          <strong>{flagged.length ? "Blocked by discipline filter" : "Language check clear"}</strong>
          <span>
            {flagged.length
              ? "Remove abusive or sexual words before submitting."
              : "A real ML model can replace this frontend demo filter later."}
          </span>
        </div>
      </div>

      <div className="routing-preview">
        <SelectedIcon aria-hidden="true" />
        <div>
          <span>{form.department ? "Selected category" : "Predicted category"}</span>
          <strong>{departments[selectedDepartment].label}</strong>
          {form.department ? <small>Prediction was {departments[predictedDepartment].label}</small> : null}
        </div>
      </div>

      <div className="form-footnote">
        <Eye size={16} aria-hidden="true" />
        Your complaint appears publicly with your student ID for accountability.
      </div>

      <button className="primary-action" type="submit">
        <Send size={18} aria-hidden="true" />
        Submit query
      </button>
    </form>
  );
}
