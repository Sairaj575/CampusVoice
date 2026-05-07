export const departments = {
  electrical: {
    label: "Hostel Electrical Office",
    owner: "Electrician Team",
    keywords: ["fan", "light", "socket", "electric", "switch", "current", "wiring"]
  },
  network: {
    label: "Hostel Network Office",
    owner: "WiFi Support",
    keywords: ["wifi", "internet", "network", "router", "lan", "speed", "signal"]
  },
  maintenance: {
    label: "Hostel Maintenance Office",
    owner: "Maintenance Staff",
    keywords: ["water", "tap", "bathroom", "door", "window", "clean", "room", "bed"]
  },
  administration: {
    label: "Student Affairs Desk",
    owner: "Admin Coordinator",
    keywords: []
  }
};

export const blockedWords = [
  "abuse",
  "abusive",
  "idiot",
  "stupid",
  "sexual",
  "sex",
  "nude",
  "porn",
  "kill",
  "hate"
];

export const statusSteps = ["Open", "Assigned", "In Review", "Resolved"];
export const priorityOptions = ["Low", "Medium", "High", "Urgent"];

export const demoDepartmentUsers = [
  { department: "electrical", departmentId: "DEPT-ELEC", password: "dept123" },
  { department: "network", departmentId: "DEPT-WIFI", password: "dept123" },
  { department: "maintenance", departmentId: "DEPT-MAINT", password: "dept123" },
  { department: "administration", departmentId: "DEPT-ADMIN", password: "dept123" },
  {
    department: "administration",
    departmentId: "SUPER-ADMIN",
    password: "admin123",
    role: "superadmin",
    name: "Super Admin"
  }
];

export const demoStudents = [
  { studentId: "STU-22041", email: "student@campus.edu", password: "password123" }
];
