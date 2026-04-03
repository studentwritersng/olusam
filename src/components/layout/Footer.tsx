import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-heading font-extrabold text-accent-foreground text-lg">OC</span>
              </div>
              <div>
                <p className="font-heading font-bold text-sm leading-tight">Olusam Civil</p>
                <p className="text-[10px] opacity-70 leading-tight">Construction Co. Ltd</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Building Nigeria's future with precision, integrity, and world-class engineering standards since 2005.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4 opacity-60">Quick Links</h4>
            <ul className="space-y-2">
              {["About Us", "Services", "Projects", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(" ", "-").replace("about-us", "about")}`}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all flex items-center gap-1 group"
                  >
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4 opacity-60">Services</h4>
            <ul className="space-y-2">
              {["Civil Engineering", "Structural Construction", "Road Construction", "Project Management", "Site Supervision"].map((item) => (
                <li key={item}>
                  <span className="text-sm opacity-80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4 opacity-60">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm opacity-80">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>12 Engineering Close, Victoria Island, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+234 801 234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@olusamcivil.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-60">© 2025 Olusam Civil Construction Company Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs opacity-60">RC: 123456</span>
            <span className="text-xs opacity-60">ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
