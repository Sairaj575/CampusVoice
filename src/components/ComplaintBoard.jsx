import {
  AlertTriangle,
  CircleDot,
  Filter,
  Flame,
  History,
  Mail,
  Search,
  Sparkles,
  UserRound
} from "lucide-react";
import { departments, statusOptions } from "../data/campusData";
import { ComplaintCard } from "./ComplaintCard";

export function ComplaintBoard({
  complaints,
  filters,
  myComplaints,
  studentId,
  votedIds,
  onDepartmentFilterChange,
  onMarkResolved,
  onQueryChange,
  onShowMineOnlyChange,
  onSortModeChange,
  onStatusFilterChange,
  onUpvote
}) {
  return (
    <section className="complaints-board">
      <div className="board-toolbar">
        <div className="section-title">
          <div>
            <span className="eyebrow">Live board</span>
            <h2>Student complaints</h2>
          </div>
          <Flame aria-hidden="true" />
        </div>

        <div className="controls">
          <label className="search-control">
            <Search size={17} aria-hidden="true" />
            <input
              value={filters.query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search complaints"
            />
          </label>

          <label className="select-control">
            <Filter size={17} aria-hidden="true" />
            <select value={filters.department} onChange={(event) => onDepartmentFilterChange(event.target.value)}>
              <option value="all">All departments</option>
              {Object.entries(departments).map(([key, department]) => (
                <option key={key} value={key}>
                  {department.label}
                </option>
              ))}
            </select>
          </label>

          <label className="select-control">
            <CircleDot size={17} aria-hidden="true" />
            <select value={filters.status} onChange={(event) => onStatusFilterChange(event.target.value)}>
              {statusOptions.map((status) => (
                <option value={status} key={status}>
                  {status === "all" ? "All statuses" : status}
                </option>
              ))}
            </select>
          </label>

          <div className="segmented-control" aria-label="Sort complaints">
            <button
              type="button"
              className={filters.sortMode === "top" ? "active" : ""}
              onClick={() => onSortModeChange("top")}
            >
              <Sparkles size={15} aria-hidden="true" />
              Top
            </button>
            <button
              type="button"
              className={filters.sortMode === "urgent" ? "active" : ""}
              onClick={() => onSortModeChange("urgent")}
            >
              <AlertTriangle size={15} aria-hidden="true" />
              Urgent
            </button>
            <button
              type="button"
              className={filters.sortMode === "recent" ? "active" : ""}
              onClick={() => onSortModeChange("recent")}
            >
              <History size={15} aria-hidden="true" />
              Recent
            </button>
          </div>
        </div>

        <div className="board-actions">
          <button
            type="button"
            className={filters.showMineOnly ? "mine-toggle active" : "mine-toggle"}
            onClick={() => onShowMineOnlyChange((current) => !current)}
          >
            <UserRound size={16} aria-hidden="true" />
            My complaints ({myComplaints})
          </button>
          <span>{complaints.length} visible</span>
        </div>
      </div>

      <div className="complaint-list">
        {complaints.map((complaint) => (
          <ComplaintCard
            complaint={complaint}
            currentStudentId={studentId}
            isVoted={votedIds.includes(complaint.id)}
            key={complaint.id}
            onMarkResolved={onMarkResolved}
            onUpvote={onUpvote}
          />
        ))}

        {complaints.length === 0 ? (
          <div className="empty-state">
            <Mail size={28} aria-hidden="true" />
            <strong>No complaints match these filters</strong>
            <span>Try clearing the search or changing department and status filters.</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
