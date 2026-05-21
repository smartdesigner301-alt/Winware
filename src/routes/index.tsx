import { Navbar } from "@/components/site/Navbar";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Footer } from "@/components/site/Footer";
import { SEO } from "@/components/seo/SEO";
import { CONTACT_INFO } from "@/config/data";
import {
  Hero,
  PromoSection,
  Stats,
  About,
  CEOMessage,
  Courses,
  WhyChooseUs,
  Process,
  Facilities,
  PlacementCell,
  VirtualUniversityShowcase,
  OutcomeStories,
  Testimonials,
  Events,
  Gallery,
  FAQ,
  AdmissionCTA,
  ContactPreview,
  PartnersCarousel,
  BannersSection,
} from "@/components/site/HomeSections";

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "name": "Winware Institute of Computer Science",
    "description": "Best IT and Computer Training Academy in Muridke offering courses in Web Development, Graphic Designing, Freelancing, and Virtual University admissions.",
    "url": "https://Winwareinstitute.com",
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
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        "opens": "09:00",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/winwaregroupofcollegesmuridkecampus",
      "https://www.instagram.com/winware_institute",
      "https://linkedin.com/company/Winware",
      "https://youtube.com/Winware"
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO 
        title="Winware Institute - Best IT & Computer Institute in Muridke"
        description="Winware Institute is the top skills development institute in Muridke for online earning courses, freelancing training, web development, digital marketing and Virtual University admissions."
        keywords="Best IT Institute in Muridke, Freelancing Course in Muridke, Online Earning Courses in Muridke, Computer Courses in Muridke, Virtual University Muridke"
        url="https://Winwareinstitute.com"
        image="https://Winwareinstitute.com/assets/hero-1.webp"
        schema={schema}
      />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <PromoSection />
        <Stats />
        <About />
        <CEOMessage />
        <Courses />
        <BannersSection />
        <PartnersCarousel />
        <WhyChooseUs />
        <Process />
        <Facilities />
        <PlacementCell />
        <VirtualUniversityShowcase />
        <OutcomeStories />
        <Testimonials />
        <Events />
        <Gallery />
        <FAQ />
        <AdmissionCTA />
        <ContactPreview />
      </main>
      <Footer />
    </div>
  );
}


