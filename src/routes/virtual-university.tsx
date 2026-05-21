import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Award,
  Users,
  CheckCircle2,
  Download,
  Phone,
  MessageCircle,
  Mail,
  ChevronDown,
  Sparkles,
  Globe2,
  Clock,
  Wallet,
  Building2,
  Laptop,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import hero from "@/assets/hero-2.webp";
import hero1 from "@/assets/hero-1.webp";
import hero3 from "@/assets/hero-3.webp";
import { CONTACT_INFO, ADMISSION_DOCS } from "@/config/data";
import { SEO } from "@/components/seo/SEO";

export default function VirtualUniversityPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "FAQPage"],
    "name": "Virtual University Muridke Campus",
    "description": "First Federal Government Virtual University Campus in Muridke. Apply for BS, Associate Degrees & Diplomas. PKR 3,200 monthly fee.",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the fee structure for Virtual University in Muridke?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The monthly tuition fee is PKR 3,200, with a one-time admission fee of PKR 12,000."
        }
      },
      {
        "@type": "Question",
        "name": "Are there scholarships available for VU Muridke?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Need-Based, Disability-Based, and Merit-Based government scholarships are available."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO 
        title="Virtual University Muridke Campus - VU Admissions & Degree Programs"
        description="Apply to the Virtual University Muridke campus for affordable BS, Associate Degree, and diploma programs with government-recognized certification."
        keywords="Virtual University Muridke, VU Admissions Muridke, VU Muridke Campus, Virtual University Campus in Muridke"
        url="https://Winwareinstitute.com/virtual-university"
        image="https://Winwareinstitute.com/assets/hero-2.webp"
        schema={schema}
      />
      <Navbar />
      <main>
        <VUHero />
        <VUAbout />
        <WhyVU />
        <Programs />
        <AdmissionProcess />
        <Facilities />
        <FeePreview />
        <VUTestimonials />
        <VUFaq />
        <ContactCTAs />
        <AdmissionBanner />
      </main>
      <Footer />
    </div>
  );
}

const slides = [hero, hero1, hero3];

function VUHero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[80vh] min-h-[520px] overflow-hidden">
      <motion.img
        key={i}
        src={slides[i]}
        alt="Virtual University"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/70 to-primary/60" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl text-white">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-sm font-medium border border-white/20">
            <Sparkles className="w-4 h-4 text-primary-glow" /> PVC (Pmdk01) Muridke Campus
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Virtual University <span className="gradient-text">Muridke Campus</span> - Study at VU in Muridke
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl">
            Pakistan's first Federal Government Virtual University Campus in Muridke. Work in the morning, study in the evening with complete academic guidance and highly affordable fees.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={ADMISSION_DOCS.form} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-90 transition">
              <Download className="w-4 h-4" /> Download Admission Form
            </a>
             <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition">
              <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function VUAbout() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl sm:text-4xl font-extrabold">About <span className="gradient-text">Virtual University</span> Muridke</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Virtual University of Pakistan (VU) is a federally chartered, HEC-recognized public university. We are proud to operate the first Government University Campus (PVC Pmdk01) in Muridke, built on a vast 1-Kanal facility behind Mujahid Hotel, G.T Road.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "HEC Recognized & Federal Government Chartered",
              "Highly affordable: PKR 3,200 Monthly Fee",
              "Need, Disability & Merit-Based Scholarships available",
              "Admissions open for students with 45% marks (or lower)",
              "Flexible Schedule: Work in the morning, study in the evening",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-foreground/90">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-elegant aspect-[4/3]">
          <img src={hero1} alt="VU campus" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

const why = [
  { icon: Award, title: "HEC Recognized", desc: "Globally accepted degrees from a federally chartered university." },
  { icon: Wallet, title: "Most Affordable", desc: "Just PKR 3,200/month. No heavy financial burden on your family." },
  { icon: Users, title: "Scholarships", desc: "Government scholarships available that can waive the entire fee." },
  { icon: Laptop, title: "Modern Campus", desc: "1 Kanal spacious campus with computer labs and library." },
  { icon: Clock, title: "Flexible Timings", desc: "Study in the evening. Perfect for working professionals." },
  { icon: Globe2, title: "Easy Admission", desc: "Apply with just PKR 500 processing fee. 45% marks eligibility." },
];

function WhyVU() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Why Choose <span className="gradient-text">Virtual University</span></h2>
          <p className="mt-3 text-muted-foreground">Quality government education that fits your life and budget.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {why.map((w, i) => (
            <motion.div key={w.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="p-6 rounded-2xl bg-card border border-border shadow-card hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl gradient-primary inline-flex items-center justify-center text-primary-foreground shadow-elegant">
                <w.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const vuFaculties = [
  {
    name: "Faculty of Arts",
    categories: [
      { name: "BS Programs", items: ["BS Economics", "BS English (Applied Linguistics)", "BS Islamic Studies", "BS Mass Communication", "BS Psychology", "BS Sociology"] },
      { name: "Associate Degrees", items: ["Associate Degree in Arts", "Associate Degree in Economics", "Associate Degree in English (Applied Linguistics)", "Associate Degree in Mass Communication", "Associate Degree in Psychology", "Associate Degree in Sociology"] },
      { name: "Diplomas", items: ["Diploma in Applied Psychology", "Diploma in English Language Teaching", "Diploma in Linguistics", "Diploma in Television Production"] },
      { name: "BS Lateral Degrees", items: ["BS Lateral Degree in Economics", "BS Lateral Degree in English (Applied Linguistics)", "BS Lateral Degree in Mass Communication", "BS Lateral Degree in Psychology", "BS Lateral Degree in Sociology"] }
    ]
  },
  {
    name: "Faculty of Computer Science & IT",
    categories: [
      { name: "BS Programs", items: ["BS Computer Science", "BS Data Science", "BS Information Technology", "BS Software Engineering"] },
      { name: "Associate Degrees", items: ["Associate Degree in Computer Networking", "Associate Degree in Computer Science", "Associate Degree in Data Science", "Associate Degree in Database Management System", "Associate Degree in Web Design and Development"] },
      { name: "Diplomas", items: ["Diploma in Computer Science", "Diploma in Information Technology"] },
      { name: "BS Lateral Degrees", items: ["BS Lateral Degree in Computer Science", "BS Lateral Degree in Information Technology", "BS Lateral Degree in Software Engineering"] }
    ]
  },
  {
    name: "Faculty of Education",
    categories: [
      { name: "BS Programs", items: ["BS B.Ed. (Hons) Elementary", "BS B.Ed. (Hons.) Early Childhood Care and Education", "B.Ed. Elementary (2.5-Year)", "B.Ed. Secondary (1.5-Year Program)"] },
      { name: "Associate Degrees", items: ["Associate Degree in Early Childhood Care and Education", "Associate Degree in Education"] },
      { name: "BS Lateral Degrees", items: ["BS Lateral Degree in B.Ed. (Hons) Elementary", "BS Lateral Degree in B.Ed. (Hons.) Early Childhood Care and Education"] }
    ]
  },
  {
    name: "Faculty of Management",
    categories: [
      { name: "BS Programs", items: ["BS Accounting & Finance", "BS Bachelor of Business & Information Technology (BBIT)", "BS Business Administration", "BS Commerce", "BS Public Administration"] },
      { name: "Associate Degrees", items: ["Associate Degree in Accounting & Finance", "Associate Degree in Business Administration", "Associate Degree in Business Analytics", "Associate Degree in Commerce", "Associate Degree in Human Resource Management", "Associate Degree in Islamic Banking", "Associate Degree in Operations Management", "Associate Degree in Public Administration", "Associate Degree in Sales and Marketing", "Associate Degree in Supply Chain Management"] },
      { name: "Diplomas", items: ["Diploma in Accounting", "Diploma in Accounting & Finance", "Diploma in Banking & Finance", "Diploma in Business Administration", "Diploma in Entrepreneurship & SME Management", "Diploma in Finance", "Diploma in Human Resource Management", "Diploma in Marketing Management", "Diploma in Public Administration"] },
      { name: "Specializations", items: ["Specialization in Banking", "Specialization in Finance", "Specialization in Human Resource Management", "Specialization in Management", "Specialization in Marketing"] },
      { name: "BS Lateral Degrees", items: ["BS Lateral Degree in Accounting & Finance", "BS Lateral Degree in Business & Information Technology (BSBIT)", "BS Lateral Degree in Business Administration", "BS Lateral Degree in Commerce", "BS Lateral Degree in Public Administration"] }
    ]
  },
  {
    name: "Faculty of Science & Technology",
    categories: [
      { name: "BS Programs", items: ["BS Bioinformatics", "BS Biotechnology", "BS Mathematics", "BS Statistics", "BS Zoology"] },
      { name: "Associate Degrees", items: ["Associate Degree in Biotechnology", "Associate Degree in Mathematics", "Associate Degree in Science", "Associate Degree in Statistics", "Associate Degree in Zoology"] },
      { name: "Diplomas", items: ["Diploma in Bioinformatics", "Diploma in Molecular Biology"] },
      { name: "BS Lateral Degrees", items: ["BS Lateral Degree in Bioinformatics", "BS Lateral Degree in Biotechnology", "BS Lateral Degree in Mathematics", "BS Lateral Degree in Zoology"] }
    ]
  }
];

function Programs() {
  const [activeFaculty, setActiveFaculty] = useState(vuFaculties[0].name);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Academic <span className="gradient-text">Programs</span></h2>
          <p className="mt-3 text-muted-foreground">Comprehensive degree programs across multiple faculties.</p>
        </div>

        <div className="mt-12">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {vuFaculties.map((f) => (
              <button
                key={f.name}
                onClick={() => setActiveFaculty(f.name)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeFaculty === f.name 
                    ? "bg-primary text-primary-foreground shadow-elegant" 
                    : "bg-secondary text-secondary-foreground hover:bg-primary/20"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {vuFaculties.map((f) => 
              f.name === activeFaculty && (
                <motion.div
                  key={f.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
                >
                  {f.categories.map((cat) => (
                    <div key={cat.name} className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" /> {cat.name}
                      </h3>
                      <ul className="space-y-2.5">
                        {cat.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "Apply", desc: "Pay PKR 500 processing fee and submit admission form." },
  { n: "02", title: "Visit Campus", desc: "Bring intermediate/graduation certificates to Muridke Campus." },
  { n: "03", title: "Document Verification", desc: "We verify documents. 45% marks or lower are eligible." },
  { n: "04", title: "Admission Fee", desc: "Pay the one-time PKR 12,000 admission fee." },
  { n: "05", title: "Start Classes", desc: "Pay PKR 3,200 monthly & start your classes." },
];

function AdmissionProcess() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Admission <span className="gradient-text">Process</span></h2>
          <p className="mt-3 text-muted-foreground">Five simple steps to start your degree.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="p-5 rounded-2xl bg-card border border-border">
              <div className="text-3xl font-extrabold gradient-text">{s.n}</div>
              <h3 className="mt-2 font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const facilities = [
  { icon: Building2, t: "1-Kanal Campus" },
  { icon: Laptop, t: "Computer Labs" },
  { icon: BookOpen, t: "Library Access" },
  { icon: Users, t: "Expert Tutors" },
  { icon: GraduationCap, t: "Exam Center" },
  { icon: Globe2, t: "Free Wi-Fi" },
];

function Facilities() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">Campus <span className="gradient-text">Facilities</span></h2>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {facilities.map((f, i) => (
            <motion.div key={f.t} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl bg-card border border-border text-center hover:shadow-elegant transition">
              <f.icon className="w-7 h-7 mx-auto text-primary" />
              <p className="mt-3 text-sm font-medium">{f.t}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeePreview() {
  const tiers = [
    { name: "Monthly Fee", price: "PKR 3,200", per: "per month", note: "Highly affordable fee for BS and Associate Degree programs. Semester duration is 6 months." },
    { name: "Admission Fee", price: "PKR 12,000", per: "one time", note: "Paid only once at the time of admission." },
    { name: "Application Fee", price: "PKR 500", per: "processing fee", note: "Apply easily with a minimal initial processing fee." },
  ];
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Fee <span className="gradient-text">Structure</span></h2>
          <p className="mt-3 text-muted-foreground">The most affordable government university degrees in the region.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className="p-7 rounded-2xl bg-card border border-border shadow-card hover:border-primary transition">
              <p className="text-sm font-bold text-primary">{t.name}</p>
              <p className="mt-3 text-3xl font-extrabold">{t.price}</p>
              <p className="text-xs text-muted-foreground">{t.per}</p>
              <p className="mt-4 text-sm text-foreground/80">{t.note}</p>
            </div>
          ))}
        </div>
        
        {/* Scholarship Banner inside Fee Section */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 p-6 sm:p-8 flex items-center gap-6 max-w-4xl mx-auto">
          <div className="hidden sm:flex w-16 h-16 rounded-full bg-primary/20 items-center justify-center shrink-0">
            <Award className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Government Scholarships Available</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We offer Need-Based, Disability-Based, and Merit-Based scholarships. Deserving students can get their <b>entire fee waived off</b> through government support programs.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-90 transition">
            <MessageCircle className="w-4 h-4" /> Discuss Scholarships
          </a>
        </div>
      </div>
    </section>
  );
}

const tms = [
  { name: "Ahmad R.", role: "BSCS Student", q: "Winware made VU admission effortless. The PKR 3,200 monthly fee is easily manageable." },
  { name: "Sana K.", role: "MBA Student", q: "I was juggling a job and degree — the flexibility and tutors made it possible to study in the evening." },
  { name: "Bilal A.", role: "BS IT Graduate", q: "From admission to final semester, every step was guided. The 1-Kanal campus is amazing." },
];

function VUTestimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">Student <span className="gradient-text">Voices</span></h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {tms.map((t) => (
            <div key={t.name} className="p-7 rounded-2xl bg-card border border-border shadow-card">
              <p className="text-foreground/90 italic">"{t.q}"</p>
              <div className="mt-5">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "Is the Virtual University degree HEC recognized?", a: "Yes. VU is a federally chartered public university and all its degrees are HEC recognized and globally accepted." },
  { q: "What is the fee structure?", a: "The processing fee is PKR 500, the one-time admission fee is PKR 12,000, and the monthly tuition fee is PKR 3,200 for a 6-month semester." },
  { q: "Can I study while working a full-time job?", a: "Absolutely. You can work in the morning and take your classes in the evening. Our timings accommodate working professionals perfectly." },
  { q: "What are the eligibility criteria?", a: "Students who have passed Intermediate or Graduation can apply. Even students with 45% or lower marks are eligible." },
  { q: "Do you offer scholarships?", a: "Yes, we offer Need-Based, Disability-Based, and Merit-Based scholarships backed by the government." },
];

function VUFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 bg-secondary/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">Frequently Asked <span className="gradient-text">Questions</span></h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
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

function ContactCTAs() {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold">Have Questions? Talk to Us.</h2>
        <p className="mt-3 text-muted-foreground">Our admission counselors are ready to help — call, message or visit the campus.</p>
        <p className="mt-2 font-medium">Campus Address: Behind Mujahid Hotel, G.T Road, Muridke</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border font-semibold hover:border-primary transition"><Phone className="w-4 h-4 text-primary" /> 0344-4141-143</a>
          <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[oklch(0.65_0.18_150)] text-white font-semibold hover:opacity-90 transition"><MessageCircle className="w-4 h-4" /> WhatsApp Inquiry</a>
          <a href={ADMISSION_DOCS.form} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-90 transition"><Download className="w-4 h-4" /> Download Form</a>
        </div>
      </div>
    </section>
  );
}

function AdmissionBanner() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl p-10 lg:p-16 bg-dark text-dark-foreground">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary blur-3xl opacity-40" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary-glow blur-3xl opacity-30" />
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl lg:text-4xl font-extrabold">Admissions Are <span className="gradient-text">Open</span></h3>
              <p className="mt-3 text-dark-foreground/80 max-w-xl">Intermediate and Graduation pass students can apply. Secure your seat with just PKR 500 processing fee.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={ADMISSION_DOCS.form} className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition"><Download className="w-4 h-4" /> Admission Form</a>
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-dark font-semibold hover:bg-white/90 transition"><Phone className="w-4 h-4" /> 0344-4141-143</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


