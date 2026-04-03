import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, HardHat, Ruler, ClipboardCheck, Eye, Wrench,
  Calendar, Clock, User, Mail, Phone, MapPin, CheckCircle,
  ChevronRight, ChevronLeft, ArrowRight,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SectionHeading from "@/components/shared/SectionHeading";
import { createBooking } from "@/lib/api";

// ─── Types ────────────────────────────────────────────────────────────────────
interface BookingData {
  service: string;
  consultationType: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  projectType: string;
  budget: string;
  description: string;
}

// ─── Static data ──────────────────────────────────────────────────────────────
const services = [
  { id: "civil", icon: Building2, title: "Civil Engineering", desc: "Earthworks, drainage, water supply & environmental engineering" },
  { id: "structural", icon: HardHat, title: "Structural Construction", desc: "Residential towers, commercial complexes & industrial facilities" },
  { id: "road", icon: Ruler, title: "Road Construction", desc: "Highways, urban roads & rural access routes" },
  { id: "pm", icon: ClipboardCheck, title: "Project Management", desc: "End-to-end oversight with real-time cloud dashboards" },
  { id: "supervision", icon: Eye, title: "Site Supervision", desc: "COREN-registered engineers ensuring quality & safety" },
  { id: "maintenance", icon: Wrench, title: "Maintenance & Repair", desc: "Structural assessments, retrofitting & rehabilitation" },
];

const consultationTypes = [
  { id: "free", label: "Free Initial Consultation", duration: "30 min", desc: "Overview of your project needs and our capabilities" },
  { id: "technical", label: "Technical Assessment", duration: "60 min", desc: "In-depth feasibility study and preliminary design review" },
  { id: "site", label: "Site Visit & Survey", duration: "Half day", desc: "On-site evaluation with detailed written report" },
  { id: "full", label: "Full Project Scoping", duration: "Full day", desc: "Comprehensive scope, timeline and cost estimation" },
];

const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
];

const budgetRanges = [
  "Under ₦5 million",
  "₦5M – ₦20M",
  "₦20M – ₦100M",
  "₦100M – ₦500M",
  "₦500M – ₦1B",
  "Above ₦1 billion",
];

const projectTypes = [
  "New Construction", "Renovation / Retrofit", "Road / Infrastructure",
  "Bridge / Culvert", "Industrial Facility", "Residential Estate",
  "Commercial Complex", "Government / Public Works", "Other",
];

// ─── Step indicator ────────────────────────────────────────────────────────────
const steps = ["Service", "Schedule", "Details", "Confirm"];

const StepBar = ({ current }: { current: number }) => (
  <div className="flex items-center justify-center gap-0 mb-12">
    {steps.map((label, i) => (
      <div key={label} className="flex items-center">
        <div className="flex flex-col items-center">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              i < current
                ? "bg-accent text-accent-foreground"
                : i === current
                ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {i < current ? <CheckCircle className="w-5 h-5" /> : i + 1}
          </div>
          <span className={`mt-1.5 text-xs font-medium hidden sm:block ${i === current ? "text-foreground" : "text-muted-foreground"}`}>
            {label}
          </span>
        </div>
        {i < steps.length - 1 && (
          <div className={`w-16 md:w-24 h-0.5 mx-1 mb-5 transition-all duration-300 ${i < current ? "bg-accent" : "bg-border"}`} />
        )}
      </div>
    ))}
  </div>
);

// ─── Step 1 – Service selection ───────────────────────────────────────────────
const Step1 = ({ data, set }: { data: BookingData; set: (k: keyof BookingData, v: string) => void }) => (
  <div>
    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Select a Service</h3>
    <p className="text-muted-foreground text-sm mb-6">Choose the engineering service you need a consultation for.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {services.map((s) => (
        <button
          key={s.id}
          onClick={() => set("service", s.id)}
          className={`text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
            data.service === s.id
              ? "border-accent bg-accent/5 shadow-md"
              : "border-border bg-card hover:border-accent/40"
          }`}
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${data.service === s.id ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
            <s.icon className="w-5 h-5" />
          </div>
          <p className="font-heading font-bold text-sm text-foreground mb-1">{s.title}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
        </button>
      ))}
    </div>

    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Consultation Type</h3>
    <p className="text-muted-foreground text-sm mb-6">Pick the level of engagement that fits your current stage.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {consultationTypes.map((c) => (
        <button
          key={c.id}
          onClick={() => set("consultationType", c.id)}
          className={`text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
            data.consultationType === c.id
              ? "border-accent bg-accent/5 shadow-md"
              : "border-border bg-card hover:border-accent/40"
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <p className="font-heading font-bold text-sm text-foreground">{c.label}</p>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium shrink-0 ml-2">{c.duration}</span>
          </div>
          <p className="text-xs text-muted-foreground">{c.desc}</p>
        </button>
      ))}
    </div>
  </div>
);

// ─── Step 2 – Schedule ────────────────────────────────────────────────────────
const Step2 = ({ data, set }: { data: BookingData; set: (k: keyof BookingData, v: string) => void }) => {
  // Generate next 30 available weekdays
  const availableDates: string[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (availableDates.length < 30) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      availableDates.push(d.toISOString().split("T")[0]);
    }
    d.setDate(d.getDate() + 1);
  }

  const formatDate = (iso: string) => {
    const dt = new Date(iso + "T00:00:00");
    return dt.toLocaleDateString("en-NG", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <div>
      <h3 className="text-xl font-heading font-bold text-foreground mb-2">Pick a Date</h3>
      <p className="text-muted-foreground text-sm mb-6">Available Monday – Friday. Select your preferred consultation date.</p>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-8 max-h-52 overflow-y-auto pr-1">
        {availableDates.map((iso) => (
          <button
            key={iso}
            onClick={() => set("date", iso)}
            className={`p-2.5 rounded-lg border text-center text-xs font-medium transition-all ${
              data.date === iso
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-card hover:border-accent/50 text-foreground"
            }`}
          >
            {formatDate(iso)}
          </button>
        ))}
      </div>

      <h3 className="text-xl font-heading font-bold text-foreground mb-2">Pick a Time</h3>
      <p className="text-muted-foreground text-sm mb-6">All times are in West Africa Time (WAT, UTC+1).</p>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {timeSlots.map((t) => (
          <button
            key={t}
            onClick={() => set("time", t)}
            className={`p-3 rounded-lg border text-center text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              data.time === t
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-card hover:border-accent/50 text-foreground"
            }`}
          >
            <Clock className="w-3 h-3" />
            {t}
          </button>
        ))}
      </div>
    </div>
  );
};

// ─── Step 3 – Project details ─────────────────────────────────────────────────
const inputCls = "w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition";

const Step3 = ({ data, set }: { data: BookingData; set: (k: keyof BookingData, v: string) => void }) => (
  <div className="space-y-6">
    <div>
      <h3 className="text-xl font-heading font-bold text-foreground mb-2">Your Information</h3>
      <p className="text-muted-foreground text-sm mb-5">We'll use this to confirm your booking and send reminders.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Full Name *</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input className={`${inputCls} pl-10`} placeholder="Emeka Okafor" value={data.name} onChange={(e) => set("name", e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Email Address *</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="email" className={`${inputCls} pl-10`} placeholder="emeka@company.com" value={data.email} onChange={(e) => set("email", e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Phone Number *</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="tel" className={`${inputCls} pl-10`} placeholder="+234 808 322 0355" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Company / Organisation</label>
          <input className={inputCls} placeholder="Your company name" value={data.company} onChange={(e) => set("company", e.target.value)} />
        </div>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-heading font-bold text-foreground mb-2">Project Details</h3>
      <p className="text-muted-foreground text-sm mb-5">Help us prepare for your consultation with some project context.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Project Location *</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input className={`${inputCls} pl-10`} placeholder="City, State, Nigeria" value={data.location} onChange={(e) => set("location", e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Project Type *</label>
          <select className={inputCls} value={data.projectType} onChange={(e) => set("projectType", e.target.value)}>
            <option value="">Select project type</option>
            {projectTypes.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Estimated Budget</label>
          <select className={inputCls} value={data.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select budget range</option>
            {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Project Description</label>
          <textarea
            rows={4}
            className={`${inputCls} resize-none`}
            placeholder="Briefly describe your project, key challenges, and what you hope to achieve..."
            value={data.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
      </div>
    </div>
  </div>
);

// ─── Step 4 – Confirmation summary ───────────────────────────────────────────
const Step4 = ({ data }: { data: BookingData }) => {
  const svc = services.find((s) => s.id === data.service);
  const cType = consultationTypes.find((c) => c.id === data.consultationType);
  const formatDate = (iso: string) => {
    if (!iso) return "—";
    const dt = new Date(iso + "T00:00:00");
    return dt.toLocaleDateString("en-NG", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  };

  const rows = [
    { label: "Service", value: svc?.title ?? "—" },
    { label: "Consultation", value: cType ? `${cType.label} (${cType.duration})` : "—" },
    { label: "Date", value: formatDate(data.date) },
    { label: "Time", value: data.time || "—" },
    { label: "Name", value: data.name || "—" },
    { label: "Email", value: data.email || "—" },
    { label: "Phone", value: data.phone || "—" },
    { label: "Company", value: data.company || "—" },
    { label: "Location", value: data.location || "—" },
    { label: "Project Type", value: data.projectType || "—" },
    { label: "Budget", value: data.budget || "Not specified" },
  ];

  return (
    <div>
      <h3 className="text-xl font-heading font-bold text-foreground mb-2">Review Your Booking</h3>
      <p className="text-muted-foreground text-sm mb-6">Please confirm all details before submitting.</p>
      <div className="rounded-xl border border-border overflow-hidden">
        {rows.map((r, i) => (
          <div key={r.label} className={`flex items-start gap-4 px-5 py-3.5 ${i % 2 === 0 ? "bg-muted/40" : "bg-background"}`}>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider w-28 shrink-0 pt-0.5">{r.label}</span>
            <span className="text-sm text-foreground">{r.value}</span>
          </div>
        ))}
        {data.description && (
          <div className="px-5 py-3.5 bg-muted/40">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Description</span>
            <p className="text-sm text-foreground leading-relaxed">{data.description}</p>
          </div>
        )}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        By submitting, you agree to be contacted by our team to confirm this appointment. A confirmation email will be sent to <span className="text-foreground font-medium">{data.email || "your email"}</span>.
      </p>
    </div>
  );
};

// ─── Success screen ───────────────────────────────────────────────────────────
const SuccessScreen = ({ data }: { data: BookingData }) => {
  const formatDate = (iso: string) => {
    if (!iso) return "";
    const dt = new Date(iso + "T00:00:00");
    return dt.toLocaleDateString("en-NG", { weekday: "long", month: "long", day: "numeric" });
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 px-4"
    >
      <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-accent" />
      </div>
      <h2 className="text-3xl font-heading font-extrabold text-foreground mb-3">Booking Confirmed!</h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        Your consultation has been scheduled. Our team will reach out within 2 business hours to confirm.
      </p>
      <div className="inline-flex flex-col sm:flex-row gap-3 items-center justify-center bg-muted rounded-xl px-6 py-4 mb-8">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-accent" />
          <span className="font-medium text-foreground">{formatDate(data.date)}</span>
        </div>
        <span className="hidden sm:block text-border">|</span>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-accent" />
          <span className="font-medium text-foreground">{data.time}</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">A confirmation has been sent to <span className="text-foreground font-medium">{data.email}</span></p>
    </motion.div>
  );
};

// ─── Main page ────────────────────────────────────────────────────────────────
const defaultData: BookingData = {
  service: "", consultationType: "", date: "", time: "",
  name: "", email: "", phone: "", company: "",
  location: "", projectType: "", budget: "", description: "",
};

const Booking = () => {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<BookingData>(defaultData);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k: keyof BookingData, v: string) => setData((prev) => ({ ...prev, [k]: v }));

  const canNext = () => {
    if (step === 0) return !!data.service && !!data.consultationType;
    if (step === 1) return !!data.date && !!data.time;
    if (step === 2) return !!data.name && !!data.email && !!data.phone && !!data.location && !!data.projectType;
    return true;
  };

  const handleNext = () => {
    if (!canNext()) {
      toast({ title: "Incomplete", description: "Please fill in all required fields before continuing.", variant: "destructive" });
      return;
    }
    setStep((s) => s + 1);
  };

  const handleSubmit = () => {
    setLoading(true);
    createBooking(data)
      .then(() => {
        setSubmitted(true);
        toast({ title: "Booking Submitted", description: "We'll confirm your consultation shortly." });
      })
      .catch((err: Error) => {
        toast({ title: "Submission Failed", description: err.message, variant: "destructive" });
      })
      .finally(() => setLoading(false));
  };

  const stepComponents = [
    <Step1 data={data} set={set} />,
    <Step2 data={data} set={set} />,
    <Step3 data={data} set={set} />,
    <Step4 data={data} />,
  ];

  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
              Smart Booking
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
              Book a Consultation
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Schedule a free or technical consultation with our COREN-registered engineers in just a few steps.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking wizard */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          {submitted ? (
            <SuccessScreen data={data} />
          ) : (
            <>
              <StepBar current={step} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                >
                  {stepComponents[step]}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
                <button
                  onClick={() => setStep((s) => s - 1)}
                  disabled={step === 0}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>

                {step < steps.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:bg-orange-dark transition-colors"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-navy-dark transition-colors disabled:opacity-60"
                  >
                    {loading ? "Submitting…" : <>Confirm Booking <ArrowRight className="w-4 h-4" /></>}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why book with us */}
      {!submitted && (
        <section className="section-padding bg-concrete">
          <div className="container-custom">
            <SectionHeading label="Why Book With Us" title="What to Expect" description="Our consultation process is designed to give you maximum value from the very first interaction." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: CheckCircle, title: "COREN-Registered Engineers", desc: "Every consultation is led by a licensed, experienced professional." },
                { icon: Clock, title: "Prompt Response", desc: "We confirm all bookings within 2 business hours of submission." },
                { icon: Calendar, title: "Flexible Scheduling", desc: "Morning and afternoon slots available Monday through Friday." },
                { icon: MapPin, title: "On-site or Virtual", desc: "Choose between an office visit, site visit, or video call." },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-xl bg-background border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-foreground mb-2">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Booking;
