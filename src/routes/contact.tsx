import { motion } from "framer-motion";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Download,
  ChevronDown,
  Building2,
  Users,
  Sparkles,
  Coffee,
} from "lucide-react";
import { CONTACT_INFO, ADMISSION_DOCS } from "@/config/data";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";
import { SEO } from "@/components/seo/SEO";
import hero from "@/assets/hero-3.webp";

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Winware Institute of Computer Science",
    "description": "Contact Winware Institute of Computer Science in Muridke. Visit our campus behind Mujahid Hotel, G.T Road.",
    "url": "https://Winwareinstitute.com/contact",
    "telephone": CONTACT_INFO.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Behind Mujahid Hotel, G.T Road",
      "addressLocality": "Muridke",
      "addressRegion": "Punjab",
      "addressCountry": "PK"
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO 
        title="Contact Best Training Institute in Muridke - Winware"
        description="Contact Winware Institute of Computer Science in Muridke. Visit our campus behind Mujahid Hotel, G.T Road."
        keywords="Contact Winware Institute Muridke, IT Institute Contact Muridke, Skills Development Institute Muridke, Computer College in Muridke"
        schema={schema}
      />
      <Navbar />
      <main>
        <ContactHero />
        <ContactCards />
        <CTAButtons />
        <WhyVisit />
        <ContactForm />
        <MapSection />
        <ContactFaq />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function ContactHero() {
  return (
    <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
      <img src={hero} alt="Winware campus" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/70 to-primary/60" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-white max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-sm font-medium">
            <Sparkles className="w-4 h-4" /> Get in Touch
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold">Let's <span className="gradient-text">Talk</span></h1>
          <p className="mt-5 text-lg text-white/85">Visit our campus, give us a call or message on WhatsApp — our team will guide you through everything.</p>
        </motion.div>
      </div>
    </section>
  );
}

const cards = [
  { icon: Phone, t: "Phone", v: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone.replace(/\s/g, "")}` },
  { icon: Mail, t: "Email", v: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { icon: Clock, t: "Office Hours", v: CONTACT_INFO.officeHours, href: "#" },
  { icon: MessageCircle, t: "WhatsApp", v: "Message us", href: `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}` },
];

function ContactCards() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c, i) => (
          <motion.a key={c.t} href={c.href}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className="p-6 rounded-2xl bg-card border border-border shadow-card hover:-translate-y-1 hover:border-primary transition-all block">
            <div className="w-12 h-12 rounded-xl gradient-primary inline-flex items-center justify-center text-primary-foreground">
              <c.icon className="w-5 h-5" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{c.t}</p>
            <p className="font-semibold mt-1">{c.v}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function CTAButtons() {
  return (
    <section className="pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold">Reach Out <span className="gradient-text">Instantly</span></h2>
        <p className="mt-3 text-muted-foreground">No forms. No waiting. Pick what works best for you.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border font-semibold hover:border-primary transition"><Phone className="w-4 h-4 text-primary" /> Call Now</a>
          <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition"><MessageCircle className="w-4 h-4" /> WhatsApp Inquiry</a>
          <a href={`mailto:${CONTACT_INFO.email}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border font-semibold hover:border-primary transition"><Mail className="w-4 h-4 text-primary" /> Email Us</a>
          <a href={ADMISSION_DOCS.form} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-90 transition"><Download className="w-4 h-4" /> Download Form</a>
        </div>
      </div>
    </section>
  );
}

const visit = [
  { icon: Building2, t: "Modern Campus", d: "Walk through our labs, classrooms and student lounges." },
  { icon: Users, t: "Meet the Team", d: "Talk to admission counselors and senior trainers in person." },
  { icon: Coffee, t: "Free Consultation", d: "Get personalized career guidance over a complimentary chai." },
];

function WhyVisit() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Why Visit <span className="gradient-text">Winware</span></h2>
          <p className="mt-3 text-muted-foreground">Come see why students choose us in person.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {visit.map((v, i) => (
            <motion.div key={v.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="p-7 rounded-2xl bg-card border border-border shadow-card">
              <div className="w-12 h-12 rounded-xl gradient-primary inline-flex items-center justify-center text-primary-foreground">
                <v.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section id="map" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Find Our <span className="gradient-text">Campus</span></h2>
          <p className="mt-3 text-muted-foreground">{CONTACT_INFO.campus.name}</p>
        </div>
        <div className="mt-10 rounded-3xl overflow-hidden shadow-elegant border border-border aspect-[16/8]">
          <iframe
            title="Winware Campus Location"
            src={CONTACT_INFO.campus.mapUrl}
            className="w-full h-full border-0"
            loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="mt-8 text-center">
          <a
            href={CONTACT_INFO.campus.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-95 transition-all hover:scale-105"
          >
            <MapPin className="w-4 h-4" /> Get Directions on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

const cfaqs = [
  { q: "What are your campus visiting hours?", a: "We're open Monday through Saturday, 9:00 AM to 8:00 PM. Sundays closed." },
  { q: "Do I need an appointment to visit?", a: "Walk-ins are welcome, but calling ahead helps us prepare a counselor for you." },
  { q: "Can I get course information by WhatsApp?", a: "Yes. Message us on WhatsApp and we'll share course details, fees and schedules instantly." },
  { q: "How do I apply for admission?", a: "Download the admission form, fill it out and bring it to our campus with required documents." },
];

function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">Frequently Asked <span className="gradient-text">Questions</span></h2>
        <div className="mt-10 space-y-3">
          {cfaqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl bg-card border border-border overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-medium">
                {f.q}
                <ChevronDown className={`w-5 h-5 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <div className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl p-10 lg:p-16 bg-dark text-dark-foreground">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary blur-3xl opacity-40" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary-glow blur-3xl opacity-30" />
          <div className="relative text-center">
            <h3 className="text-2xl lg:text-4xl font-extrabold">Ready to Start Your <span className="gradient-text">Journey</span>?</h3>
            <p className="mt-3 text-dark-foreground/80 max-w-xl mx-auto">Download the admission form or talk to our team today.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={ADMISSION_DOCS.form} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition"><Download className="w-4 h-4" /> Admission Form</a>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-dark font-semibold hover:bg-white/90 transition"><MessageCircle className="w-4 h-4" /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


