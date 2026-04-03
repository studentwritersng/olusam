const BASE = "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      ...options,
    });
    clearTimeout(timer);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
    return data as T;
  } catch (err: any) {
    clearTimeout(timer);
    if (err.name === "AbortError") throw new Error("Request timed out — is the server running?");
    if (err.message?.includes("fetch")) throw new Error("Cannot connect to server (http://localhost:4000)");
    throw err;
  }
}

// ── Bookings ──────────────────────────────────────────────────────────────────
export interface BookingPayload {
  service: string; consultationType: string; date: string; time: string;
  name: string; email: string; phone: string; company?: string;
  location: string; projectType: string; budget?: string; description?: string;
}

export const createBooking = (payload: BookingPayload) =>
  request<{ success: boolean; id: number }>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ── Contact ───────────────────────────────────────────────────────────────────
export interface ContactPayload {
  name: string; email: string; phone?: string;
  projectType?: string; message: string;
}

export const sendContactMessage = (payload: ContactPayload) =>
  request<{ success: boolean; id: number }>("/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ── Prices ────────────────────────────────────────────────────────────────────
export interface MaterialPrice {
  id: number; label: string; value: string; unit: string;
  change: number; updatedAt: string;
}

export const fetchPrices = () =>
  request<{ success: boolean; data: MaterialPrice[] }>("/api/prices");

// ── Projects ──────────────────────────────────────────────────────────────────
export interface Milestone {
  id: number; projectId: number; label: string; date: string; completed: boolean;
}

export interface Document {
  id: number; projectId: number; name: string; fileUrl: string;
  fileType: string; uploadedAt: string;
}

export interface Project {
  id: number; title: string; category: string; location: string;
  timeline: string; status: string; progress: number; featured: boolean;
  description: string; problem?: string; solution?: string;
  costEfficiency?: string; coverImageUrl?: string;
  beforeImageUrl?: string; afterImageUrl?: string;
  createdAt: string; updatedAt: string;
  milestones: Milestone[]; documents: Document[];
}

export const fetchProjects = () =>
  request<{ success: boolean; data: Project[] }>("/api/projects");

export const fetchProject = (id: number) =>
  request<{ success: boolean; data: Project }>(`/api/projects/${id}`);

export const createProject = (payload: Partial<Project>, secret: string) =>
  request<{ success: boolean; data: Project }>("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify(payload),
  });

export const updateProject = (id: number, payload: Partial<Project>, secret: string) =>
  request<{ success: boolean; data: Project }>(`/api/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify(payload),
  });

export const updateProgress = (id: number, progress: number, status: string, secret: string) =>
  request<{ success: boolean; data: Project }>(`/api/projects/${id}/progress`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify({ progress, status }),
  });

export const deleteProject = (id: number, secret: string) =>
  request<{ success: boolean }>(`/api/projects/${id}`, {
    method: "DELETE",
    headers: { "x-admin-secret": secret },
  });

// ── Documents ─────────────────────────────────────────────────────────────────
export const fetchDocuments = (secret: string, projectId?: number) =>
  request<{ success: boolean; data: (Document & { project: { title: string } })[] }>(
    `/api/documents${projectId ? `?projectId=${projectId}` : ""}`,
    { headers: { "x-admin-secret": secret } }
  );

export const deleteDocument = (id: number, secret: string) =>
  request<{ success: boolean }>(`/api/documents/${id}`, {
    method: "DELETE",
    headers: { "x-admin-secret": secret },
  });

// ── Users ─────────────────────────────────────────────────────────────────────
export interface User {
  id: number; name: string; email: string; role: string;
  active: boolean; createdAt: string;
}

export const fetchUsers = (secret: string) =>
  request<{ success: boolean; data: User[] }>("/api/users", {
    headers: { "x-admin-secret": secret },
  });

export const createUser = (payload: Partial<User>, secret: string) =>
  request<{ success: boolean; data: User }>("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify(payload),
  });

export const updateUser = (id: number, payload: Partial<User>, secret: string) =>
  request<{ success: boolean; data: User }>(`/api/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify(payload),
  });

export const deleteUser = (id: number, secret: string) =>
  request<{ success: boolean }>(`/api/users/${id}`, {
    method: "DELETE",
    headers: { "x-admin-secret": secret },
  });

// ── Inquiries (bookings + contact messages) ───────────────────────────────────
export interface Booking {
  id: number; service: string; consultationType: string; date: string;
  time: string; name: string; email: string; phone: string;
  company?: string; location: string; projectType: string;
  budget?: string; description?: string; status: string; createdAt: string;
}

export interface ContactMessage {
  id: number; name: string; email: string; phone?: string;
  projectType?: string; message: string; status: string; createdAt: string;
}

export const fetchBookings = (secret: string) =>
  request<{ success: boolean; data: Booking[] }>("/api/bookings", {
    headers: { "x-admin-secret": secret },
  });

export const updateBookingStatus = (id: number, status: string, secret: string) =>
  request<{ success: boolean }>(`/api/bookings/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", "x-admin-secret": secret },
    body: JSON.stringify({ status }),
  });

export const fetchContactMessages = (secret: string) =>
  request<{ success: boolean; data: ContactMessage[] }>("/api/contact", {
    headers: { "x-admin-secret": secret },
  });
