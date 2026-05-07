import { blockedWords, departments } from "../data/campusData";

export function moderateText(value) {
  const lower = value.toLowerCase();
  return blockedWords.filter((word) => new RegExp(`\\b${word}\\b`, "i").test(lower));
}

export function routeComplaint(text) {
  const normalized = text.toLowerCase();
  const match = Object.entries(departments).find(([, department]) =>
    department.keywords.some((keyword) => normalized.includes(keyword))
  );

  return match ? match[0] : "administration";
}

export function priorityScore(priority) {
  return { Low: 1, Medium: 2, High: 3, Urgent: 4 }[priority] ?? 1;
}

export function createComplaint({ form, studentId }) {
  const department = routeComplaint(`${form.title} ${form.description}`);

  return {
    id: Date.now(),
    title: form.title.trim(),
    description: form.description.trim(),
    hostel: form.hostel.trim(),
    studentId,
    department,
    status: department === "administration" ? "Open" : "Assigned",
    priority: form.priority,
    category: departments[department].label.replace("Hostel ", "").replace(" Office", ""),
    eta: form.priority === "Urgent" ? "Needs same-day attention" : "Queued for department review",
    departmentNote: "New complaint received. Department response will appear here.",
    votes: 1,
    createdAt: "Just now"
  };
}
