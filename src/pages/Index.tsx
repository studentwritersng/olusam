import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, HardHat, Ruler, ClipboardCheck, Eye } from "lucide-react";
import heroImg from "@/assets/hero-construction.jpg";
import projectBuilding from "@/assets/project-building.jpg";
import projectRoad from "@/assets/project-road.jpg";
import projectBridge from "@/assets/project-bridge.jpg";
import SectionHeading from "@/components/shared/SectionHeading";
import StatCounter from "@/components/shared/StatCounter";

const services = [
  { icon: Building2, title: "Civil Engineering", desc: "Comprehensive civil engineering solutions from concept to completion." },
  { icon: HardHat, title: "Structural Construction", desc: "Building robust structures that stand the test of time." },
  { icon: Ruler, title: "Road Construction", desc: "Modern road networks connecting communities across Nigeria." },
  { icon: ClipboardCheck, title: "Project Management", desc: "End-to-end project oversight ensuring timely delivery." },
  { icon: Eye, title: "Site Supervision", desc: "Expert on-site supervision maintaining highest safety standards." },
];

const projects = [
  { image: projectBridge, title: "Niger River Bridge Extension", category: "Infrastructure", location: "Niger State" },
  { image: projectRoad, title: "Lagos–Ibadan Expressway Section", category: "Roads", location: "Ogun State" },
  { image: projectBuilding, title: "Abuja Commercial Complex", category: "Buildings", location: "FCT Abuja" },
];

const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Construction site in Nigeria" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        </div>
        <div className="relative container-custom px-4 md:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-6 border border-accent/30">
              Since 2005 · ISO 9001 Certified
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground leading-[1.1] mb-6">
              Building Nigeria's Future with Precision and Integrity
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8 max-w-lg">
              Delivering world-class civil engineering and construction solutions across Nigeria with unwavering commitment to quality, safety, and innovation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-orange-dark transition-colors"
              >
                Book a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                Get a Quote
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/20 text-primary-foreground/80 font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                View Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-12 md:py-16">
        <div className="container-custom px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={250} suffix="+" label="Projects Completed" />
          <StatCounter value={19} suffix="+" label="Years Experience" />
          <StatCounter value={120} suffix="+" label="Expert Engineers" />
          <StatCounter value={35} suffix="+" label="Enterprise Clients" />
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading
            label="Our Services"
            title="Engineering Excellence Across Every Discipline"
            description="From roads to high-rise structures, we deliver comprehensive construction solutions built on decades of expertise."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-accent/30 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <svc.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-lg text-card-foreground mb-2">{svc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-concrete">
        <div className="container-custom">
          <SectionHeading
            label="Featured Projects"
            title="Transforming Nigeria's Infrastructure"
            description="A showcase of our most impactful projects across roads, buildings, and infrastructure."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
                    {proj.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-card-foreground">{proj.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{proj.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-navy-light transition-colors">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-accent-foreground mb-4">
              Ready to Build Something Extraordinary?
            </h2>
            <p className="text-accent-foreground/80 mb-8 max-w-lg mx-auto">
              Partner with Olusam Civil for your next construction project. Let's discuss how we can bring your vision to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-navy-light transition-colors"
            >
              Contact Us Today <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
