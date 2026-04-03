import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FolderOpen, Users, MessageSquare,
  FileText, LogOut, Plus, Pencil, Trash2, CheckCircle,
  Clock, AlertCircle, ChevronDown, ChevronUp, X, Save,
  Upload, Eye, TrendingUp, Building2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  fetchProjects, createProject, updateProject, updateProgress, deleteProject,
  fetchUsers, createUser, updateUser, deleteUser,
  fetchBookings, updateBookingStatus, fetchContactMessages,
  fetchDocuments, deleteDocument,
  Project, User, Booking, ContactMessage,
} from "@/lib/api";

// ─── Auth gate ────────────────────────────────────────────────────────────────
const AuthGate = ({ onAuth }: { onAuth: (secret: string) => void }) => {
  const [val, setVal] = useState("");
  const { toast } = useToast();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!val.trim()) return;
    onAuth(val.trim());
  };
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-background rounded-2xl p-8 shadow-2xl"
      >
        <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-6">
          <LayoutDashboard className="w-6 h-6 text-accent-foreground" />
        </div>
        <h1 className="text-2xl font-heading font-extrabold text-foreground mb-1">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mb-6">Enter your admin secret to continue.</p>
        <form onSubmit={submit} className="space-y-4">
          <input
            type="password"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Admin secret"
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button type="submit" className="w-full py-2.5 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:bg-orange-dark transition-colors">
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// ─── Sidebar nav ──────────────────────────────────────────────────────────────
type Section = "overview" | "projects" | "users" | "inquiries" | "documents";

const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "overview",   label: "Overview",   icon: LayoutDashboard },
  { id: "projects",   label: "Projects",   icon: FolderOpen },
  { id: "documents",  label: "Documents",  icon: FileText },
  { id: "users",      label: "Users",      icon: Users },
  { id: "inquiries",  label: "Inquiries",  icon: MessageSquare },
];

const Sidebar = ({ active, setActive, onLogout }: {
  active: Section; setActive: (s: Section) => void; onLogout: () => void;
}) => (
  <aside className="w-56 shrink-0 bg-primary min-h-screen flex flex-col py-6 px-3">
    <div className="flex items-center gap-2 px-3 mb-8">
      <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
        <span className="font-heading font-extrabold text-accent-foreground text-sm">OC</span>
      </div>
      <div>
        <p className="font-heading font-bold text-xs text-primary-foreground leading-tight">Olusam Civil</p>
        <p className="text-[10px] text-primary-foreground/50">Admin Panel</p>
      </div>
    </div>
    <nav className="flex-1 space-y-1">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            active === item.id
              ? "bg-accent text-accent-foreground"
              : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground"
          }`}
        >
          <item.icon className="w-4 h-4" />
          {item.label}
        </button>
      ))}
    </nav>
    <button
      onClick={onLogout}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-primary-foreground/50 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
    >
      <LogOut className="w-4 h-4" /> Sign Out
    </button>
  </aside>
);

// ─── Overview ─────────────────────────────────────────────────────────────────
const Overview = ({ projects, bookings, messages, users }: {
  projects: Project[]; bookings: Booking[]; messages: ContactMessage[]; users: User[];
}) => {
  const stats = [
    { label: "Total Projects",    value: projects.length,                                  icon: FolderOpen,    color: "bg-blue-500/10 text-blue-600" },
    { label: "Active Projects",   value: projects.filter(p => p.status === "In Progress").length, icon: TrendingUp, color: "bg-accent/10 text-accent" },
    { label: "Pending Bookings",  value: bookings.filter(b => b.status === "pending").length,     icon: Clock,      color: "bg-yellow-500/10 text-yellow-600" },
    { label: "Unread Messages",   value: messages.filter(m => m.status === "unread").length,      icon: MessageSquare, color: "bg-purple-500/10 text-purple-600" },
    { label: "Team Members",      value: users.length,                                      icon: Users,         color: "bg-green-500/10 text-green-600" },
    { label: "Completed Projects",value: projects.filter(p => p.status === "Completed").length,   icon: CheckCircle, color: "bg-emerald-500/10 text-emerald-600" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-heading font-extrabold text-foreground mb-1">Overview</h2>
        <p className="text-sm text-muted-foreground">Welcome back. Here's what's happening.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-5 rounded-xl bg-card border border-border">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${s.color}`}>
              <s.icon className="w-4 h-4" />
            </div>
            <p className="text-2xl font-heading font-extrabold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div>
        <h3 className="text-base font-heading font-bold text-foreground mb-3">Recent Bookings</h3>
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Name", "Service", "Date", "Status"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.slice(0, 5).map((b) => (
                <tr key={b.id} className="bg-card hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{b.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.service}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.date} · {b.time}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={b.status} />
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-6 text-center text-muted-foreground text-sm">No bookings yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── Shared helpers ───────────────────────────────────────────────────────────
const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    pending:     "bg-yellow-100 text-yellow-700",
    confirmed:   "bg-green-100 text-green-700",
    cancelled:   "bg-red-100 text-red-700",
    "In Progress":"bg-blue-100 text-blue-700",
    Completed:   "bg-green-100 text-green-700",
    "On Hold":   "bg-gray-100 text-gray-600",
    unread:      "bg-purple-100 text-purple-700",
    read:        "bg-gray-100 text-gray-600",
    replied:     "bg-green-100 text-green-700",
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${map[status] ?? "bg-muted text-muted-foreground"}`}>
      {status}
    </span>
  );
};

const inputCls = "w-full px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
const labelCls = "block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1";

// ─── Projects section ─────────────────────────────────────────────────────────
const emptyProject = (): Partial<Project> => ({
  title: "", category: "Buildings", location: "", timeline: "",
  status: "In Progress", progress: 0, featured: false,
  description: "", problem: "", solution: "", costEfficiency: "",
  coverImageUrl: "", beforeImageUrl: "", afterImageUrl: "",
});

const CATEGORIES = ["Buildings", "Roads", "Infrastructure", "Other"];
const STATUSES   = ["In Progress", "Completed", "On Hold"] as const;

const ProjectForm = ({ initial, onSave, onCancel, secret }: {
  initial: Partial<Project>; onSave: (p: Project) => void;
  onCancel: () => void; secret: string;
}) => {
  const { toast } = useToast();
  const [form, setForm] = useState<Partial<Project>>(initial);
  const [loading, setLoading] = useState(false);
  const set = (k: keyof Project, v: any) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = form.id
        ? await updateProject(form.id, form, secret)
        : await createProject(form, secret);
      onSave(result.data);
      toast({ title: form.id ? "Project updated" : "Project created" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelCls}>Title *</label>
          <input required className={inputCls} value={form.title ?? ""} onChange={e => set("title", e.target.value)} placeholder="Project title" />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <select className={inputCls} value={form.category ?? "Buildings"} onChange={e => set("category", e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Status</label>
          <select className={inputCls} value={form.status ?? "In Progress"} onChange={e => set("status", e.target.value)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Location *</label>
          <input required className={inputCls} value={form.location ?? ""} onChange={e => set("location", e.target.value)} placeholder="City, State" />
        </div>
        <div>
          <label className={labelCls}>Timeline</label>
          <input className={inputCls} value={form.timeline ?? ""} onChange={e => set("timeline", e.target.value)} placeholder="2023–2025" />
        </div>
        <div>
          <label className={labelCls}>Progress ({form.progress ?? 0}%)</label>
          <input type="range" min={0} max={100} value={form.progress ?? 0}
            onChange={e => set("progress", Number(e.target.value))}
            className="w-full accent-accent" />
        </div>
        <div className="flex items-center gap-2 pt-5">
          <input type="checkbox" id="featured" checked={form.featured ?? false}
            onChange={e => set("featured", e.target.checked)} className="accent-accent w-4 h-4" />
          <label htmlFor="featured" className="text-sm text-foreground">Featured project</label>
        </div>
      </div>

      <div>
        <label className={labelCls}>Description *</label>
        <textarea required rows={3} className={`${inputCls} resize-none`} value={form.description ?? ""} onChange={e => set("description", e.target.value)} />
      </div>
      <div>
        <label className={labelCls}>Problem</label>
        <textarea rows={2} className={`${inputCls} resize-none`} value={form.problem ?? ""} onChange={e => set("problem", e.target.value)} placeholder="What problem did this project solve?" />
      </div>
      <div>
        <label className={labelCls}>Solution</label>
        <textarea rows={2} className={`${inputCls} resize-none`} value={form.solution ?? ""} onChange={e => set("solution", e.target.value)} placeholder="How was it solved?" />
      </div>
      <div>
        <label className={labelCls}>Cost Efficiency</label>
        <textarea rows={2} className={`${inputCls} resize-none`} value={form.costEfficiency ?? ""} onChange={e => set("costEfficiency", e.target.value)} placeholder="Cost savings, budget performance..." />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Cover Image URL</label>
          <input className={inputCls} value={form.coverImageUrl ?? ""} onChange={e => set("coverImageUrl", e.target.value)} placeholder="https://..." />
        </div>
        <div>
          <label className={labelCls}>Before Image URL</label>
          <input className={inputCls} value={form.beforeImageUrl ?? ""} onChange={e => set("beforeImageUrl", e.target.value)} placeholder="https://..." />
        </div>
        <div>
          <label className={labelCls}>After Image URL</label>
          <input className={inputCls} value={form.afterImageUrl ?? ""} onChange={e => set("afterImageUrl", e.target.value)} placeholder="https://..." />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors disabled:opacity-60">
          <Save className="w-4 h-4" /> {loading ? "Saving…" : "Save Project"}
        </button>
        <button type="button" onClick={onCancel}
          className="px-5 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
};

const ProgressModal = ({ project, secret, onDone, onClose }: {
  project: Project; secret: string; onDone: (p: Project) => void; onClose: () => void;
}) => {
  const { toast } = useToast();
  const [progress, setProgress] = useState(project.progress);
  const [status, setStatus]     = useState(project.status);
  const [loading, setLoading]   = useState(false);

  const save = async () => {
    setLoading(true);
    try {
      const res = await updateProgress(project.id, progress, status, secret);
      onDone(res.data);
      toast({ title: "Progress updated" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-background rounded-2xl p-6 w-full max-w-sm shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-foreground">Update Progress</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-muted-foreground" /></button>
        </div>
        <p className="text-sm text-muted-foreground mb-4 truncate">{project.title}</p>
        <label className={labelCls}>Progress: {progress}%</label>
        <input type="range" min={0} max={100} value={progress}
          onChange={e => setProgress(Number(e.target.value))}
          className="w-full accent-accent mb-4" />
        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div className="bg-accent h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
        <label className={labelCls}>Status</label>
        <select className={`${inputCls} mb-4`} value={status} onChange={e => setStatus(e.target.value)}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <button onClick={save} disabled={loading}
          className="w-full py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors disabled:opacity-60">
          {loading ? "Saving…" : "Save"}
        </button>
      </motion.div>
    </div>
  );
};

const ProjectsSection = ({ projects, setProjects, secret }: {
  projects: Project[]; setProjects: (p: Project[]) => void; secret: string;
}) => {
  const { toast } = useToast();
  const [mode, setMode]           = useState<"list" | "create" | "edit">("list");
  const [editing, setEditing]     = useState<Project | null>(null);
  const [progTarget, setProgTarget] = useState<Project | null>(null);

  const handleSave = (p: Project) => {
    setProjects(
      mode === "create"
        ? [p, ...projects]
        : projects.map(x => x.id === p.id ? p : x)
    );
    setMode("list");
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this project?")) return;
    try {
      await deleteProject(id, secret);
      setProjects(projects.filter(p => p.id !== id));
      toast({ title: "Project deleted" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  if (mode !== "list") {
    return (
      <div>
        <button onClick={() => setMode("list")} className="text-sm text-accent font-semibold mb-6 hover:underline">← Back to Projects</button>
        <h2 className="text-xl font-heading font-bold text-foreground mb-6">{mode === "create" ? "New Project" : "Edit Project"}</h2>
        <ProjectForm
          initial={mode === "create" ? emptyProject() : editing!}
          onSave={handleSave}
          onCancel={() => setMode("list")}
          secret={secret}
        />
      </div>
    );
  }

  return (
    <div>
      {progTarget && (
        <ProgressModal
          project={progTarget} secret={secret}
          onDone={(p) => { setProjects(projects.map(x => x.id === p.id ? p : x)); setProgTarget(null); }}
          onClose={() => setProgTarget(null)}
        />
      )}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-heading font-extrabold text-foreground">Projects</h2>
          <p className="text-sm text-muted-foreground">{projects.length} total</p>
        </div>
        <button onClick={() => setMode("create")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="p-4 rounded-xl bg-card border border-border flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-heading font-bold text-sm text-foreground truncate">{p.title}</p>
                <StatusBadge status={p.status} />
                {p.featured && <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">Featured</span>}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{p.location} · {p.timeline}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-muted rounded-full h-1.5 max-w-[160px]">
                  <div className="bg-accent h-1.5 rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
                <span className="text-xs text-muted-foreground">{p.progress}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setProgTarget(p)} title="Update progress"
                className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                <TrendingUp className="w-4 h-4" />
              </button>
              <button onClick={() => { setEditing(p); setMode("edit"); }} title="Edit"
                className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                <Pencil className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(p.id)} title="Delete"
                className="p-2 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm">No projects yet. Create one above.</div>
        )}
      </div>
    </div>
  );
};

// ─── Documents section ────────────────────────────────────────────────────────
const DocumentsSection = ({ projects, secret }: { projects: Project[]; secret: string }) => {
  const { toast } = useToast();
  const [docs, setDocs]       = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm]       = useState({ projectId: "", name: "", fileUrl: "", fileType: "pdf" });
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    fetchDocuments(secret)
      .then(r => setDocs(r.data))
      .catch(() => toast({ title: "Failed to load documents", variant: "destructive" }))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/documents`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-secret": secret },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setDocs([{ ...data.data, project: { title: projects.find(p => p.id === Number(form.projectId))?.title ?? "" } }, ...docs]);
      setForm({ projectId: "", name: "", fileUrl: "", fileType: "pdf" });
      toast({ title: "Document added" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Remove this document?")) return;
    try {
      await deleteDocument(id, secret);
      setDocs(docs.filter(d => d.id !== id));
      toast({ title: "Document removed" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-heading font-extrabold text-foreground mb-6">Documents</h2>

      {/* Upload form */}
      <div className="p-5 rounded-xl bg-card border border-border mb-6">
        <h3 className="font-heading font-bold text-sm text-foreground mb-4 flex items-center gap-2"><Upload className="w-4 h-4 text-accent" /> Add Document</h3>
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Project *</label>
            <select required className={inputCls} value={form.projectId} onChange={e => setForm(f => ({ ...f, projectId: e.target.value }))}>
              <option value="">Select project</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Document Name *</label>
            <input required className={inputCls} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Structural Drawing Rev 3" />
          </div>
          <div>
            <label className={labelCls}>File URL *</label>
            <input required className={inputCls} value={form.fileUrl} onChange={e => setForm(f => ({ ...f, fileUrl: e.target.value }))} placeholder="https://..." />
          </div>
          <div>
            <label className={labelCls}>File Type</label>
            <select className={inputCls} value={form.fileType} onChange={e => setForm(f => ({ ...f, fileType: e.target.value }))}>
              {["pdf", "dwg", "docx", "xlsx", "jpg", "png", "zip"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors disabled:opacity-60">
              <Plus className="w-4 h-4" /> {saving ? "Adding…" : "Add Document"}
            </button>
          </div>
        </form>
      </div>

      {/* Document list */}
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Name", "Project", "Type", "Uploaded", ""].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {docs.map(d => (
                <tr key={d.id} className="bg-card hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{d.name}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{d.project?.title}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-muted text-xs font-mono">{d.fileType}</span></td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{new Date(d.uploadedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 flex items-center gap-2">
                    <a href={d.fileUrl} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                      <Eye className="w-3.5 h-3.5" />
                    </a>
                    <button onClick={() => remove(d.id)}
                      className="p-1.5 rounded hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {docs.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground text-sm">No documents yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── Users section ────────────────────────────────────────────────────────────
const UsersSection = ({ secret }: { secret: string }) => {
  const { toast } = useToast();
  const [users, setUsers]     = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm]       = useState({ name: "", email: "", role: "staff" });
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    fetchUsers(secret)
      .then(r => setUsers(r.data))
      .catch(() => toast({ title: "Failed to load users", variant: "destructive" }))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await createUser(form, secret);
      setUsers([res.data, ...users]);
      setForm({ name: "", email: "", role: "staff" });
      toast({ title: "User added" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setSaving(false); }
  };

  const toggleActive = async (u: User) => {
    try {
      const res = await updateUser(u.id, { active: !u.active }, secret);
      setUsers(users.map(x => x.id === u.id ? res.data : x));
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Remove this user?")) return;
    try {
      await deleteUser(id, secret);
      setUsers(users.filter(u => u.id !== id));
      toast({ title: "User removed" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-heading font-extrabold text-foreground mb-6">Team Members</h2>

      <div className="p-5 rounded-xl bg-card border border-border mb-6">
        <h3 className="font-heading font-bold text-sm text-foreground mb-4 flex items-center gap-2"><Plus className="w-4 h-4 text-accent" /> Add Member</h3>
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className={labelCls}>Name *</label>
            <input required className={inputCls} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Full name" />
          </div>
          <div>
            <label className={labelCls}>Email *</label>
            <input required type="email" className={inputCls} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@company.com" />
          </div>
          <div>
            <label className={labelCls}>Role</label>
            <select className={inputCls} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              {["admin", "staff", "viewer"].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div className="sm:col-span-3">
            <button type="submit" disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors disabled:opacity-60">
              <Plus className="w-4 h-4" /> {saving ? "Adding…" : "Add Member"}
            </button>
          </div>
        </form>
      </div>

      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                {["Name", "Email", "Role", "Status", ""].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map(u => (
                <tr key={u.id} className="bg-card hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{u.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold capitalize">{u.role}</span></td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleActive(u)}
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors ${u.active ? "bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-700" : "bg-red-100 text-red-700 hover:bg-green-100 hover:text-green-700"}`}>
                      {u.active ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => remove(u.id)}
                      className="p-1.5 rounded hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground text-sm">No users yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── Inquiries section ────────────────────────────────────────────────────────
const InquiriesSection = ({ secret }: { secret: string }) => {
  const { toast } = useToast();
  const [bookings, setBookings]   = useState<Booking[]>([]);
  const [messages, setMessages]   = useState<ContactMessage[]>([]);
  const [tab, setTab]             = useState<"bookings" | "messages">("bookings");
  const [loading, setLoading]     = useState(true);
  const [expanded, setExpanded]   = useState<number | null>(null);

  useEffect(() => {
    Promise.all([fetchBookings(secret), fetchContactMessages(secret)])
      .then(([b, m]) => { setBookings(b.data); setMessages(m.data); })
      .catch(() => toast({ title: "Failed to load inquiries", variant: "destructive" }))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      await updateBookingStatus(id, status, secret);
      setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
      toast({ title: "Status updated" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-heading font-extrabold text-foreground mb-6">Inquiries</h2>

      <div className="flex gap-2 mb-6">
        {(["bookings", "messages"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${tab === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
            {t} {t === "bookings" ? `(${bookings.length})` : `(${messages.length})`}
          </button>
        ))}
      </div>

      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : tab === "bookings" ? (
        <div className="space-y-3">
          {bookings.map(b => (
            <div key={b.id} className="rounded-xl bg-card border border-border overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === b.id ? null : b.id)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-medium text-sm text-foreground">{b.name}</p>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{b.service} · {b.date} at {b.time}</p>
                </div>
                {expanded === b.id ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />}
              </button>
              <AnimatePresence>
                {expanded === b.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    className="overflow-hidden border-t border-border">
                    <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                      {[
                        ["Email", b.email], ["Phone", b.phone], ["Company", b.company ?? "—"],
                        ["Location", b.location], ["Project Type", b.projectType], ["Budget", b.budget ?? "—"],
                        ["Consultation", b.consultationType],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <p className="text-xs text-muted-foreground font-medium">{k}</p>
                          <p className="text-foreground">{v}</p>
                        </div>
                      ))}
                      {b.description && (
                        <div className="col-span-2 sm:col-span-3">
                          <p className="text-xs text-muted-foreground font-medium">Description</p>
                          <p className="text-foreground">{b.description}</p>
                        </div>
                      )}
                      <div className="col-span-2 sm:col-span-3 flex gap-2 pt-2">
                        {["pending", "confirmed", "cancelled"].map(s => (
                          <button key={s} onClick={() => updateStatus(b.id, s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${b.status === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {bookings.length === 0 && <p className="text-center py-12 text-muted-foreground text-sm">No bookings yet</p>}
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map(m => (
            <div key={m.id} className="rounded-xl bg-card border border-border overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm text-foreground">{m.name}</p>
                    <StatusBadge status={m.status} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.email} · {m.projectType ?? "General"}</p>
                </div>
                {expanded === m.id ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />}
              </button>
              <AnimatePresence>
                {expanded === m.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    className="overflow-hidden border-t border-border">
                    <div className="p-4 space-y-2 text-sm">
                      <div className="flex gap-4">
                        <div><p className="text-xs text-muted-foreground">Phone</p><p>{m.phone ?? "—"}</p></div>
                        <div><p className="text-xs text-muted-foreground">Received</p><p>{new Date(m.createdAt).toLocaleDateString()}</p></div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Message</p>
                        <p className="text-foreground leading-relaxed bg-muted/40 rounded-lg p-3">{m.message}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {messages.length === 0 && <p className="text-center py-12 text-muted-foreground text-sm">No messages yet</p>}
        </div>
      )}
    </div>
  );
};

// ─── Root Admin component ─────────────────────────────────────────────────────
const Admin = () => {
  const { toast } = useToast();
  const [secret, setSecret]     = useState<string | null>(
    () => sessionStorage.getItem("admin_secret")
  );
  const [section, setSection]   = useState<Section>("overview");
  const [projects, setProjects] = useState<Project[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [users, setUsers]       = useState<User[]>([]);
  const [loading, setLoading]   = useState(false);

  const handleAuth = (s: string) => {
    sessionStorage.setItem("admin_secret", s);
    setSecret(s);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_secret");
    setSecret(null);
  };

  useEffect(() => {
    if (!secret) return;
    setLoading(true);

    // Settle each fetch independently — one failure won't block the rest
    const settled = (p: Promise<any>) =>
      p.then((v) => ({ ok: true, value: v })).catch((e) => ({ ok: false, error: e }));

    Promise.all([
      settled(fetchProjects()),
      settled(fetchBookings(secret)),
      settled(fetchContactMessages(secret)),
      settled(fetchUsers(secret)),
    ]).then(([p, b, m, u]) => {
      if (p.ok)  setProjects(p.value.data);
      if (b.ok)  setBookings(b.value.data);
      if (m.ok)  setMessages(m.value.data);
      if (u.ok)  setUsers(u.value.data);

      const failed = [
        !p.ok && "projects",
        !b.ok && "bookings",
        !m.ok && "messages",
        !u.ok && "users",
      ].filter(Boolean);

      if (failed.length === 4) {
        // Everything failed — server is likely down
        toast({
          title: "Cannot reach server",
          description: "Make sure the API server is running on port 4000.",
          variant: "destructive",
        });
      } else if (failed.length > 0) {
        toast({
          title: `Partial load — failed: ${failed.join(", ")}`,
          variant: "destructive",
        });
      }
    }).finally(() => setLoading(false));
  }, [secret]);

  if (!secret) return <AuthGate onAuth={handleAuth} />;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar active={section} setActive={setSection} onLogout={handleLogout} />
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={section} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {section === "overview"  && <Overview projects={projects} bookings={bookings} messages={messages} users={users} />}
              {section === "projects"  && <ProjectsSection projects={projects} setProjects={setProjects} secret={secret} />}
              {section === "documents" && <DocumentsSection projects={projects} secret={secret} />}
              {section === "users"     && <UsersSection secret={secret} />}
              {section === "inquiries" && <InquiriesSection secret={secret} />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
};

export default Admin;
