import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle } from "lucide-react";

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/winware_institute",
    label: "Instagram",
    color: "hover:text-pink-500",
    bg: "hover:bg-pink-500/20",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/923444141143",
    label: "WhatsApp",
    color: "hover:text-green-500",
    bg: "hover:bg-green-500/20",
  },
  {
    icon: Youtube,
    href: "https://youtube.com/Winware",
    label: "YouTube",
    color: "hover:text-red-500",
    bg: "hover:bg-red-500/20",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/Winware",
    label: "LinkedIn",
    color: "hover:text-blue-600",
    bg: "hover:bg-blue-500/20",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/winwaregroupofcollegesmuridkecampus",
    label: "Facebook",
    color: "hover:text-blue-500",
    bg: "hover:bg-blue-500/20",
  },
];

export function FloatingSocial() {
  return (
    <div className="fixed left-4 top-1/2 z-50 hidden md:flex -translate-y-1/2 flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-3 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
      {socialLinks.map((social, index) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={{ scale: 1.05, x: 4 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/90 text-white transition duration-300 hover:bg-primary hover:text-slate-950"
            title={social.label}
          >
            <Icon className="w-5 h-5" />
          </motion.a>
        );
      })}
    </div>
  );
}

