import { motion } from "framer-motion";
import { Building2, HardHat, Ruler, ClipboardCheck, Eye, Wrench, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/shared/SectionHeading";

const services = [
  {
    icon: Building2,
    title: "Civil Engineering",
    desc: "Comprehensive civil engineering services covering earthworks, drainage systems, water supply networks, and environmental engineering. We employ advanced surveying and geotechnical analysis to ensure every foundation is built on solid ground.",
    process: ["Site Assessment & Feasibility Study", "Detailed Engineering Design", "Regulatory Approvals", "Construction & Quality Control", "Commissioning & Handover"],
    tech: ["AutoCAD & BIM Modelling", "GIS Mapping", "Geotechnical Testing", "Environmental Impact Assessment"],
  },
  {
    icon: HardHat,
    title: "Structural Construction",
    desc: "From residential towers to commercial complexes, our structural engineering team designs and builds structures that meet the most rigorous safety and durability standards. We specialize in reinforced concrete, steel, and composite structures.",
    process: ["Structural Analysis & Design", "Material Procurement", "Foundation & Substructure", "Superstructure Erection", "Finishing & Commissioning"],
    tech: ["ETABS & SAP2000", "Reinforced Concrete Design", "Steel Fabrication", "Non-Destructive Testing"],
  },
  {
    icon: Ruler,
    title: "Road Construction",
    desc: "Building the arteries of Nigeria's economy. We construct highways, urban roads, and rural access routes using modern pavement technology and sustainable materials, ensuring durability in Nigeria's diverse climate conditions.",
    process: ["Route Survey & Alignment", "Earthworks & Drainage", "Sub-base & Base Course", "Asphalt/Concrete Pavement", "Markings & Safety Features"],
    tech: ["GPS-guided Grading", "Hot-mix Asphalt Plants", "Quality Lab Testing", "Traffic Management Systems"],
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    desc: "End-to-end project management leveraging modern methodologies to deliver on time, within budget, and to specification. Our PMO team coordinates all stakeholders using cloud-based tools for real-time visibility.",
    process: ["Project Initiation & Planning", "Resource Allocation", "Execution & Monitoring", "Risk Management", "Closeout & Documentation"],
    tech: ["Primavera P6", "Microsoft Project", "Cloud-based Dashboards", "BIM Coordination"],
  },
  {
    icon: Eye,
    title: "Site Supervision",
    desc: "Expert on-site supervision ensuring every phase of construction meets design specifications, safety protocols, and quality standards. Our supervisors are COREN-registered engineers with decades of field experience.",
    process: ["Pre-construction Planning", "Daily Progress Monitoring", "Quality Assurance Checks", "Safety Compliance Audits", "Progress Reporting"],
    tech: ["Drone Surveying", "IoT Sensors", "Digital Reporting", "HSE Management Systems"],
  },
  {
    icon: Wrench,
    title: "Maintenance & Rehabilitation",
    desc: "Extending the lifespan of existing infrastructure through proactive maintenance programs and expert rehabilitation services. From road resurfacing to structural retrofitting, we preserve critical assets.",
    process: ["Condition Assessment", "Maintenance Planning", "Repair & Rehabilitation", "Performance Monitoring", "Lifecycle Reporting"],
    tech: ["Pavement Condition Index", "Structural Health Monitoring", "Predictive Analytics", "Asset Management Systems"],
  },
];

const Services = () => {
  return (
    <>
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">Our Services</span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
              Comprehensive Construction & Engineering Solutions
            </h1>
            <p className="text-lg text-primary-foreground/80">From concept to completion, we deliver end-to-end engineering services across Nigeria's most demanding projects.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom space-y-16">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-start ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <svc.icon className="w-7 h-7 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground mb-4">{svc.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{svc.desc}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
                  Discuss Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-concrete border border-border">
                  <h4 className="font-heading font-bold text-sm text-foreground mb-3 uppercase tracking-wider">Process</h4>
                  <ol className="space-y-2">
                    {svc.process.map((step, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{j + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="p-5 rounded-xl bg-concrete border border-border">
                  <h4 className="font-heading font-bold text-sm text-foreground mb-3 uppercase tracking-wider">Technologies</h4>
                  <ul className="space-y-2">
                    {svc.tech.map((t) => (
                      <li key={t} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-accent-foreground mb-4">Need a Custom Solution?</h2>
          <p className="text-accent-foreground/80 mb-8 max-w-lg mx-auto">Our engineering team is ready to tackle your most complex challenges. Let's discuss your project requirements.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-navy-light transition-colors">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
