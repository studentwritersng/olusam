import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, TrendingUp, Lightbulb, AlertCircle, DollarSign, Images } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { fetchProjects, Project } from "@/lib/api";

// Fallback images for projects without a coverImageUrl
import projectBuilding from "@/assets/project-building.jpg";
import projectRoad     from "@/assets/project-road.jpg";
import projectBridge   from "@/assets/project-bridge.jpg";
import heroImg         from "@/assets/hero-construction.jpg";

const fallbackImages = [projectBridge, projectRoad, projectBuilding, heroImg];
const getFallback = (id: number) => fallbackImages[(id - 1) % fallbackImages.length];

const categories = ["All", "Roads", "Buildings", "Infrastructure"];

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
    status === "Completed" ? "bg-green-500/90 text-white" : "bg-accent/90 text-accent-foreground"
  }`}>{status}</span>
);

const DetailBlock = ({ icon: Icon, title, content }: {
  icon: React.ElementType; title: string; content: string;
}) => (
  <div className="p-4 rounded-lg bg-concrete border border-border">
    <div className="flex items-center gap-2 mb-2">
      <Icon className="w-4 h-4 text-accent" />
      <h4 className="font-heading font-bold text-sm text-foreground">{title}</h4>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
  </div>
);

const BeforeAfter = ({ before, after }: { before: string; after: string }) => {
  const [side, setSide] = useState<"before" | "after">("before");
  return (
    <div className="rounded-xl overflow-hidden border border-border">
      <div className="flex">
        {(["before", "after"] as const).map(s => (
          <button key={s} onClick={() => setSide(s)}
            className={`flex-1 py-2 text-xs font-semibold capitalize transition-colors ${side === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
            {s}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.img
          key={side}
          src={side === "before" ? before : after}
          alt={side}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full aspect-video object-cover"
        />
      </AnimatePresence>
    </div>
  );
};

const ProjectDetail = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  const img = project.coverImageUrl || getFallback(project.id);
  const hasBeforeAfter = !!(project.beforeImageUrl && project.afterImageUrl);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <button onClick={onBack} className="text-sm text-accent font-semibold mb-6 hover:underline">← Back to Projects</button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {hasBeforeAfter ? (
          <BeforeAfter before={project.beforeImageUrl!} after={project.afterImageUrl!} />
        ) : (
          <img src={img} alt={project.title} className="rounded-xl w-full aspect-video object-cover" />
        )}
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">{project.category}</span>
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground mb-3">{project.title}</h2>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{project.location}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{project.timeline}</span>
            <StatusBadge status={project.status} />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-5">{project.description}</p>

          {/* Progress bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-muted-foreground">Progress</span>
              <span className="font-bold text-foreground">{project.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="bg-accent h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Timeline milestones */}
          {project.milestones?.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Timeline</p>
              <div className="space-y-2">
                {project.milestones.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 text-sm">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${m.completed ? "bg-accent" : "bg-muted border-2 border-border"}`}>
                      {m.completed && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className={m.completed ? "text-foreground" : "text-muted-foreground"}>{m.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{m.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {project.problem       && <DetailBlock icon={AlertCircle}  title="Problem"         content={project.problem} />}
        {project.solution      && <DetailBlock icon={Lightbulb}    title="Solution"        content={project.solution} />}
        {project.costEfficiency && <DetailBlock icon={DollarSign}  title="Cost Efficiency" content={project.costEfficiency} />}
        {hasBeforeAfter        && <DetailBlock icon={Images}       title="Before / After"  content="Use the image toggle above to compare the site before and after construction." />}
      </div>

      {/* Documents */}
      {project.documents?.length > 0 && (
        <div className="mt-8">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Project Documents</p>
          <div className="flex flex-wrap gap-2">
            {project.documents.map(d => (
              <a key={d.id} href={d.fileUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card hover:border-accent/50 transition-colors text-sm">
                <span className="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">{d.fileType}</span>
                {d.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter]     = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetchProjects()
      .then(r => setProjects(r.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const selectedProject = projects.find(p => p.id === selected);

  return (
    <>
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">Portfolio</span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">Our Project Portfolio</h1>
            <p className="text-lg text-primary-foreground/80">Explore our track record of delivering transformative infrastructure projects across Nigeria.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center py-24">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : selected && selectedProject ? (
            <ProjectDetail project={selectedProject} onBack={() => setSelected(null)} />
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-10">
                {categories.map(cat => (
                  <button key={cat} onClick={() => { setFilter(cat); setSelected(null); }}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent/10"}`}>
                    {cat}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((proj, i) => (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelected(proj.id)}
                    className="group cursor-pointer rounded-xl overflow-hidden bg-card border border-border hover:shadow-xl transition-all"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={proj.coverImageUrl || getFallback(proj.id)}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">{proj.category}</span>
                      <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${proj.status === "Completed" ? "bg-green-500/90 text-white" : "bg-accent/90 text-accent-foreground"}`}>
                        {proj.status}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading font-bold text-card-foreground group-hover:text-accent transition-colors">{proj.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{proj.location} · {proj.timeline}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex-1 bg-muted rounded-full h-1.5">
                          <div className="bg-accent h-1.5 rounded-full" style={{ width: `${proj.progress}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{proj.progress}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {filtered.length === 0 && (
                  <p className="col-span-3 text-center py-16 text-muted-foreground">No projects in this category yet.</p>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
