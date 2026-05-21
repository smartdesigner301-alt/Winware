import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SEO } from "@/components/seo/SEO";
import { Events } from "@/components/site/HomeSections";
import hero3 from "@/assets/hero-3.webp";

export default function EventsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Event",
          "name": "Freelancing Mastery Workshop",
          "startDate": "2026-06-12",
          "location": {
            "@type": "Place",
            "name": "Winware Institute Muridke",
            "address": "Behind Mujahid Hotel, G.T Road, Muridke"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Event",
          "name": "AI for Web Developers Seminar",
          "startDate": "2026-07-03",
          "location": {
            "@type": "Place",
            "name": "Winware Institute Muridke",
            "address": "Behind Mujahid Hotel, G.T Road, Muridke"
          }
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Muridke Events & IT Workshops - Winware Institute"
        description="Attend Winware Institute Muridke events, seminars and freelancing workshops for students and professionals in Muridke."
        keywords="Muridke events, IT workshops in Muridke, Freelancing workshops in Muridke, Career seminars Muridke"
        url="https://Winwareinstitute.com/events"
        image="https://Winwareinstitute.com/assets/hero-3.webp"
        schema={schema}
      />
      <Navbar />
      <main>
        <section className="relative h-[50vh] min-h-[380px] overflow-hidden">
          <img src={hero3} alt="Winware Events" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/20" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-primary font-semibold mb-3">Upcoming Events</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">Muridke Events & IT Workshops for Students and Freelancers</h1>
              <p className="mt-5 text-base sm:text-lg text-white/80">
                Join live trainings, career expos, and learning sessions in Muridke designed to help you grow in technology, freelancing, and business.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-elegant hover:opacity-95 transition">
                  Ask About Events
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Events />
      </main>
      <Footer />
    </div>
  );
}


