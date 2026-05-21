import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { COURSES, CONTACT_INFO, SOCIAL_LINKS } from "@/config/data";

const courseLinks = COURSES.slice(0, 8).map(c => c.name);
const quickLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Virtual University", href: "/virtual-university" },
  { label: "Admissions", href: "/#admissions" },
  { label: "Events", href: "/events" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-primary-glow blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/assets/logo.webp" alt="Winware Institute of Computer Science" className="h-36 w-auto object-contain" loading="lazy" decoding="async" />
          </div>
          <p className="text-sm text-dark-foreground/70 leading-relaxed">
            Empowering the next generation of IT professionals with practical, career-focused training.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.name === "Facebook" ? Facebook : 
                            link.name === "Instagram" ? Instagram :
                            link.name === "LinkedIn" ? Linkedin : Youtube;
              return (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name} className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary inline-flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/70">
            {quickLinks.map((l) => (
              <li key={l.label}><a href={l.href} className="hover:text-primary-glow transition-colors">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Courses</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/70">
            {courseLinks.map((l) => (
              <li key={l}><a href="/courses" className="hover:text-primary-glow transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-dark-foreground/70">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary-glow" /><span>{CONTACT_INFO.campus.name}</span></li>
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-primary-glow" /><a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">{CONTACT_INFO.phone}</a></li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-primary-glow" /><a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary transition-colors">{CONTACT_INFO.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-dark-foreground/60">
        <p>© {new Date().getFullYear()} Winware Institute of Computer Science. All rights reserved.</p>
        <p>Built with passion for student success.</p>
      </div>
    </footer>
  );
}

