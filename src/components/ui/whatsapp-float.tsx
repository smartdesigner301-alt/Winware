import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/config/data";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300 group"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      
      {/* Pulse Rings */}
      <span className="absolute inset-0 rounded-full border border-[#25D366] animate-ping opacity-75"></span>
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none hidden sm:block">
        Chat with us!
        {/* Triangle Arrow */}
        <span className="absolute left-full top-1/2 -mt-1.5 border-[6px] border-transparent border-l-white"></span>
      </span>
    </motion.a>
  );
}
