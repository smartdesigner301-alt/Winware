import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Calendar, GraduationCap, Download, MessageCircle, Star } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { COURSES, CONTACT_INFO, ADMISSION_DOCS } from "@/config/data";
import { SEO } from "@/components/seo/SEO";
import { toast } from "sonner";



const slugify = (text: string) => 
  text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export default function CoursesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": COURSES.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Course",
        "name": c.name,
        "description": c.description,
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Winware Institute Muridke"
        }
      }
    }))
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Best IT & Computer Courses in Muridke | Freelancing, Web Development, Graphic Designing"
        description="Study the best IT and computer courses in Muridke at Winware Institute. Learn freelancing, digital marketing, web development, graphic designing, and become job-ready."
        keywords="Best IT Institute in Muridke, Freelancing Course in Muridke, Graphic Designing Course in Muridke, Web Development Course in Muridke, Digital Marketing Course in Muridke, Computer Courses in Muridke, Skills Development Institute Muridke"
        url="https://Winwareinstitute.com/courses"
        image="https://Winwareinstitute.com/assets/about.webp"
        schema={schema}
      />
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-28 lg:py-36 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop" 
            alt="Winware Institute IT Lab" 
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary-glow border border-primary/30">
              <GraduationCap className="w-3.5 h-3.5" /> Comprehensive IT Training
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Our Professional <span className="gradient-text">Courses</span>
            </h1>
            <p className="mt-5 text-lg text-white/85 max-w-2xl mx-auto">
              Explore our 19 industry-aligned programs designed to teach you hands-on practical skills and fast-track your career.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={ADMISSION_DOCS.form}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-90 transition"
              >
                <Download className="w-4 h-4" /> Download Admission Form
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-dark font-semibold hover:bg-white/90 transition"
              >
                <MessageCircle className="w-4 h-4 text-primary" /> WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course, i) => {
              const Icon = course.icon;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % 3) * 0.05, duration: 0.4 }}
                  className="group bg-card border border-border hover:border-primary/30 rounded-2xl flex flex-col justify-between hover:shadow-elegant hover:-translate-y-1.5 transition-all duration-300 overflow-hidden relative"
                >
                  <div>
                    {/* Thumbnail Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={course.thumbnail}
                        alt={`${course.name} course thumbnail in Muridke`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Level Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-dark/85 text-white backdrop-blur-xs border border-white/10">
                          {course.level}
                        </span>
                      </div>
                      {/* Icon overlay */}
                      <div className="absolute bottom-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-card border border-border text-primary shadow-elegant group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      {/* Ratings & Students */}
                      <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <span className="flex items-center text-amber-500 font-semibold gap-0.5">
                            ★ <span className="text-foreground font-bold">{course.rating.toFixed(1)}</span>
                          </span>
                          <span className="text-muted-foreground">({course.reviews})</span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span>{course.students.toLocaleString()}+ students</span>
                      </div>

                      {/* Course Name */}
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {course.name}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-2">
                        {course.description}
                      </p>

                      {/* Metadata */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-4">
                        <span className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-md">
                          <Clock className="w-3.5 h-3.5 text-primary" /> {course.duration}
                        </span>
                        <span className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3.5 h-3.5 text-primary" /> Classes Weekly
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions (View Details & Inquire Now) */}
                  <div className="p-6 pt-0">
                    <div className="grid grid-cols-2 gap-2 mt-auto">
                      <Link
                        to={`/course/${slugify(course.name)}`}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-border text-xs font-bold hover:bg-secondary text-foreground transition-all duration-300"
                      >
                        View Details
                      </Link>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I'm%20interested%20in%20learning%20more%20about%20the%20${encodeURIComponent(course.name)}%20course.%20Please%20provide%20details.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/95 transition-all duration-300 shadow-sm"
                      >
                        Inquire Now <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Callout Section */}
      <section className="py-16 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">Need Academic Guidance?</h2>
          <p className="mt-3 text-muted-foreground">
            Whether you want to learn coding, designing, marketing, or apply for Virtual University degree counseling, our team is always ready to support you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-95 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" /> Chat With Admission Expert
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


