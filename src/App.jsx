import { useEffect, useMemo, useState } from "react";
import { AuthPage } from "./components/AuthPage";
import { ComplaintBoard } from "./components/ComplaintBoard";
import { ComplaintForm } from "./components/ComplaintForm";
import { DepartmentDashboard } from "./components/DepartmentDashboard";
import { DepartmentInsights } from "./components/DepartmentInsights";
import { Hero } from "./components/Hero";
import { departments } from "./data/campusData";
import { apiRequest, clearStoredSession, getStoredSession, normalizeComplaint, storeSession } from "./utils/api";
import { moderateText, priorityScore, routeComplaint } from "./utils/complaints";

const emptyComplaintForm = {
  title: "",
  description: "",
  hostel: "",
  department: ""
};

export function App() {
  const [studentId, setStudentId] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [departmentSession, setDepartmentSession] = useState(null);
  const [authToken, setAuthToken] = useState("");
  const [authRole, setAuthRole] = useState("student");
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [isLoadingComplaints, setIsLoadingComplaints] = useState(false);
  const [registerForm, setRegisterForm] = useState({
    studentId: "",
    email: "",
    password: ""
  });
  const [loginForm, setLoginForm] = useState({
    identifier: "",
    password: ""
  });
  const [departmentLoginForm, setDepartmentLoginForm] = useState({
    department: "",
    password: ""
  });
  const [complaints, setComplaints] = useState([]);
  const [query, setQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortMode, setSortMode] = useState("top");
  const [showMineOnly, setShowMineOnly] = useState(false);
  const [form, setForm] = useState(emptyComplaintForm);
  const [flagged, setFlagged] = useState([]);
  const [votedIds, setVotedIds] = useState([]);

  const predictedDepartment = routeComplaint(`${form.title} ${form.description}`);

  const visibleComplaints = useMemo(() => {
    return complaints
      .filter((item) => {
        const searchTarget = `${item.title} ${item.description} ${item.hostel}`.toLowerCase();
        const matchesQuery = searchTarget.includes(query.toLowerCase());
        const matchesDepartment = departmentFilter === "all" || item.department === departmentFilter;
        const matchesStatus = statusFilter === "all" || item.status === statusFilter;
        const matchesOwner = !showMineOnly || item.studentId === studentId;
        return matchesQuery && matchesDepartment && matchesStatus && matchesOwner;
      })
      .sort((a, b) => {
        if (sortMode === "recent") {
          return b.createdAtValue - a.createdAtValue;
        }

        if (sortMode === "urgent") {
          return priorityScore(b.priority) - priorityScore(a.priority) || b.votes - a.votes;
        }

        return b.votes - a.votes;
      });
  }, [complaints, departmentFilter, query, showMineOnly, sortMode, statusFilter, studentId]);

  useEffect(() => {
    const session = getStoredSession();

    if (!session) {
      return;
    }

    setAuthToken(session.token);

    if (session.user.type === "student") {
      setStudentId(session.user.studentId);
    } else if (session.user.type === "department") {
      setDepartmentId(session.user.department);
      setDepartmentSession(session.user);
    }

    loadComplaints(session.token, session.user);
  }, []);

  const stats = useMemo(() => {
    const totalVotes = complaints.reduce((sum, item) => sum + item.votes, 0);
    const routed = complaints.filter((item) => item.status !== "Open").length;
    const urgent = complaints.filter((item) => item.priority === "Urgent" || item.votes >= 30).length;
    return { total: complaints.length, totalVotes, routed, urgent };
  }, [complaints]);

  const departmentStats = useMemo(() => {
    return Object.entries(departments).map(([key, department]) => {
      const items = complaints.filter((item) => item.department === key);
      return {
        key,
        label: department.label,
        owner: department.owner,
        count: items.length,
        votes: items.reduce((sum, item) => sum + item.votes, 0),
        icon: department.icon
      };
    });
  }, [complaints]);

  const myComplaints = useMemo(
    () => complaints.filter((item) => item.studentId === studentId).length,
    [complaints, studentId]
  );

  const departmentComplaints = useMemo(
    () =>
      complaints
        .filter((item) => departmentSession?.role === "superadmin" || item.department === departmentId)
        .sort((a, b) => priorityScore(b.priority) - priorityScore(a.priority) || b.votes - a.votes),
    [complaints, departmentId, departmentSession]
  );

  function changeAuthRole(nextRole) {
    setAuthRole(nextRole);
    setAuthError("");
    setAuthMode("login");
  }

  function changeAuthMode(nextMode) {
    setAuthMode(nextMode);
    setAuthError("");
  }

  function changeRegisterForm(field, value) {
    setRegisterForm((current) => ({ ...current, [field]: value }));
    setAuthError("");
  }

  function changeLoginForm(field, value) {
    setLoginForm((current) => ({ ...current, [field]: value }));
    setAuthError("");
  }

  function changeDepartmentLoginForm(field, value) {
    setDepartmentLoginForm((current) => ({ ...current, [field]: value }));
    setAuthError("");
  }

  async function loadComplaints(token = authToken, user = null) {
    if (!token) {
      return;
    }

    setIsLoadingComplaints(true);
    try {
      const data = await apiRequest("/complaints", { token });
      const normalizedComplaints = data.complaints.map(normalizeComplaint);
      const activeUser = user || getStoredSession()?.user;
      setComplaints(normalizedComplaints);

      if (activeUser?.type === "student") {
        setVotedIds(
          normalizedComplaints
            .filter((complaint) => complaint.votedBy?.includes(activeUser.studentId))
            .map((complaint) => complaint.id)
        );
      }
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setIsLoadingComplaints(false);
    }
  }

  async function registerStudent(event) {
    event.preventDefault();
    try {
      const session = await apiRequest("/auth/student/register", {
        method: "POST",
        body: registerForm
      });
      storeSession(session);
      setAuthToken(session.token);
      setStudentId(session.user.studentId);
      setAuthError("");
      setRegisterForm({ studentId: "", email: "", password: "" });
      await loadComplaints(session.token, session.user);
    } catch (error) {
      setAuthError(error.message);
    }
  }

  async function loginStudent(event) {
    event.preventDefault();
    try {
      const session = await apiRequest("/auth/student/login", {
        method: "POST",
        body: loginForm
      });
      storeSession(session);
      setAuthToken(session.token);
      setStudentId(session.user.studentId);
      setAuthError("");
      setLoginForm({ identifier: "", password: "" });
      await loadComplaints(session.token, session.user);
    } catch (error) {
      setAuthError(error.message);
    }
  }

  async function loginDepartment(event) {
    event.preventDefault();
    try {
      const session = await apiRequest("/auth/department/login", {
        method: "POST",
        body: departmentLoginForm
      });
      storeSession(session);
      setAuthToken(session.token);
      setDepartmentId(session.user.department);
      setDepartmentSession(session.user);
      setAuthError("");
      setDepartmentLoginForm((current) => ({ ...current, password: "" }));
      await loadComplaints(session.token, session.user);
    } catch (error) {
      setAuthError(error.message);
    }
  }

  function logoutStudent() {
    clearStoredSession();
    setStudentId("");
    setDepartmentId("");
    setDepartmentSession(null);
    setAuthToken("");
    setComplaints([]);
    setLoginForm({ identifier: "", password: "" });
    setDepartmentLoginForm((current) => ({ ...current, password: "" }));
    setVotedIds([]);
  }

  function changeComplaintForm(event) {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setFlagged(moderateText(`${nextForm.title} ${nextForm.description}`));
  }

  async function submitComplaint(event) {
    event.preventDefault();
    const foundFlags = moderateText(`${form.title} ${form.description}`);
    setFlagged(foundFlags);

    if (foundFlags.length > 0 || !form.title.trim() || !form.description.trim() || !form.hostel.trim()) {
      return;
    }

    try {
      const data = await apiRequest("/complaints", {
        method: "POST",
        body: {
          ...form,
          department: form.department || predictedDepartment
        },
        token: authToken
      });
      const complaint = normalizeComplaint(data.complaint);
      setComplaints((current) => [complaint, ...current]);
      setVotedIds((current) => [...current, complaint.id]);
      setForm(emptyComplaintForm);
      setFlagged([]);
      setDepartmentFilter("all");
      setSortMode("recent");
    } catch (error) {
      setFlagged(error.flags || []);
      setAuthError(error.message);
    }
  }

  function applyQuickIssue(issue) {
    const nextForm = { ...form, title: form.title || issue.text };
    setForm(nextForm);
    setFlagged(moderateText(`${nextForm.title} ${nextForm.description}`));
  }

  async function upvoteComplaint(id) {
    try {
      const data = await apiRequest(`/complaints/${id}/upvote`, {
        method: "POST",
        token: authToken
      });
      const updated = normalizeComplaint(data.complaint);
      setComplaints((current) => current.map((item) => (item.id === id ? updated : item)));
      setVotedIds((current) =>
        updated.votedBy?.includes(studentId) ? [...new Set([...current, id])] : current.filter((item) => item !== id)
      );
    } catch (error) {
      setAuthError(error.message);
    }
  }

  async function markResolved(id) {
    await updateDepartmentStatus(id, "Resolved");
  }

  async function updateDepartmentStatus(id, status) {
    try {
      const data = await apiRequest(`/complaints/${id}/status`, {
        method: "PATCH",
        body: { status },
        token: authToken
      });
      const updated = normalizeComplaint(data.complaint);
      setComplaints((current) => current.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      setAuthError(error.message);
    }
  }

  async function deleteComplaint(id) {
    try {
      await apiRequest(`/complaints/${id}`, {
        method: "DELETE",
        token: authToken
      });
      setComplaints((current) => current.filter((item) => item.id !== id));
    } catch (error) {
      setAuthError(error.message);
    }
  }

  function toggleDepartmentFilter(department) {
    setDepartmentFilter((current) => (current === department ? "all" : department));
  }

  if (!studentId && !departmentId) {
    return (
      <AuthPage
        authError={authError}
        authMode={authMode}
        authRole={authRole}
        departmentLoginForm={departmentLoginForm}
        loginForm={loginForm}
        registerForm={registerForm}
        onAuthModeChange={changeAuthMode}
        onAuthRoleChange={changeAuthRole}
        onDepartmentLoginChange={changeDepartmentLoginForm}
        onDepartmentLoginSubmit={loginDepartment}
        onLoginChange={changeLoginForm}
        onLoginSubmit={loginStudent}
        onRegisterChange={changeRegisterForm}
        onRegisterSubmit={registerStudent}
      />
    );
  }

  if (departmentId) {
    return (
      <DepartmentDashboard
        complaints={departmentComplaints}
        departmentKey={departmentId}
        isSuperAdmin={departmentSession?.role === "superadmin"}
        onLogout={logoutStudent}
        onDeleteComplaint={deleteComplaint}
        onStatusChange={updateDepartmentStatus}
        userName={departmentSession?.name}
      />
    );
  }

  return (
    <main className="app-shell">
      <Hero stats={stats} studentId={studentId} onLogout={logoutStudent} />
      <DepartmentInsights
        activeDepartment={departmentFilter}
        departmentStats={departmentStats}
        onDepartmentToggle={toggleDepartmentFilter}
      />

      <section className="workspace">
        <ComplaintForm
          flagged={flagged}
          form={form}
          predictedDepartment={predictedDepartment}
          onChange={changeComplaintForm}
          onQuickIssue={applyQuickIssue}
          onSubmit={submitComplaint}
        />

        <ComplaintBoard
          complaints={isLoadingComplaints ? [] : visibleComplaints}
          filters={{
            department: departmentFilter,
            query,
            showMineOnly,
            sortMode,
            status: statusFilter
          }}
          myComplaints={myComplaints}
          studentId={studentId}
          votedIds={votedIds}
          onDepartmentFilterChange={setDepartmentFilter}
          onMarkResolved={markResolved}
          onQueryChange={setQuery}
          onShowMineOnlyChange={setShowMineOnly}
          onSortModeChange={setSortMode}
          onStatusFilterChange={setStatusFilter}
          onUpvote={upvoteComplaint}
        />
      </section>
    </main>
  );
}
