import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Code2, Palette, Megaphone, Briefcase, Globe, Video, FileSpreadsheet, ShoppingCart,
  GraduationCap, Users, Award, TrendingUp, CheckCircle2, BookOpen, Rocket, ClipboardCheck,
  Monitor, Sparkles, HeartHandshake, Trophy, ChevronDown, ChevronLeft, ChevronRight,
  Calendar, MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, ArrowRight, Quote,
  Download, MessageCircle, Laptop, ShieldCheck, Cpu
} from "lucide-react";
import hero1 from "@/assets/hero-1.webp";
import hero2 from "@/assets/hero-2.webp";
import hero3 from "@/assets/hero-3.webp";
import aboutImg from "@/assets/about.webp";
import gal1 from "@/assets/gallery-1.webp";
import gal2 from "@/assets/gallery-2.webp";
import gal3 from "@/assets/gallery-3.webp";
import gal4 from "@/assets/gallery-4.webp";
import ceo1 from "@/assets/ceo-1.webp";
import logoMicroDm from "@/assets/featured-logos/micro-dm.webp";
import logoMicroGd from "@/assets/featured-logos/micro-gd.webp";
import logoMicroSe from "@/assets/featured-logos/micro-se.webp";
import logoMicroWeb from "@/assets/featured-logos/micro-web.webp";
import { CONTACT_INFO, COURSES, ADMISSION_DOCS } from "@/config/data";
import { Link } from "react-router-dom";

const slugify = (text: string) => 
  text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/* ───────── HERO SLIDER ───────── */
const slides = [
  {
    img: hero1,
    eyebrow: "Best IT Institute in Muridke",
    title: "Learn Skills That Get You Hired in Muridke",
    sub: "Industry-grade training in development, design, marketing & freelancing for Muridke students and local professionals.",
  },
  {
    img: hero2,
    eyebrow: "Muridke's Modern Labs · Expert Trainers",
    title: "Build a Future-Proof Career in IT",
    sub: "Hands-on projects, mentorship and certifications that prepare you for global opportunities from Muridke.",
  },
  {
    img: hero3,
    eyebrow: "Earn While You Learn",
    title: "From Classroom to Freelance Income",
    sub: "We don't just teach — we help you land your first client and your first job.",
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const statItems = [
    { icon: Users, label: "Students Trained", to: 8500, suffix: "+" },
    { icon: BookOpen, label: "Courses Available", to: 19, suffix: "+" },
    { icon: Award, label: "Certifications", to: 6200, suffix: "+" },
    { icon: TrendingUp, label: "Success Rate", to: 96, suffix: "%" },
  ];

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-[95vh] w-full overflow-hidden flex flex-col justify-between">
      {/* Slide Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={i}
            src={slides[i].img}
            alt={slides[i].title}
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority={i === 0 ? "high" : "auto"}
            loading={i === 0 ? "eager" : "lazy"}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-[#0b132b]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center pt-24 pb-12 w-full">
        <div className="max-w-3xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles className="w-3.5 h-3.5 text-primary-glow animate-pulse" />
                <span>{slides[i].eyebrow}</span>
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                {slides[i].title.split(" ").map((w, idx) => 
                  idx === slides[i].title.split(" ").length - 1 ? (
                    <span key={w} className="text-primary block sm:inline">{w} </span>
                  ) : (
                    w + " "
                  )
                )}
              </h1>
              <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/85 max-w-2xl leading-relaxed">
                {slides[i].sub}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link 
              to="/courses" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
            >
              Explore Courses <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/30 backdrop-blur-md text-white font-bold hover:bg-white hover:text-dark transition-all duration-300 hover:scale-105"
            >
              Apply Now
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${idx === i ? "w-10 bg-primary-glow" : "w-4 bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Stats Cards */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mb-10 lg:-mb-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-elegant">
          {statItems.map(({ icon: Icon, label, to, suffix }, idx) => (
            <div key={label} className="flex items-center gap-4 p-2">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-foreground tracking-tight">
                  <Counter to={to} suffix={suffix} />
                </div>
                <p className="text-xs text-muted-foreground font-semibold">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── COUNTER ANIMATION ───────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

export function PromoSection() {
  return (
    <section className="py-24 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Featured Offer</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Join Our Industry-Ready IT Programs with <span className="text-primary">Guaranteed Support</span></h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">Fast-track your career with practical training, soft skills mastery, and placement-focused learning for immediate results.</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-white border border-border/80 p-6 shadow-elegant">
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Active Courses</span>
              <div className="mt-4 text-4xl font-extrabold text-foreground">100+</div>
              <p className="mt-2 text-sm text-muted-foreground">Courses in web development, AI, design, marketing, and freelancing.</p>
            </div>
            <div className="rounded-[2rem] bg-white border border-border/80 p-6 shadow-elegant">
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Alumni Success</span>
              <div className="mt-4 text-4xl font-extrabold text-foreground">18K+</div>
              <p className="mt-2 text-sm text-muted-foreground">Graduates who found jobs, got promotions, and built side-income streams.</p>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-border/80 bg-card p-8 shadow-elegant">
            <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Job Placement Success</span>
            <h3 className="mt-4 text-3xl font-extrabold text-foreground">98% placement support with top industry partners</h3>
            <p className="mt-4 text-sm text-muted-foreground">Our dedicated placement team provides interview coaching, resume support, and employer connections.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Live project guidance",
                "Interview preparation",
                "Freelancing portfolio support",
                "Career coaching sessions",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-secondary/80 p-4 text-sm text-foreground">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-[#081827] text-white shadow-elegant">
          <img src={gal3} alt="Career training" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="relative p-10 sm:p-12">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <span className="text-xs uppercase tracking-[0.35em] text-primary font-bold">Soft Skills Mastery</span>
              <h3 className="mt-4 text-3xl font-extrabold">Career Excellence with Mandatory <span className="text-primary">Soft Skill Training</span></h3>
              <p className="mt-4 text-sm text-white/80">Build professional communication, teamwork, and job-readiness skills that help you stand out.</p>

              <div className="mt-8 space-y-3">
                {[
                  "95% confidence increase",
                  "90% interview readiness",
                  "100% workplace communication training",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/courses" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-elegant hover:opacity-95 transition">
                  Explore Programs
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition">
                  Talk to Admissions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── STATS / ACHIEVEMENTS SECTION ───────── */
export function Stats() {
  const achievements = [
    {
      title: "Practical Approach",
      desc: "Our courses are 90% hands-on training, ensuring students learn by doing.",
      img: gal2
    },
    {
      title: "Freelancing Success",
      desc: "Hundreds of our students earn active income on Fiverr and Upwork before graduation.",
      img: gal3
    },
    {
      title: "Industry Collaboration",
      desc: "We partner with leading tech companies to host workshops and facilitate job placements.",
      img: gal4
    }
  ];

  return (
    <section className="py-24 bg-secondary/30 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Redefining Excellence</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Student Achievements & <span className="text-primary">Success Stories</span></h2>
          <p className="mt-4 text-muted-foreground">See how Winware is creating opportunities and building futures in IT.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-card border border-border/80 rounded-3xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300"
            >
              <div className="aspect-video relative overflow-hidden bg-muted">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-dark/60" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FEATURED COURSES ───────── */
export function Courses() {
  const featured = COURSES.slice(0, 8);
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);

  useEffect(() => {
    if (!carouselApi) return;
    const interval = window.setInterval(() => carouselApi.scrollNext(), 4200);
    return () => window.clearInterval(interval);
  }, [carouselApi]);

  return (
    <section id="courses" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Featured Programs</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Explore Career-Ready <span className="text-primary">Programs</span></h2>
          <p className="mt-4 text-muted-foreground">Choose high-impact courses built for jobs, freelancing, and professional growth.</p>
        </div>

        <div className="mt-14 relative">
          <Carousel
            opts={{ loop: true, containScroll: "trimSnaps", align: "start", draggable: true }}
            setApi={setCarouselApi}
            className="relative w-full"
          >
            <CarouselContent className="-ml-5 pb-4">
              {featured.map((course, idx) => {
                const Icon = course.icon;
                return (
                  <CarouselItem key={course.id} className="pl-5 basis-full sm:basis-1/2 lg:basis-1/4">
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (idx % 4) * 0.05, duration: 0.4 }}
                      className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                    >
                      <div className="relative overflow-hidden bg-slate-100 aspect-video">
                        <img
                          src={course.thumbnail}
                          alt={course.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="eager"
                        />
                        <span className="absolute top-4 left-4 rounded-full bg-red-600 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white shadow-sm">
                          Micro Degree Program - 1 Year
                        </span>
                      </div>
                      <div className="p-5 flex flex-col grow">
                        <h3 className="text-base font-semibold text-slate-950 line-clamp-2">{course.name}</h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-700">Industry Ready</span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-700">Job Support</span>
                        </div>
                        <p className="mt-4 text-sm text-slate-600 leading-relaxed line-clamp-3">{course.description}</p>
                        <div className="mt-auto flex items-center justify-between gap-3">
                          <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-semibold">{course.duration}</span>
                          <Link
                            to={`/course/${slugify(course.name)}`}
                            className="inline-flex items-center justify-center rounded-full bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 w-full sm:w-auto"
                          >
                            Start Learning
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-2 pt-4 pointer-events-none sm:px-4">
              <CarouselPrevious className="pointer-events-auto" />
              <CarouselNext className="pointer-events-auto" />
            </div>
          </Carousel>
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
          >
            View All 19 Courses <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── ABOUT Winware ───────── */
export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Visuals */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-primary/10 opacity-90 blur-3xl rounded-3xl" />
          <img 
            src={aboutImg} 
            alt="Winware Academic Excellence" 
            className="relative rounded-3xl shadow-elegant w-full h-auto object-cover border border-border" 
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-6 shadow-elegant hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary inline-flex items-center justify-center shadow-md">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight">12+ Years</div>
                <div className="text-xs text-muted-foreground font-semibold">Of Local Leadership</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Story details */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Introduction</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            Where Ambitious Students Become <span className="text-primary">IT Professionals</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-base lg:text-lg leading-relaxed">
            Winware IT Institute is Muridke's premier training campus. Our focus is centered on career readiness. Through highly interactive labs, certified professional mentors, and curated project exercises, we enable students to build technical competency and create reliable freelancing income streams.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-card border border-border/80">
              <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Our Mission</span>
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">To offer standard skill acquisition programs, making modern technology careers accessible to everyone in Muridke.</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border/80">
              <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary-glow shrink-0" />
                <span>Our Vision</span>
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">To establish a leading educational ecosystem supporting industrial growth, freelancing entrepreneurship, and digital literacy.</p>
            </div>
          </div>

          <div className="mt-10">
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
            >
              Talk to Our Counselors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

/* ───────── CEO MESSAGE ───────── */
export function CEOMessage() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary-glow/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 right-1/4 w-[300px] h-[300px] rounded-full bg-primary blur-[100px]" />
        <div className="absolute bottom-20 left-1/4 w-[300px] h-[300px] rounded-full bg-primary-glow blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* CEO Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 to-primary-glow/20 opacity-60 blur-2xl rounded-3xl" />
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-elegant bg-card">
              <img
                src={ceo1}
                alt="CEO of Winware Institute"
                className="w-full h-auto object-cover aspect-square"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-40" />
            </div>
            
            {/* Badge */}
            <div className="absolute -bottom-8 -right-8 bg-card border-2 border-primary rounded-2xl p-6 shadow-elegant backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-glow inline-flex items-center justify-center shadow-md">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-extrabold tracking-tight">Visionary Leader</div>
                  <div className="text-xs text-muted-foreground font-semibold">IT Education Pioneer</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CEO Message Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 mb-6">
              <Quote className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest">CEO Message</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6">
              <span className="text-primary">Pakistan No.1</span> IT Training Institute
            </h2>

            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-6">
              We are a renowned professional and academic institution dedicated to excellence in education, offering a diverse range of programs and higher education diplomas tailored to meet global standards and industry requirements.
            </p>

            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-8">
              Our curriculum is meticulously designed to equip students with the knowledge, skills, and competencies needed to thrive in an ever-evolving global landscape. Each year, more than 1,000 students successfully post graduate, graduate, and pursue masters from our institution, joining a growing network of accomplished alumni who continue to make significant contributions across various fields and industries.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">Global Standards</h3>
                  <p className="text-xs text-muted-foreground mt-1">Curriculum designed to meet international industry requirements</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">Proven Success</h3>
                  <p className="text-xs text-muted-foreground mt-1">1,000+ graduates annually joining industry leaders globally</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm">Strong Network</h3>
                  <p className="text-xs text-muted-foreground mt-1">Growing alumni community making impact across multiple industries</p>
                </div>
              </div>
            </div>

            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed font-semibold mb-8 italic">
              Join Pakistan's leading IT training institute and transform your career today.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link 
                to="/courses" 
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
              >
                Explore Courses <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-primary/30 text-foreground font-bold hover:bg-primary/10 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" /> Connect with Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────── WHY CHOOSE US ───────── */
export function WhyChooseUs() {
  const items = [
    { icon: Monitor, t: "Practical Learning", d: "Hands-on syllabus containing actual commercial tasks and projects." },
    { icon: GraduationCap, t: "Expert Trainers", d: "Industry specialists providing personalized feedback." },
    { icon: Rocket, t: "Career Guidance", d: "Direct CV checks, interview practice runs, and job referrals." },
    { icon: HeartHandshake, t: "Freelancing Support", d: "Practical guide to set up portfolios and win international orders." },
    { icon: Award, t: "Recognized Certifications", d: "Certificates that hold credentials in job markets." },
    { icon: Sparkles, t: "Modern Computer Labs", d: "AC equipped spaces, backup generators, and fiber lines." },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Why Choose Winware</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Built to Fuel Your <span className="text-primary">Success</span></h2>
          <p className="mt-4 text-muted-foreground">We provide a holistic educational layout designed specifically for modern career fields.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, t, d }, idx) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border/80 hover:border-primary/50 hover:shadow-elegant transition-all duration-300"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary inline-flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-base tracking-tight">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── LEARNING PROCESS ───────── */
export function Process() {
  const steps = [
    { icon: ClipboardCheck, t: "Enroll", d: "Choose a course and register with help from counselors." },
    { icon: BookOpen, t: "Learn", d: "Join regular lessons held by senior professional coaches." },
    { icon: Monitor, t: "Practice", d: "Build applications and designs in computer labs." },
    { icon: Award, t: "Get Certified", d: "Complete final project evaluations to receive credentials." },
    { icon: Rocket, t: "Start Career", d: "Open freelancing setups or secure modern tech placements." },
  ];

  return (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary-glow blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-glow font-bold uppercase tracking-widest text-xs">Learning Process</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Beginner to Expert in <span className="text-primary">5 Steps</span></h2>
          <p className="mt-4 text-white/70">A structured path that maps actions directly to career success.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map(({ icon: Icon, t, d }, idx) => (
            <motion.div 
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors"
            >
              <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-primary text-white shadow-elegant mb-5 relative">
                <Icon className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-dark text-xs font-bold inline-flex items-center justify-center shadow-md">
                  {idx + 1}
                </span>
              </div>
              <h3 className="font-bold text-lg text-white">{t}</h3>
              <p className="mt-2.5 text-xs text-white/70 leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── POPULAR CATEGORIES ───────── */
export function Facilities() {
  const categories = [
    { icon: Code2, t: "Development", count: "6 Courses", d: "Web Dev, Python, App Dev, C++ & OOP structures." },
    { icon: Palette, t: "Graphic Designing", count: "3 Courses", d: "Adobe Suite, AutoCAD 3D Max, UI/UX designing." },
    { icon: Megaphone, t: "Digital Marketing", count: "4 Courses", d: "SEO, Social Media Marketing, PPC & Youtube." },
    { icon: ShoppingCart, t: "E-Commerce", count: "3 Courses", d: "Shopify, Amazon FBA, dropshipping channels." },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Categories</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Popular Courses <span className="text-primary">Categories</span></h2>
          <p className="mt-4 text-muted-foreground">Select your learning path from our popular educational brackets.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(({ icon: Icon, t, count, d }, idx) => (
            <motion.div 
              key={t}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-card border border-border/80 rounded-2xl p-6 hover:shadow-elegant hover:border-primary/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary inline-flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{t}</h3>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-secondary text-primary text-[10px] font-bold uppercase tracking-wider">{count}</span>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersCarousel() {
  const logoModules = import.meta.glob('/src/assets/featured-logos/*.{png,jpg,jpeg,webp,jfif}', { eager: true }) as Record<
    string,
    { default: string }
  >;
  const partners = Object.keys(logoModules).map((key) => ({
    name: key.split('/').pop() || key,
    logo: logoModules[key].default,
  }));

  // Duplicate the array to create a seamless infinite loop
  const tickerItems = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className="py-16 bg-white overflow-hidden border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-red-600 mb-2">
            Meet Our Industry and Academia Partners
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 max-w-3xl mx-auto">
            "Partnering for Success: Industry and Academia to Offer Internship, Jobs and Business Idea Investments"
          </p>
        </div>
      </div>

      <div className="relative flex overflow-x-hidden w-full group">
        <motion.div
          className="flex gap-16 items-center whitespace-nowrap px-8 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20, // Adjust speed here
          }}
        >
          {tickerItems.map((partner, idx) => (
            <div key={`${partner.name}-${idx}`} className="flex-shrink-0 flex items-center justify-center h-20 w-32 transition-transform duration-300 hover:scale-110">
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import banner1 from "@/assets/banner1.webp";
import banner2 from "@/assets/banner2.webp";

export function BannersSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-bold uppercase tracking-widest text-xs mb-6">
              Future-Proof Your Career
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground mb-6">
              Master Highly <span className="text-primary">In-Demand IT Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Join Winware Institute to learn practical, industry-ready skills like Freelancing, Web Development, SEO, and AI Automation. Build your portfolio and get hired or start earning as a global freelancer.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
              >
                Explore All Courses <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I%20want%20to%20know%20more%20about%20your%20courses.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-primary/20 text-foreground font-bold hover:bg-primary/5 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 text-primary" /> Chat with Us
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-border/50 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <img 
              src={banner2} 
              alt="Winware Courses Programs List" 
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500" 
              loading="lazy" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function PlacementCell() {
  const stats = [
    { icon: Trophy, value: "98%", label: "Placement Rate" },
    { icon: Briefcase, value: "120+", label: "Hiring Partners" },
    { icon: Users, value: "950+", label: "Students Placed" },
    { icon: ShieldCheck, value: "45", label: "Live Projects" },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
        <div className="relative rounded-[2rem] overflow-hidden shadow-elegant border border-border/70 bg-muted">
          <img
            src={hero3}
            alt="Job placement support"
            className="w-full h-full min-h-[520px] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-dark/90" />
          <div className="absolute bottom-8 left-8 rounded-3xl border border-white/20 bg-white/95 p-6 shadow-xl max-w-md">
            <span className="text-xs uppercase tracking-wide text-primary font-bold">Job Placement Cell</span>
            <h3 className="mt-4 text-3xl font-extrabold text-dark">Career guidance, interview readiness, and employer matching</h3>
            <p className="mt-4 text-sm text-muted-foreground">Our placement team stays active with hiring partners to ensure strong outcomes for every graduate.</p>
          </div>
        </div>

        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Career Outcomes</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Winware's Placement Cell Drives <span className="text-primary">Real Job Offers</span></h2>
          <p className="mt-6 text-muted-foreground max-w-2xl">From resume review to live interview practice, our dedicated team connects learners with employers across IT, design, marketing and e-commerce.</p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, value, label }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-border/80 bg-card p-6 shadow-elegant"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-4xl font-extrabold text-foreground">{value}</div>
                <p className="mt-2 text-sm text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-transform"
            >
              Book a Placement Call
            </Link>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border bg-card text-foreground font-bold hover:bg-secondary transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-green-500" /> WhatsApp Placement Help
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OutcomeStories() {
  const cards = [
    {
      img: gal1,
      label: "Student Success",
      title: "Freelancers earning from day one",
      desc: "Real stories of learners who launched careers on Fiverr, Upwork, and local talent marketplaces.",
    },
    {
      img: gal2,
      label: "Practical Training",
      title: "Live projects that build portfolios",
      desc: "Every student completes real-world assignments designed to impress recruiters and clients.",
    },
    {
      img: gal3,
      label: "Campus Life",
      title: "Professional labs with modern tools",
      desc: "Our campus experience blends classroom coaching with modern equipment and industry-grade software.",
    },
  ];

  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">What You Get</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Professional <span className="text-primary">Benefits</span> with Expert Training</h2>
          <p className="mt-4 text-muted-foreground">A modern learning experience built for job-ready outcomes, freelancing success, and entrepreneurial growth.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="group overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-dark/80" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-xs uppercase tracking-[0.3em] font-semibold text-white/80">{card.label}</span>
                  <h3 className="mt-3 text-2xl font-bold leading-tight">{card.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── VIRTUAL UNIVERSITY SHOWCASE ───────── */
export function VirtualUniversityShowcase() {
  return (
    <section className="py-24 bg-primary/5 border-y border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <span className="text-primary font-bold uppercase tracking-widest text-xs">HEC Affiliation Campus</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            Virtual University <span className="text-primary">Muridke Campus</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-base leading-relaxed">
            Winware is proud to host the official Virtual University PVC (Pmdk01) Muridke Campus. Earn a recognized Federal Government Degree while maintaining complete work schedule flexibility.
          </p>

          <ul className="mt-6 space-y-3 text-sm font-semibold text-foreground/90">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span>Highly Affordable: PKR 3,200 Monthly Fee</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span>Government Merit & Need-based Scholarships</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span>Programs: BS Computer Science, Mass Comm, B.Ed, ADP & MBA</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link 
              to="/virtual-university" 
              className="px-6 py-3.5 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-105 transition-all duration-300"
            >
              Explore Degrees
            </Link>
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-6 py-3.5 rounded-full bg-card border border-border text-foreground font-bold hover:bg-secondary transition-colors inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-green-500" /> WhatsApp Counseling
            </a>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border aspect-[4/3] bg-muted">
          <img 
            src={hero2} 
            alt="Virtual University Labs" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}

/* ───────── TESTIMONIALS ───────── */
const testimonials = [
  { name: "Ayesha K.", role: "Web Development Graduate", text: "I went from zero coding experience to landing my first freelance client within 3 months. The trainers are incredible." },
  { name: "Hamza R.", role: "Digital Marketing Student", text: "Winware doesn't just teach theory — they push you to apply skills on real campaigns. Best decision I made." },
  { name: "Sara M.", role: "Graphic Design Alumna", text: "The lab environment and one-to-one feedback shaped my portfolio. I now work full time as a brand designer." },
  { name: "Bilal A.", role: "Amazon FBA Trainee", text: "Practical, no-fluff training. I launched my first private-label product before completing the course." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  
  useEffect(() => { 
    const t = setInterval(next, 7000); 
    return () => clearInterval(t); 
  }, []);

  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-primary font-bold uppercase tracking-widest text-xs">Testimonials</span>
<h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">What Our <span className="text-primary">Students Say</span></h2>
        
        <div className="mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border/80 rounded-3xl p-8 lg:p-12 shadow-elegant"
            >
              <Quote className="w-10 h-10 mx-auto text-primary/20" />
              <p className="mt-6 text-lg lg:text-xl text-foreground/90 leading-relaxed italic">"{testimonials[i].text}"</p>
              <div className="mt-8">
                <div className="font-bold text-foreground text-lg">{testimonials[i].name}</div>
                <div className="text-sm text-muted-foreground font-semibold mt-0.5">{testimonials[i].role}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button 
              onClick={prev} 
              aria-label="Previous" 
              className="w-11 h-11 rounded-full bg-card border border-border hover:bg-primary hover:text-white inline-flex items-center justify-center transition-all shadow-sm hover:scale-105"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setI(idx)} 
                  aria-label={`Go to ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${idx === i ? "w-8 bg-primary" : "w-2 bg-border"}`} 
                />
              ))}
            </div>
            <button 
              onClick={next} 
              aria-label="Next" 
              className="w-11 h-11 rounded-full bg-card border border-border hover:bg-primary hover:text-white inline-flex items-center justify-center transition-all shadow-sm hover:scale-105"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── EVENTS ───────── */
const eventsList = [
  { date: "Jun 12", title: "Freelancing Mastery Workshop", tag: "Workshop", desc: "Learn how to win your first clients on Upwork & Fiverr.", img: gal4 },
  { date: "Jul 03", title: "AI for Web Developers Seminar", tag: "Seminar", desc: "How modern developers ship faster using AI tooling.", img: hero1 },
  { date: "Aug 20", title: "Career Day & Hiring Expo", tag: "Event", desc: "Meet local companies actively hiring junior IT talent.", img: hero2 },
];

export function Events() {
  return (
    <section id="events" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Events & Workshops</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Stay Sharp at Our <span className="text-primary">Events</span></h2>
          </div>
          <Link 
            to="/contact" 
            className="text-primary font-bold inline-flex items-center gap-1.5 hover:gap-2.5 transition-all text-sm"
          >
            <span>Inquire About Seminars</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {eventsList.map((e, idx) => (
            <motion.article 
              key={e.title}
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: idx * 0.1 }}
              className="group bg-card border border-border/85 rounded-2xl overflow-hidden hover:shadow-elegant transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img 
                  src={e.img} 
                  alt={e.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-dark shadow-sm">{e.tag}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                  <Calendar className="w-3.5 h-3.5" /> {e.date}
                </div>
                <h3 className="mt-3 text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">{e.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── GALLERY SECTION ───────── */
export function Gallery() {
  const galleryItems = [
    { img: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=900&q=80", title: "State-of-the-Art Labs" },
    { img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80", title: "Hands-On Training" },
    { img: "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?auto=format&fit=crop&w=900&q=80", title: "Professional Mentorship" },
  ];

  return (
    <section id="gallery" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Campus Highlights</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Experience Our <span className="text-primary">Campus</span></h2>
          <p className="mt-4 text-muted-foreground">See the vibrant learning environment at Winware Institute.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden shadow-elegant border border-border/80 aspect-video"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark/70" />
              <div className="absolute inset-0 flex items-end p-6">
                <h3 className="text-white font-bold text-xl">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ Accordion ───────── */
const faqs = [
  { q: "Do I need prior coding experience to enroll?", a: "Not at all. Our courses start from absolute beginner levels and progress systematically to advanced industry-aligned concepts." },
  { q: "Are the certificates recognized in the market?", a: "Yes. All Winware certifications are accredited and widely recognized by employers, as well as freelancing platforms." },
  { q: "Do you offer job placement services?", a: "We actively assist students with CV writing, mock interviews, and connect top performing students with local hiring partners." },
  { q: "Can I learn freelancing alongside my technical course?", a: "Absolutely. Freelancing profile guidance and bidding support are integrated into every single program at no extra cost." },
  { q: "What are the typical class timings?", a: "We offer flexible morning, afternoon, and evening slots to comfortably fit students and working professionals." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Got Questions?</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Frequently Asked <span className="text-primary">Questions</span></h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, idx) => {
            const active = open === idx;
            return (
              <div key={f.q} className="bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpen(active ? null : idx)} 
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-foreground"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${active ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }} 
                      transition={{ duration: 0.25 }} 
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border/40 pt-3">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── ADMISSION CTA ───────── */
export function AdmissionCTA() {
  return (
    <section id="admissions" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-10 lg:p-16 text-center text-white shadow-elegant bg-primary"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-primary-glow blur-3xl" />
          </div>
          
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-6">
              Admissions Open 2026
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
              Your Tech Career Journey Starts Here.
            </h2>
            <p className="mt-5 text-white/85 max-w-xl mx-auto text-base sm:text-lg">
              Limited seats are available for the new batch. Reserve your spot today to start learning practical IT skills.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link 
                to="/contact" 
                className="px-8 py-4 rounded-full bg-white text-primary font-bold shadow-elegant hover:scale-105 transition-transform"
              >
                Apply Now
              </Link>
              <a 
                href={ADMISSION_DOCS.form} 
                className="px-8 py-4 rounded-full border border-white/40 backdrop-blur-md text-white font-bold hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Form
              </a>
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-8 py-4 rounded-full bg-[#25D366] text-white font-bold hover:opacity-95 transition-all inline-flex items-center gap-2 shadow-md hover:scale-105"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────── CONTACT PREVIEW ───────── */
export function ContactPreview() {
  const items = [
    { icon: Phone, t: "Call Us Today", v: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone.replace(/\s/g, "")}` },
    { icon: Mail, t: "Email Inquiry", v: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { icon: MapPin, t: "Visit Campus", v: CONTACT_INFO.campus.name, href: CONTACT_INFO.campus.directionsUrl },
  ];

  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Get in Touch</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">We'd Love to <span className="text-primary">Hear From You</span></h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, t, v, href }, idx) => (
            <motion.a 
              key={t}
              href={href}
              target={href.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border/80 rounded-2xl p-8 text-center hover:shadow-elegant hover:border-primary/30 transition-all duration-300 block"
            >
              <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 inline-flex items-center justify-center text-primary mb-5 shadow-sm">
                <Icon className="w-6 h-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{t}</div>
              <div className="mt-2 font-bold text-lg text-foreground tracking-tight">{v}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

