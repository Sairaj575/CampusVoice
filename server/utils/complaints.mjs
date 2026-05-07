import { blockedWords, departments } from "../config/staticData.mjs";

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

export function getCategory(departmentKey) {
  return departments[departmentKey].label.replace("Hostel ", "").replace(" Office", "");
}

export function inferPriority(text) {
  const normalized = text.toLowerCase();

  const urgentWords = [
    "urgent",
    "emergency",
    "fire",
    "spark",
    "shock",
    "current",
    "danger",
    "leakage",
    "flood",
    "broken lock",
    "security"
  ];

  const highWords = [
    "not working",
    "stopped",
    "broken",
    "disconnect",
    "no water",
    "no internet",
    "blocked",
    "unsafe"
  ];

  if (urgentWords.some((word) => normalized.includes(word))) {
    return "Urgent";
  }

  if (highWords.some((word) => normalized.includes(word))) {
    return "High";
  }

  if (normalized.length > 180) {
    return "Medium";
  }

  return "Low";
}

export function statusMeta(status) {
  const values = {
    Open: {
      eta: "Waiting for desk review",
      departmentNote: "Complaint has been moved back to the open queue."
    },
    Assigned: {
      eta: "Assigned for department action",
      departmentNote: "Department has assigned this complaint for work."
    },
    "In Review": {
      eta: "Review in progress",
      departmentNote: "Department is checking the issue and required action."
    },
    Resolved: {
      eta: "Completed",
      departmentNote: "Issue marked resolved."
    }
  };

  return values[status];
}
