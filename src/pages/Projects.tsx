import { useState } from "react";
import { motion } from "framer-motion";
import projectBuilding from "@/assets/project-building.jpg";
import projectRoad from "@/assets/project-road.jpg";
import projectBridge from "@/assets/project-bridge.jpg";
import heroImg from "@/assets/hero-construction.jpg";
import SectionHeading from "@/components/shared/SectionHeading";

const allProjects = [
  {
    id: 1, image: projectBridge, title: "Niger River Bridge Extension", category: "Infrastructure",
    location: "Bida, Niger State", timeline: "2022–2024", status: "Completed",
    description: "A 450-meter reinforced concrete bridge spanning the Niger River, designed to withstand seasonal flooding and support heavy vehicular traffic. The project included approach roads, drainage systems, and safety barriers.",
    challenges: "Complex riverbed geology requiring deep pile foundations. Seasonal flooding limited construction windows to 6 months per year.",
    solution: "Deployed cofferdam technology and prefabricated bridge segments to accelerate construction during dry seasons."
  },
  {
    id: 2, image: projectRoad, title: "Lagos–Ibadan Expressway Section C", category: "Roads",
    location: "Sagamu, Ogun State", timeline: "2021–2023", status: "Completed",
    description: "12km dual carriageway section with 6 lanes, incorporating modern drainage, service roads, and interchange ramps. Designed for 20-year lifecycle with heavy traffic loading.",
    challenges: "High traffic volume required phased construction to maintain flow. Soft soil conditions in swamp areas.",
    solution: "Implemented traffic management plans and used geosynthetic reinforcement for stabilization of weak subgrade."
  },
  {
    id: 3, image: projectBuilding, title: "Abuja Commercial Complex", category: "Buildings",
    location: "Central Business District, FCT Abuja", timeline: "2023–2025", status: "In Progress",
    description: "A 12-story mixed-use development featuring office spaces, retail outlets, and underground parking. Steel-frame construction with curtain wall facades for energy efficiency.",
    challenges: "Tight urban site with limited staging area. Strict environmental and noise regulations in the CBD.",
    solution: "Adopted just-in-time material delivery and used tower cranes with noise-dampening technology."
  },
  {
    id: 4, image: heroImg, title: "Lekki Deep Sea Port Access Road", category: "Roads",
    location: "Lekki, Lagos State", timeline: "2020–2022", status: "Completed",
    description: "8km heavy-duty access road designed for container truck traffic, including 3 roundabouts and 2 flyover bridges connecting the port to the Lekki-Epe Expressway.",
    challenges: "Swampy terrain requiring extensive land reclamation. Coordination with port construction activities.",
    solution: "Used sand-fill compaction with wick drains for ground improvement. Coordinated scheduling with port contractors."
  },
  {
    id: 5, image: projectBridge, title: "Kaduna Water Treatment Plant", category: "Infrastructure",
    location: "Kaduna South, Kaduna State", timeline: "2019–2021", status: "Completed",
    description: "Construction of a 50,000 m³/day water treatment facility including intake structures, sedimentation tanks, filtration units, and 15km distribution pipeline network.",
    challenges: "Remote site location with limited power and water supply during construction.",
    solution: "Deployed mobile generators and temporary water supply. Prefabricated major components off-site."
  },
  {
    id: 6, image: projectBuilding, title: "Enugu State Housing Estate", category: "Buildings",
    location: "New Haven, Enugu State", timeline: "2022–2024", status: "Completed",
    description: "150-unit residential estate with community facilities, internal road network, water and sewage systems. Affordable housing designed to international comfort standards.",
    challenges: "Hilly terrain requiring extensive earthworks and retaining walls.",
    solution: "Designed terraced layouts to work with natural topography, minimizing cut-and-fill volumes."
  },
];

const categories = ["All", "Roads", "Buildings", "Infrastructure"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = filter === "All" ? allProjects : allProjects.filter((p) => p.category === filter);
  const selectedProject = allProjects.find((p) => p.id === selected);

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
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setFilter(cat); setSelected(null); }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {selected && selectedProject ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <button onClick={() => setSelected(null)} className="text-sm text-accent font-semibold mb-6 hover:underline">← Back to Projects</button>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <img src={selectedProject.image} alt={selectedProject.title} className="rounded-xl w-full aspect-video object-cover" />
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">{selectedProject.category}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground mb-2">{selectedProject.title}</h2>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span>📍 {selectedProject.location}</span>
                    <span>📅 {selectedProject.timeline}</span>
                    <span className={`font-semibold ${selectedProject.status === "Completed" ? "text-green-600" : "text-accent"}`}>{selectedProject.status}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">{selectedProject.description}</p>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-concrete border border-border">
                      <h4 className="font-heading font-bold text-sm text-foreground mb-1">Challenge</h4>
                      <p className="text-sm text-muted-foreground">{selectedProject.challenges}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-concrete border border-border">
                      <h4 className="font-heading font-bold text-sm text-foreground mb-1">Solution</h4>
                      <p className="text-sm text-muted-foreground">{selectedProject.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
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
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={800} height={600} />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">{proj.category}</span>
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${proj.status === "Completed" ? "bg-green-500/90 text-primary-foreground" : "bg-accent/90 text-accent-foreground"}`}>
                      {proj.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-card-foreground group-hover:text-accent transition-colors">{proj.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{proj.location} · {proj.timeline}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
