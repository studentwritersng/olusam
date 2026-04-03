import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendContactMessage } from "@/lib/api";

const Contact = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = {
      name:        (form.elements.namedItem("name")        as HTMLInputElement).value,
      email:       (form.elements.namedItem("email")       as HTMLInputElement).value,
      phone:       (form.elements.namedItem("phone")       as HTMLInputElement).value || undefined,
      projectType: (form.elements.namedItem("projectType") as HTMLSelectElement).value || undefined,
      message:     (form.elements.namedItem("message")     as HTMLTextAreaElement).value,
    };
    setLoading(true);
    sendContactMessage(payload)
      .then(() => {
        setSubmitted(true);
        toast({ title: "Message Sent", description: "We'll get back to you within 24 hours." });
      })
      .catch((err: Error) => {
        toast({ title: "Failed to Send", description: err.message, variant: "destructive" });
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">Contact</span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">Let's Build Together</h1>
            <p className="text-lg text-primary-foreground/80">Ready to start your project? Get in touch with our engineering team for a free consultation and quote.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-heading font-extrabold text-foreground">Get in Touch</h2>
            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Office Address", value: "13, Jimoh Street, Alagbado, Lagos, Nigeria", href: undefined },
                { icon: Phone, label: "Phone", value: "+234 808 322 0355", href: "tel:+2348083220355" },
                { icon: Mail, label: "Email", value: "info@olusamccc.qzz.io", href: "mailto:info@olusamccc.qzz.io" },
                { icon: Clock, label: "Working Hours", value: "Mon – Fri: 8:00 AM – 6:00 PM", href: undefined },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-lg bg-concrete border border-border">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-foreground font-medium mt-0.5 hover:text-accent transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-sm text-foreground font-medium mt-0.5">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border aspect-video">
              <iframe
                title="Olusam Civil Office Location – Alagbado, Lagos"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0!2d3.2833!3d6.6167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b93b0e1234567%3A0x0!2sAlagbado%2C+Lagos%2C+Nigeria!5e0!3m2!1sen!2sng!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="p-6 md:p-8 rounded-xl bg-card border border-border">
              <h3 className="text-xl font-heading font-bold text-card-foreground mb-6">Request a Quote</h3>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="text-xl font-heading font-bold text-foreground mb-2">Thank You!</h4>
                  <p className="text-muted-foreground">Your message has been received. Our team will contact you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 text-sm text-accent font-semibold hover:underline">Send another message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Full Name *</label>
                      <input required type="text" name="name" maxLength={100} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                      <input required type="email" name="email" maxLength={255} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
                      <input type="tel" name="phone" maxLength={20} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="+234 ..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Project Type</label>
                      <select name="projectType" className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                        <option>Select a service</option>
                        <option>Civil Engineering</option>
                        <option>Structural Construction</option>
                        <option>Road Construction</option>
                        <option>Project Management</option>
                        <option>Site Supervision</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Project Details *</label>
                    <textarea required name="message" maxLength={2000} rows={5} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Describe your project requirements, location, and timeline..." />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-orange-dark transition-colors disabled:opacity-60"
                  >
                    {loading ? "Sending..." : <><Send className="w-4 h-4" /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
