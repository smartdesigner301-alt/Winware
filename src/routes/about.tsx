import { motion } from "framer-motion";
import { Trophy, Target, Lightbulb, Users, Award, TrendingUp, CheckCircle2, ArrowRight, Sparkles, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SEO } from "@/components/seo/SEO";
import { CONTACT_INFO } from "@/config/data";
import aboutImg from "@/assets/about.webp";
import hero3 from "@/assets/hero-3.webp";
import ceo2 from "@/assets/ceo-2.webp";

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Winware Institute of Computer Science",
    "description": "Pakistan's leading IT training institute dedicated to excellence in education with 27+ years of experience.",
    "url": "https://Winwareinstitute.com/about",
    "logo": "https://Winwareinstitute.com/assets/logo.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Behind Mujahid Hotel, G.T Road",
      "addressLocality": "Muridke",
      "addressRegion": "Punjab",
      "addressCountry": "PK"
    },
    "telephone": CONTACT_INFO.phone,
    "email": CONTACT_INFO.email,
    "foundingDate": "1997"
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO 
        title="About Winware Institute Muridke - Best IT Training & Computer Course Institute"
        description="About Winware Institute Muridke, the best IT and computer training institute in Muridke offering freelancing, web development, graphic designing, and VU admissions."
        keywords="About Winware Institute Muridke, Best IT Institute in Muridke, Computer Courses in Muridke, Skills Development Institute Muridke, Freelancing Course in Muridke"
        url="https://Winwareinstitute.com/about"
        image="https://Winwareinstitute.com/assets/about.webp"
        schema={schema}
      />
      <Navbar />
      <main>
        <AboutHero />
        <AboutStory />
        <MissionVision />
        <CEOMessage />
        <AchievementsSection />
        <ValuesSection />
        <TimelineSection />
        <TeamCulture />
        <WhyChooseWinware />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function AboutHero() {
  return (
    <section className="relative h-[60vh] min-h-[450px] overflow-hidden">
      <img src={hero3} alt="Winware Institute" className="absolute inset-0 w-full h-full object-cover" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7 }} 
          className="text-white max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-sm font-medium">
            <Sparkles className="w-4 h-4" /> Our Story
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            About Winware Institute Muridke - Best IT Training Institute
          </h1>
          <p className="mt-5 text-lg text-white/85">
            27+ years of excellence in Muridke education, training over 1,000 students annually with practical skills, freelancing support, and global standards.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function AboutStory() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-primary/15 opacity-60 blur-2xl rounded-3xl" />
          <img 
            src={aboutImg} 
            alt="Winware Campus" 
            className="relative rounded-3xl shadow-elegant w-full h-auto object-cover border border-border" 
            loading="lazy"
          />
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Our Journey</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            Dedicated to <span className="text-primary">Excellence</span> in Education
          </h2>
          
          <p className="mt-6 text-muted-foreground text-base lg:text-lg leading-relaxed">
            Winware Institute of Computer Science has been a beacon of excellence in IT education for over 27 years. We are committed to providing world-class training that equips students with practical, hands-on skills demanded by the global industry.
          </p>

          <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
            Our mission extends beyond just teaching theory. We believe in transforming lives through education, creating pathways to success for thousands of students who aspire to build careers in technology, design, marketing, and entrepreneurship.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Expert Local Faculty</h3>
                <p className="text-sm text-muted-foreground mt-1">Industry professionals from Muridke and Punjab training students for local and global IT careers.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">State-of-the-Art Facilities</h3>
                <p className="text-sm text-muted-foreground mt-1">Modern labs, backup power, high-speed internet connectivity</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary inline-flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Career Support</h3>
                <p className="text-sm text-muted-foreground mt-1">Job placements, freelancing support, and internship opportunities</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MissionVision() {
  const items = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To offer standard skill acquisition programs, making modern technology careers accessible to everyone in Pakistan and beyond through practical, industry-aligned education."
    },
    {
      icon: Lightbulb,
      title: "Our Vision",
      description: "To establish a leading educational ecosystem supporting industrial growth, freelancing entrepreneurship, and digital literacy across communities."
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Our <span className="text-primary">Purpose</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Guiding principles that define everything we do</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-8 rounded-2xl bg-primary/10 border border-primary/30 hover:border-primary/50 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 text-primary inline-flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CEOMessage() {
  return (
    <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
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
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-elegant bg-card">
              <img
                src={ceo2}
                alt="CEO - Winware Institute"
                className="w-full h-full object-cover object-top aspect-[3/4]"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* CEO Message */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/40 mb-6">
              <Quote className="w-4 h-4 text-white" />
              <span className="text-xs font-bold text-white uppercase tracking-widest">CEO Message</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-white">
              <span className="text-white">Pakistan No.1</span> IT Training Institute
            </h2>

            <p className="text-base lg:text-lg text-white/90 leading-relaxed mb-6">
              We are a renowned professional and academic institution dedicated to excellence in education, offering a diverse range of programs and higher education diplomas tailored to meet global standards and industry requirements.
            </p>

            <p className="text-base lg:text-lg text-white/90 leading-relaxed mb-8">
              Our curriculum is meticulously designed to equip students with the knowledge, skills, and competencies needed to thrive in an ever-evolving global landscape. Each year, more than 1,000 students successfully post graduate, graduate, and pursue masters from our institution, joining a growing network of accomplished alumni who continue to make significant contributions across various fields and industries.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-white/30 text-white inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Global Standards</h3>
                  <p className="text-xs text-white/80 mt-1">Curriculum designed to meet international industry requirements</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-white/30 text-white inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Proven Success</h3>
                  <p className="text-xs text-white/80 mt-1">1,000+ graduates annually joining industry leaders globally</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-lg bg-white/30 text-white inline-flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Strong Network</h3>
                  <p className="text-xs text-white/80 mt-1">Growing alumni community making impact across multiple industries</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  const achievements = [
    { icon: Users, label: "Students Trained", value: "8,500+" },
    { icon: Award, label: "Courses Offered", value: "21+" },
    { icon: TrendingUp, label: "Success Rate", value: "96%" },
    { icon: Trophy, label: "Years of Excellence", value: "27+" },
  ];

  return (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">Our <span className="text-primary">Achievements</span></h2>
          <p className="mt-4 text-white/70 text-lg">Proven track record of excellence and impact</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map(({ icon: Icon, label, value }, idx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary inline-flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl lg:text-5xl font-extrabold">{value}</div>
              <div className="text-white/70 mt-2 text-sm font-semibold">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const values = [
    { title: "Excellence", desc: "Commitment to highest standards in everything we do" },
    { title: "Innovation", desc: "Constantly evolving curriculum aligned with market needs" },
    { title: "Integrity", desc: "Transparent and ethical practices in all operations" },
    { title: "Inclusivity", desc: "Making quality education accessible to all students" },
    { title: "Impact", desc: "Focused on creating lasting positive change in careers" },
    { title: "Community", desc: "Building strong alumni network and support systems" },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">Our <span className="text-primary">Core Values</span></h2>
          <p className="mt-4 text-muted-foreground">Principles that guide our every decision</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map(({ title, desc }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-elegant transition-all"
            >
              <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  const timeline = [
    { year: "1997", event: "Foundation", desc: "Winware Institute established with vision for IT excellence" },
    { year: "2010", event: "Campus Expansion", desc: "Expanded to Muridke with state-of-the-art facilities" },
    { year: "2015", event: "Program Diversification", desc: "Launched 21+ specialized courses and training programs" },
    { year: "2020", event: "Digital Transformation", desc: "Integrated online learning alongside physical classes" },
    { year: "2024", event: "Industry Recognition", desc: "Recognized as Pakistan's leading IT training institute" },
  ];

  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">Our <span className="text-primary">Journey</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary hidden lg:block" />

          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-0 ${idx % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 lg:text-right lg:pr-12">
                  <div className="p-6 rounded-2xl bg-card border border-border">
                    <div className="text-sm font-bold text-primary mb-2">{item.event}</div>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary border-4 border-background shadow-lg inline-flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{idx + 1}</span>
                  </div>
                </div>
                <div className="flex-1 lg:pl-12 flex items-center">
                  <div className="text-3xl font-extrabold text-primary">{item.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamCulture() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6">
              Our <span className="text-primary">Team & Culture</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Our team comprises of experienced professionals, passionate educators, and industry experts dedicated to student success.
            </p>
            <ul className="space-y-4">
              {[
                "Expert faculty with 10+ years industry experience",
                "Supportive mentors committed to student development",
                "Professional counselors for career guidance",
                "Technical support team for lab and facility management",
                "Administrative excellence ensuring smooth operations"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-3xl" />
            <img 
              src={aboutImg} 
              alt="Team Culture" 
              className="relative rounded-3xl shadow-elegant border border-border w-full h-auto" 
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseWinware() {
  const reasons = [
    { icon: Award, title: "Accredited Programs", desc: "Recognized certifications in national and international markets" },
    { icon: Users, title: "Mentorship", desc: "One-on-one guidance from industry professionals" },
    { icon: TrendingUp, title: "Career Growth", desc: "Job placements and freelancing support" },
    { icon: Lightbulb, title: "Innovation Focus", desc: "Latest technologies and industry trends" },
    { icon: Target, title: "Practical Training", desc: "Real projects reflecting industry standards" },
    { icon: Trophy, title: "Success Guarantee", desc: "96% students achieve their career goals" },
  ];

  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">Why Choose <span className="text-primary">Winware</span></h2>
          <p className="mt-4 text-muted-foreground">What sets us apart from other institutes</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary inline-flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of successful graduates who've launched their careers with Winware Institute.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-bold shadow-elegant hover:scale-105 transition-all"
            >
              Explore Courses <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white/10 transition-all"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


