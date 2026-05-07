const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000/api";
const TOKEN_KEY = "campusvoice_token";
const USER_KEY = "campusvoice_user";

export function getStoredSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  const userText = localStorage.getItem(USER_KEY);

  if (!token || !userText) {
    return null;
  }

  try {
    return { token, user: JSON.parse(userText) };
  } catch {
    clearStoredSession();
    return null;
  }
}

export function storeSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export function normalizeComplaint(complaint) {
  return {
    ...complaint,
    id: complaint._id || complaint.id,
    votes: complaint.votes ?? complaint.votedBy?.length ?? 0,
    createdAt: complaint.createdAt ? new Date(complaint.createdAt).toLocaleString() : "Just now",
    createdAtValue: complaint.createdAt ? new Date(complaint.createdAt).getTime() : Date.now()
  };
}
