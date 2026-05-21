import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  Clock, Calendar, Star, CheckCircle, MessageCircle, ArrowLeft, 
  Users, Monitor, Award, BookOpen, MapPin, Phone, Mail, ChevronDown, 
  Briefcase, Zap, Compass, Building, ShieldCheck, HelpCircle
} from "lucide-react";
import { COURSES, CONTACT_INFO, ADMISSION_DOCS } from "@/config/data";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SEO } from "@/components/seo/SEO";

// Helper to convert course name to SEO-friendly slug
const slugify = (text: string) => 
  text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');



// Comprehensive database to supply custom detailed features, syllabus, and specific content for all 21 courses
const getCourseDetailedSpecs = (name: string) => {
  const lower = name.toLowerCase();

  if (lower.includes("digital marketing")) {
    return {
      overview: "Become a professional digital marketer in Muridke. This course covers the entire spectrum of online branding, lead generation, paid advertising, and conversion optimization using top-tier marketing platforms.",
      skills: ["Facebook & Instagram Ads Manager", "Google Analytics & Tag Manager", "Search Engine Optimization (SEO)", "Content Writing & Copywriting", "Email Marketing Automation"],
      timings: "Monday to Thursday (03:00 PM - 05:00 PM) or Weekends (Sat/Sun)",
      requirements: "Basic computer literacy & interest in business strategy",
      fee: "Affordable fee structures with custom monthly installment plans.",
      careerPath: "Digital Marketing Specialist, Social Media Manager, Brand Strategist, PPC Analyst.",
      syllabus: [
        "Introduction to Digital Marketing Ecosystem",
        "Social Media Marketing (SMM) & Brand Development",
        "Paid Ads Campaigns (Meta Blueprint Standard)",
        "Search Engine Optimization & Google Search Ads",
        "Analytics, Conversions & Freelancing Strategy"
      ],
      faqs: [
        { q: "Do I need coding skills for digital marketing?", a: "Not at all. Digital marketing is entirely business, analytics, and strategy-driven, meaning no coding is required." },
        { q: "Is this course certified?", a: "Yes, you will receive a Government-recognized certificate upon passing the final assessment." }
      ]
    };
  }

  if (lower.includes("freelancing")) {
    return {
      overview: "Unlock financial freedom by mastering major online marketplace channels. This course turns your technical skills into high-paying freelance careers with safe payment methods.",
      skills: ["Fiverr Gig Optimization & Ranking", "Upwork Profile Building & Bidding", "Freelancer.com & PeoplePerHour Strategies", "Effective Client Communication", "Direct Client Outreach via LinkedIn"],
      timings: "Tuesday & Friday (04:00 PM - 06:00 PM) or Saturdays",
      requirements: "English communication basics and a specific digital skill",
      fee: "Standard pricing with discounts for students enrolling in multiple programs.",
      careerPath: "Self-Employed Freelancer, Agency Owner, Remote Contractor, Business Developer.",
      syllabus: [
        "Introduction to the Global Gig Economy",
        "Crafting Winner Profiles on Fiverr & Upwork",
        "Proposal Writing & Bidding Masterclass",
        "Handling Custom Orders & Client Retention",
        "Safe Invoicing, Wire Transfers & Professional Scaling"
      ],
      faqs: [
        { q: "Can I earn money during the course?", a: "Yes! Many of our students secure their first orders before the course is finished." },
        { q: "What if I don't have a technical skill yet?", a: "We highly recommend pairing this with a technical program like Web Development, Graphic Design, or Video Editing." }
      ]
    };
  }

  if (lower.includes("shopify")) {
    return {
      overview: "Learn how to build, launch, and automate highly profitable e-commerce stores in Pakistan, the Middle East (UAE, KSA), and international markets.",
      skills: ["Shopify Store Setup & Customization", "Product Research & Sourcing Strategies", "Local Cash on Delivery (COD) Logistics", "TikTok & Facebook Video Ad Scaling", "Inventory & Order Automation Tools"],
      timings: "Wed to Fri (05:00 PM - 07:00 PM) or Weekend special",
      requirements: "Internet access, desktop computer, and basic investment capital for ads",
      fee: "Highly competitive fee with flexible payment schedules.",
      careerPath: "Shopify Store Owner, E-Commerce Manager, Drop-shipping Expert, Ad Manager.",
      syllabus: [
        "E-Commerce & Drop-shipping Model Overview",
        "Shopify Store Design & Conversion Optimization",
        "Winning Product Sourcing & Supplier Negotiation",
        "TikTok/Meta Ads Setup & Local COD Strategies",
        "Scaling Operations & Order Automation Systems"
      ],
      faqs: [
        { q: "Is dropshipping still profitable in Pakistan?", a: "Absolutely! The e-commerce sector is experiencing explosive growth, especially in local COD and Gulf markets." },
        { q: "Do I need a huge budget to start?", a: "No, we teach you how to validate products with minimal budgets before scaling." }
      ]
    };
  }

  if (lower.includes("youtube")) {
    return {
      overview: "Learn how to build, optimize, and scale automated, faceless YouTube channels that generate passive dollar revenue from anywhere in the world.",
      skills: ["Faceless Channel Strategy & Niche Selection", "AI Script Writing & Voiceovers", "Professional Thumbnails & Editing Workflow", "YouTube SEO, Metadata & Playlists", "Multi-source Channel Monetization"],
      timings: "Mon & Thu (04:00 PM - 06:00 PM)",
      requirements: "Basic computer familiarity and a passion for video content",
      fee: "Student-friendly pricing with dynamic installment paths.",
      careerPath: "YouTube Channel Owner, Video Editor, YouTube SEO Strategist, Content Creator.",
      syllabus: [
        "Understanding YouTube Channel Automation Basics",
        "High-RPM Niche Selection & Competitive Analysis",
        "Content Production Pipeline using AI Tools",
        "YouTube SEO: Tags, Descriptions & High-CTR Thumbnails",
        "Monetization Policies, Affiliate Marketing & Sponsorships"
      ],
      faqs: [
        { q: "Do I have to show my face in YouTube Automation?", a: "No! This course specifically focuses on faceless channels where team members handle voiceovers, scripts, and editing." },
        { q: "How long does it take to get monetized?", a: "With consistent, high-quality SEO-optimized video production, channels usually qualify in 3 to 6 months." }
      ]
    };
  }

  if (lower.includes("english") || lower.includes("ielts")) {
    return {
      overview: "Boost your spoken English confidence and secure top scores in global exams like IELTS or PTE. Perfect for students and professionals aiming to study or work abroad.",
      skills: ["Accent Neutralization & Fluent Speaking", "Listening Comprehension & Note Taking", "Academic & General Writing Modules", "Speed Reading & Scan Techniques", "Mock Tests & Live Feedback Sessions"],
      timings: "Daily Classes (Mon to Fri - 02:00 PM - 04:00 PM)",
      requirements: "Intermediate English reading & understanding skills",
      fee: "Extremely affordable exam prep packaging with regular mock tests included.",
      careerPath: "International Student Candidate, ESL Trainer, Call Center Professional, Content Editor.",
      syllabus: [
        "Grammar Refresher & Daily Vocabulary Building",
        "Spoken English Fluency & Public Speaking Practice",
        "IELTS/PTE Core Overview: Listening, Reading, Writing, Speaking",
        "Advanced Strategy & Time Management for Exams",
        "Simulated Mock Exams under Real Testing Conditions"
      ],
      faqs: [
        { q: "How many mock tests are included?", a: "We run weekly mock exams under strict test environments so you are fully prepared." },
        { q: "Can I prepare for both IELTS Academic and General?", a: "Yes, our expert trainers specialize in both formats." }
      ]
    };
  }

  if (lower.includes("web development")) {
    return {
      overview: "Become a professional Full Stack Developer. Build responsive front-ends and secure back-ends using the powerful MERN stack (MongoDB, Express, React, Node.js).",
      skills: ["HTML5, CSS3, Tailwind CSS", "Modern JavaScript (ES6+) & React.js", "Server development with Node.js & Express", "Database Management (MongoDB & SQL)", "REST APIs, Git & Cloud Deployment (Vercel/Heroku)"],
      timings: "Tue, Thu, Sat (06:00 PM - 08:00 PM)",
      requirements: "Familiarity with computers and basic algebraic concepts",
      fee: "Flexible structure with early-bird discounts and monthly pricing.",
      careerPath: "Full Stack Engineer, Front-end Developer, Back-end Developer, Remote Engineer.",
      syllabus: [
        "Web Design Fundamentals: HTML5, CSS3 & Tailwind CSS",
        "Programming Principles: Core and Advanced JavaScript",
        "Front-End Engineering: Designing Interactive Apps with React.js",
        "Back-End Architecture: Databases, Node.js, Express & Server APIs",
        "Full-Stack Integration, Git Collaboration & Cloud Hosting"
      ],
      faqs: [
        { q: "Is a degree in computer science required?", a: "No! Top tech companies globally prioritize practical coding portfolios over university degrees." },
        { q: "Will I build real projects?", a: "Yes, you will complete at least 4 major projects, including a full e-commerce website." }
      ]
    };
  }

  if (lower.includes("graphic")) {
    return {
      overview: "Master the visual communication industry. Learn complete vector drawing, photo manipulation, logo design, marketing materials, and professional UI/UX assets.",
      skills: ["Adobe Photoshop Photo Manipulation", "Adobe Illustrator Vector Design", "Branding, Logo Design & Visual Identity", "Social Media Poster & Ad Creatives", "UX/UI Design Principles & Figma Layouts"],
      timings: "Mon, Wed, Fri (03:00 PM - 05:00 PM)",
      requirements: "A standard computer with minimum 8GB RAM",
      fee: "Installment payments available for all graphic design students.",
      careerPath: "Creative Director, Graphic Designer, Brand Artist, UX/UI Layout Specialist.",
      syllabus: [
        "Art Foundations: Grid Systems, Color Theory & Typography",
        "Raster Mastery: Advanced Photo Manipulation in Photoshop",
        "Vector Engineering: Logos & Illustrations in Illustrator",
        "Branding Projects: Creative Ad Banners & Commercial Packaging",
        "Modern Interface Layouts: Prototyping in Figma"
      ],
      faqs: [
        { q: "Is drawing ability necessary?", a: "No, drawing is not required. Graphic design is about layout, visual thinking, and tool proficiency." },
        { q: "Are Adobe software licenses provided?", a: "Yes, we guide you on getting and setting up all required design software in our modern labs." }
      ]
    };
  }

  if (lower.includes("ai automation")) {
    return {
      overview: "Empower yourself with artificial intelligence tools. Learn how to configure custom automation pipelines, utilize LLMs for productivity, and automate manual tasks.",
      skills: ["Prompt Engineering & ChatGPT API", "Make.com & Zapier Automation Pipelines", "AI-powered Content & Media Creation", "AI Agents & Vector Database Setup", "Automating Business Operations & Workflows"],
      timings: "Saturdays & Sundays (Weekend Intensive)",
      requirements: "Curiosity about AI tools and standard desktop usage",
      fee: "Excellent packages tailored to professionals seeking process automation.",
      careerPath: "AI Operations Specialist, Automation Developer, Workflow Consultant.",
      syllabus: [
        "Introduction to Large Language Models & Prompt Engineering",
        "Connecting APIs & Integrating Make.com/Zapier Platforms",
        "Building Automated Email & Content Publishing Pipelines",
        "Deploying Custom GPT Assistants & Customer Chatbots",
        "Implementing Enterprise Automation & Streamlining Admin Tasks"
      ],
      faqs: [
        { q: "Do I need coding for AI automation?", a: "This course is primarily no-code and low-code, focusing on visual automation builders like Make.com." },
        { q: "How will this help my career?", a: "AI integration specialists are in extremely high demand as companies seek to cut operational overhead." }
      ]
    };
  }

  if (lower.includes("autocad")) {
    return {
      overview: "Step into the architectural, interior, and mechanical design sectors. Learn to read blueprint drafts, create complex 3D structures, and control computer-aided machinery.",
      skills: ["2D Architectural Drafting & Plans", "3D Interior & Exterior Modeling", "V-Ray Photo-realistic Rendering", "CNC Machine G-Code Programming basics", "Structural Planning & Space Utilization"],
      timings: "Tue & Thu (02:00 PM - 04:00 PM)",
      requirements: "Basic drawing visualization skills and a standard desktop PC",
      fee: "Flexible monthly installments tailored to engineering and design students.",
      careerPath: "Architectural Drafter, CAD Modeler, Interior Planner, CNC Programmer.",
      syllabus: [
        "Introduction to Architectural Blueprints & Drafting Laws",
        "CAD 2D: Precise Layouts, Coordinates & Layering",
        "3D Modeling: Complex Texturing, Materials & Lighting in 3ds Max",
        "Rendering Masterclass: Setting Up Camera Paths & V-Ray",
        "CNC Programming: Preparing G-Code Files for Production"
      ],
      faqs: [
        { q: "Is this suitable for Civil/Mechanical engineers?", a: "Absolutely. AutoCAD is the essential entry-level tool for structural and industrial engineers." },
        { q: "Do we get hands-on CNC experience?", a: "Yes, we cover the theory, G-code preparation, and structural interface basics." }
      ]
    };
  }

  if (lower.includes("office") || lower.includes("cca")) {
    return {
      overview: "The absolute basic package required for every corporate, data entry, and administrative job globally. Master computer systems, word documents, heavy financial excel formulas, and slides.",
      skills: ["Advanced Microsoft Excel (VLOOKUP, Pivot Tables)", "Professional Document Formatting in MS Word", "Polished Presentations in MS PowerPoint", "Windows OS & File Management Systems", "Data Entry, Typing Speed & Email Etiquette"],
      timings: "Daily (Mon to Thu - Morning & Evening Batches)",
      requirements: "Open to absolute beginners of all ages",
      fee: "Our most affordable, high-value entry program.",
      careerPath: "Data Entry Operator, Office Administrator, Executive Assistant, Data Analyst.",
      syllabus: [
        "Computer Hardware Basics & OS Environments",
        "MS Word: Corporate Letterheads, Layouts & Formats",
        "MS Excel: Formulas, Charts, Financial sheets & Data Management",
        "MS PowerPoint: Presenting Complex Ideas Professionally",
        "Typing Speed Optimization, Internet Search & Professional Emails"
      ],
      faqs: [
        { q: "Will I learn advanced Excel formulas?", a: "Yes, we cover major corporate formulas like VLOOKUP, HLOOKUP, IF conditions, and Pivot tables." },
        { q: "What is the typing speed focus?", a: "We help students reach a professional typing speed of at least 40+ Words Per Minute." }
      ]
    };
  }

  // General fallback specifications for remaining course programs (Cloud, Cyber Security, etc.)
  return {
    overview: `Equip yourself with elite, highly marketable skills in ${name}. Winware Institute provides hands-on practical environments to master professional technical competencies.`,
    skills: ["Industry-standard frameworks & methodologies", "Advanced problem-solving capabilities", "Deploying custom portfolios & projects", "Applying international standards", "Professional freelancing setup"],
    timings: "Flexible Schedules: Morning, Afternoon, and Evening classes available.",
    requirements: "Basic computer operations, steady internet connection, and dedication.",
    fee: "Flexible fee paths and scholarship support options are available.",
    careerPath: `${name} Consultant, Senior Developer, Security Analyst, Industry Architect.`,
    syllabus: [
      `Introduction to the Fundamentals of ${name}`,
      "Understanding Core Toolsets, Frameworks & Libraries",
      "Hands-on Labs, Simulations & Real-world Workflows",
      "Building a Comprehensive Project Portfolio",
      "Final Project Presentation & Career/Freelancing Coaching"
    ],
    faqs: [
      { q: `What career options do I have after studying ${name}?`, a: `Graduates can start offering freelance services immediately, apply to remote roles, or secure job placement in local technology organizations.` },
      { q: "Will I get help with job placement?", a: "Yes! We run regular mock interviews, portfolio audits, and share job openings with our student network." }
    ]
  };
};

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  
  // Custom slug and ID matching logic to support SEO-friendly URL paths
  const course = COURSES.find(c => 
    c.id.toString() === id || 
    slugify(c.name) === id
  );

  // Accordion state helper for FAQ items
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  const bgImage = course.thumbnail;
  const specs = getCourseDetailedSpecs(course.name);

  // SEO keyword tailoring for Muridke
  const pageTitle = `${course.name} Course in Muridke | Best IT Training | Winware`;
  const seoKeywords = `${course.name} course in Muridke, Best IT Institute in Muridke, ${course.name} Training, Computer Classes Muridke, learn ${course.name}`;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-red-600 selection:text-white">
      <SEO 
        title={pageTitle}
        description={course.description}
        keywords={seoKeywords}
        url={`https://winwareinstitute.com/course/${slugify(course.name)}`}
        image={bgImage}
      />
      <Navbar />

      {/* 1. MODERN HERO SECTION (Winware Branded Red & Slate Scheme) */}
      <section className="relative pt-36 pb-24 lg:pt-48 lg:pb-36 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={bgImage} 
            alt={course.name} 
            className="w-full h-full object-cover object-center opacity-25"
          />
          {/* Glassmorphic red background glow elements */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-red-600/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-red-850/5 blur-[150px] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md"
            >
              <Award className="w-4 h-4 text-red-500 animate-pulse" /> {course.level} · Professional Program
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tight"
            >
              {course.name} <br />
              <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent drop-shadow-sm">
                Course in Muridke
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed font-medium"
            >
              {course.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I'm%20interested%20in%20enrolling%20in%20the%20${encodeURIComponent(course.name)}%20course.%20Please%20guide%20me.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 shadow-[0_8px_30px_rgba(220,38,38,0.35)] hover:scale-105 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                Enroll Now <MessageCircle className="w-5 h-5 fill-current" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I'm%20seeking%20academic%20counseling%20details%20for%20the%20${encodeURIComponent(course.name)}%20program%20at%20your%20Muridke%20campus.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-red-500/50 hover:bg-slate-800 text-white font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                WhatsApp Inquiry
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. COURSE OVERVIEW & 6. CAREER OPPORTUNITIES SECTIONS */}
      <section className="py-20 relative bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
            
            <div className="space-y-12">
              {/* Course Overview */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-slate-800/40 border border-slate-700/60 p-8 rounded-3xl backdrop-blur-md shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20">
                    <BookOpen className="w-6 h-6" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Course Overview</h2>
                </div>
                <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-6">
                  {specs.overview}
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Our custom syllabus targets active industry demands, enabling you to step directly into job ecosystems or build a highly-scalable global freelancing career from home.
                </p>
              </motion.div>

              {/* Career Opportunities */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-slate-800/40 border border-slate-700/60 p-8 rounded-3xl backdrop-blur-md shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2.5 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20">
                    <Briefcase className="w-6 h-6" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Career Opportunities</h2>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  Upon completion, you will be highly qualified for multiple premium professional roles:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {specs.careerPath.split(',').map((path, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="font-semibold text-slate-200">{path.trim()}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-red-500 mb-4">Start Earning On</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Fiverr", "Upwork", "Guru", "PeoplePerHour", "LinkedIn Jobs"].map((p, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 5. COURSE DURATION, TIMINGS & FEE SECTION */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:sticky top-32"
            >
              <div className="bg-gradient-to-b from-slate-850 to-slate-900 p-8 rounded-3xl border border-slate-700/80 shadow-2xl flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <h3 className="text-xl font-extrabold text-white mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-red-500" /> Program Specifications
                </h3>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-slate-800 rounded-xl text-red-500 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Duration</p>
                      <p className="font-bold text-white text-lg">{course.duration}</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-slate-800" />

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-slate-800 rounded-xl text-red-500 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Timings & Schedule</p>
                      <p className="font-semibold text-slate-200 text-sm">{specs.timings}</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-slate-800" />

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-slate-800 rounded-xl text-red-500 shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Admissions Eligibility</p>
                      <p className="font-semibold text-slate-200 text-sm">{specs.requirements}</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-slate-800" />

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-slate-800 rounded-xl text-red-500 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Fee Status</p>
                      <p className="font-bold text-red-500 text-sm">{specs.fee}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I'm%20interested%20in%20starting%20the%20${encodeURIComponent(course.name)}%20class%20at%20your%20campus.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-4 rounded-2xl font-extrabold text-base shadow-xl shadow-red-500/10 hover:bg-red-700 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-current" /> Instant Enrollment
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. WHAT YOU WILL LEARN */}
      <section className="py-20 bg-slate-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              What You Will <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Learn</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Our syllabus covers the most advanced industry standard tools and platforms to make you market-ready.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/30 transition-all duration-300 group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 shrink-0 flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-lg mb-2 group-hover:text-red-500 transition-colors">
                    {skill}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Full practical deep-dive and direct guidance to master this tool/concept comprehensively.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COURSE FEATURES */}
      <section className="py-20 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Elite Course <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Winware provides an unmatched educational ecosystem to power your career aspirations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Practical Workstations", desc: "No boring theory. We prioritize hands-on live configurations under teacher guidance." },
              { title: "Live Real Projects", desc: "Complete robust projects that can be easily presented in client portfolios." },
              { title: "Govt Recognized Certification", desc: "Receive highly recognized and verified certifications." },
              { title: "Active Career Mentorship", desc: "Support in preparing CVs, conducting mock interviews, and finding job openings." },
              { title: "Complete Freelance Guide", desc: "Complete walk-throughs to build professional channels on Upwork, Fiverr, and secure orders." }
            ].map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 hover:border-red-500/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-white text-lg mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE Winware & 8. STUDENT TESTIMONIALS */}
      <section className="py-20 bg-slate-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-8">
                Why Choose <br />
                <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                  Winware Institute Muridke?
                </span>
              </h2>

              <div className="space-y-6">
                {[
                  { title: "27 Years of Excellence", desc: "We are the pioneer IT educational institute in the district, backed by trusted reputation." },
                  { title: "Industry Expert Trainers", desc: "Learn directly from practitioners who actively work and earn in their fields." },
                  { title: "State-of-the-Art Computer Labs", desc: "Access high-performance workstations and active software packages." },
                  { title: "Comprehensive Student Support", desc: "Lifetime community support and technical assistance even after graduation." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center shrink-0 mt-1 font-bold text-xs">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
              <h3 className="text-xl font-extrabold text-red-500 mb-2">Student Success Stories</h3>
              {[
                { name: "Ali Raza", role: "UI/UX Designer", text: "Studying Graphic Designing at Winware changed my career path. The practical labs and Fiverr guidance helped me land a remote contract job within two months!" },
                { name: "Sana Malik", role: "MERN Stack Developer", text: "The MERN Web Development training here is excellent. The trainers explain advanced APIs with complete patience and deep details." }
              ].map((t, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative">
                  <span className="absolute top-4 right-4 text-slate-800 text-5xl font-serif select-none">“</span>
                  <div className="flex items-center gap-1.5 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic mb-4 leading-relaxed text-sm">
                    "{t.text}"
                  </p>
                  <div>
                    <h5 className="font-bold text-white text-sm">{t.name}</h5>
                    <p className="text-xs text-slate-500">{t.role} · Alumnus</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION (Accordion layout) */}
      <section className="py-20 bg-slate-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Frequently Asked <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {specs.faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-slate-800/40 border border-slate-700/60 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-white text-lg hover:text-red-500 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-red-500 shrink-0" /> {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeFaq === idx ? "rotate-180 text-red-500" : ""}`} />
                </button>
                
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-2 text-slate-350 leading-relaxed text-sm sm:text-base border-t border-slate-800">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA BANNER */}
      <section className="py-16 relative bg-gradient-to-r from-red-900 to-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Admissions Are Officially Open!
          </h2>
          <p className="mt-4 text-slate-200 text-lg max-w-2xl mx-auto">
            Kickstart your premium professional tech path today. Secure your batch seat and transform your skills.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20I'm%20submitting%20an%20admission%20request%20for%20the%20${encodeURIComponent(course.name)}%20program.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-slate-950 font-extrabold rounded-xl hover:bg-slate-100 hover:scale-105 transition-all shadow-xl"
            >
              Apply Now
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}?text=Hi,%20please%20connect%20me%20with%20an%20expert%20for%20the%20${encodeURIComponent(course.name)}%20course.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-950 text-white border border-slate-850 font-semibold rounded-xl hover:bg-slate-900 hover:scale-105 transition-all shadow-xl flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-current" /> Chat with Advisor
            </a>
          </div>
        </div>
      </section>

      {/* 11. CONTACT PREVIEW */}
      <section className="py-20 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <span className="text-red-500 font-bold uppercase tracking-widest text-xs">VISIT US TODAY</span>
                <h2 className="text-3xl font-extrabold text-white mt-2">Get in Touch With Winware</h2>
                <p className="mt-3 text-slate-400">
                  Ready to enroll or want to look around our premium IT lab campuses? Find us easily:
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 rounded-xl text-red-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Campus Address</h5>
                    <p className="text-slate-400 text-sm">{CONTACT_INFO.campus.name}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 rounded-xl text-red-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Call/WhatsApp</h5>
                    <p className="text-slate-400 text-sm">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 rounded-xl text-red-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Official Email</h5>
                    <p className="text-slate-400 text-sm">{CONTACT_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Preview */}
            <div className="w-full aspect-video rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
              <iframe
                title="Winware Institute Campus Map"
                src={CONTACT_INFO.campus.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
