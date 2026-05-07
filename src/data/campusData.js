import { Building2, ClipboardList, Wifi, Wrench, Zap } from "lucide-react";

export const departments = {
  electrical: {
    label: "Hostel Electrical Office",
    owner: "Electrician Team",
    icon: Zap,
    keywords: ["fan", "light", "socket", "electric", "switch", "current", "wiring"]
  },
  network: {
    label: "Hostel Network Office",
    owner: "WiFi Support",
    icon: Wifi,
    keywords: ["wifi", "internet", "network", "router", "lan", "speed", "signal"]
  },
  maintenance: {
    label: "Hostel Maintenance Office",
    owner: "Maintenance Staff",
    icon: Wrench,
    keywords: ["water", "tap", "bathroom", "door", "window", "clean", "room", "bed"]
  },
  administration: {
    label: "Student Affairs Desk",
    owner: "Admin Coordinator",
    icon: Building2,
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

export const initialStudents = [
  { studentId: "STU-22041", email: "student@campus.edu", password: "password123" }
];

export const initialDepartmentUsers = [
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

export const initialComplaints = [
  {
    id: 1,
    title: "Ceiling fan not working in B Block room 214",
    description: "The fan has stopped running since yesterday evening and the room is very hot.",
    hostel: "B Block",
    studentId: "STU-22041",
    department: "electrical",
    status: "Assigned",
    priority: "High",
    category: "Electrical",
    eta: "Expected by 4:00 PM",
    departmentNote: "Electrician assigned for room inspection.",
    votes: 42,
    createdAt: "Today, 9:20 AM"
  },
  {
    id: 2,
    title: "WiFi disconnects every few minutes near study hall",
    description: "Internet is unstable during evening study hours and online classes are getting interrupted.",
    hostel: "Central Study Hall",
    studentId: "STU-21108",
    department: "network",
    status: "In Review",
    priority: "High",
    category: "Network",
    eta: "Network audit today",
    departmentNote: "Router load and access point health are being checked.",
    votes: 35,
    createdAt: "Today, 8:45 AM"
  },
  {
    id: 3,
    title: "Water leakage near third floor washroom",
    description: "There is continuous leakage near the washroom entrance and the floor is slippery.",
    hostel: "Girls Hostel C",
    studentId: "STU-23017",
    department: "maintenance",
    status: "Assigned",
    priority: "Urgent",
    category: "Maintenance",
    eta: "Marked for immediate visit",
    departmentNote: "Housekeeping and plumbing team notified.",
    votes: 27,
    createdAt: "Yesterday, 6:10 PM"
  },
  {
    id: 4,
    title: "Hostel gate pass update needed",
    description: "Students need a clearer status after submitting evening gate pass requests.",
    hostel: "Main Hostel",
    studentId: "STU-20114",
    department: "administration",
    status: "Open",
    priority: "Medium",
    category: "Administration",
    eta: "Waiting for desk review",
    departmentNote: "Student affairs desk will review the workflow.",
    votes: 18,
    createdAt: "Yesterday, 4:30 PM"
  }
];

export const priorityOptions = ["Low", "Medium", "High", "Urgent"];
export const statusOptions = ["all", "Open", "Assigned", "In Review", "Resolved"];
export const statusSteps = ["Open", "Assigned", "In Review", "Resolved"];

export const quickIssues = [
  { label: "Fan", text: "Fan not working", icon: Zap },
  { label: "WiFi", text: "WiFi speed is very slow", icon: Wifi },
  { label: "Water", text: "Water leakage near washroom", icon: Wrench },
  { label: "Gate pass", text: "Gate pass status is delayed", icon: ClipboardList }
];
