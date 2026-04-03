import { motion } from "framer-motion";
import { Target, Eye, Shield, Award, Users, CheckCircle } from "lucide-react";
import teamImg from "@/assets/about-team.jpg";
import SectionHeading from "@/components/shared/SectionHeading";
import StatCounter from "@/components/shared/StatCounter";

const values = [
  { icon: Target, title: "Precision", desc: "Every project executed with meticulous attention to engineering detail." },
  { icon: Shield, title: "Integrity", desc: "Transparent practices and honest relationships with all stakeholders." },
  { icon: Award, title: "Excellence", desc: "Consistently exceeding industry standards and client expectations." },
  { icon: Users, title: "Teamwork", desc: "Collaborative approach leveraging diverse engineering expertise." },
];

const certifications = [
  "ISO 9001:2015 Quality Management",
  "ISO 14001:2015 Environmental Management",
  "ISO 45001:2018 Occupational Health & Safety",
  "Council of Registered Builders of Nigeria (CORBON)",
  "Nigerian Society of Engineers (NSE)",
  "Federal Ministry of Works Registration",
];

const About = () => {
  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
              Two Decades of Building Nigeria's Future
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Since 2005, Olusam Civil Construction Company Ltd has been at the forefront of civil engineering and construction in Nigeria, delivering projects that shape communities and drive national development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story + Image */}
      <section className="section-padding bg-background">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-heading font-extrabold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Founded by Engr. Olumide Moyeolu Samson, our company began with a clear vision: to elevate construction standards in Nigeria to match global best practices.</p>
              <p>Starting with small-scale civil works in Lagos State, we have grown into a nationally recognized construction firm handling projects spanning roads, bridges, commercial complexes, and critical infrastructure across all six geopolitical zones.</p>
              <p>Today, with over 120 engineers and 250+ completed projects, we continue to push the boundaries of what's possible in Nigerian construction — embracing modern technology, cloud-based project management, and sustainable building practices.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={teamImg} alt="Olusam Civil engineering team" className="rounded-xl shadow-lg w-full" loading="lazy" width={800} height={600} />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-concrete">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-xl text-card-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver world-class civil engineering and construction services that transform Nigeria's infrastructure landscape, while maintaining the highest standards of safety, quality, and environmental stewardship.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-heading font-bold text-xl text-card-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted and innovative construction company in West Africa, recognized for engineering excellence, sustainable practices, and the transformative impact of our projects on communities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading label="Core Values" title="What Drives Us" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-16">
        <div className="container-custom px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={250} suffix="+" label="Projects Delivered" />
          <StatCounter value={19} suffix="+" label="Years in Business" />
          <StatCounter value={6} label="Geopolitical Zones" />
          <StatCounter value={0} label="Safety Incidents (2024)" />
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading label="Certifications" title="Accredited & Compliant" description="Our certifications reflect our commitment to global standards of quality, safety, and environmental management." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 p-4 rounded-lg bg-concrete border border-border"
              >
                <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-foreground">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
