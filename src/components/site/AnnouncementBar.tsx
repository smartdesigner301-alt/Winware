import { Phone, MapPin, Sparkles, MessageCircle, Download } from "lucide-react";
import { CONTACT_INFO, ADMISSION_DOCS } from "@/config/data";

export function AnnouncementBar() {
  return (
    <div className="w-full bg-dark text-white text-xs sm:text-sm border-b border-border/10 relative z-[60] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3 py-2.5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
          {/* Left Side: Contact details & Admissions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-1.5 text-white/90">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 hover:text-primary-glow transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-primary-glow" />
              <span>{CONTACT_INFO.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2 font-medium">
              <MapPin className="w-3.5 h-3.5 text-primary-glow" />
              <span>{CONTACT_INFO.campus.name.split(",")[0]}</span>
            </span>

            <span className="inline-flex items-center gap-2 text-primary-glow font-bold animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admissions Open 2026</span>
            </span>
          </div>

          {/* Right Side: CTAs */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20ba56] text-white font-semibold transition-all duration-300 text-xs shadow-sm hover:scale-105"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <a
              href={ADMISSION_DOCS.form}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-white font-semibold hover:opacity-95 transition-all duration-300 text-xs shadow-sm hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Admission Form</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}