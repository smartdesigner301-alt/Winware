import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { CONTACT_INFO, COURSES } from "@/config/data";
import promoImage from "@/assets/banner2.webp";
import logo from "@/assets/logo.webp";

export function ContactPopup() {
  const [isVisible, setIsVisible] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    course: COURSES[0]?.name || "Digital Marketing",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("https://formsubmit.co/ajax/pmdk01@vu.edu.pk", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        course: COURSES[0]?.name || "Digital Marketing",
      });
    } catch (error) {
      console.error(error);
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">
        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35, type: "spring", bounce: 0.24 }}
          className="relative w-[min(880px,calc(100%-32px))] max-h-[calc(100vh-80px)] overflow-y-auto overflow-x-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_40px_90px_-35px_rgba(15,23,42,0.35)]"
        >
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white transition hover:bg-black/40 backdrop-blur-sm"
            aria-label="Close popup"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full relative">
            <div className="relative bg-[#d60f11] p-6 sm:p-8 text-white h-full flex flex-col justify-center">

              <div className="flex flex-col items-center text-center w-full gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                  No.1 IT institute in Pakistan
                </span>

                <div className="mt-4 flex flex-col items-center">
                  <span className="text-xl font-bold uppercase tracking-wider text-white/85">Welcome to</span>
                  <img src={logo} alt="Winware Logo" className="h-28 w-auto bg-white rounded-2xl p-4 mt-2 shadow-2xl object-contain" />
                  <span className="text-3xl font-extrabold tracking-widest uppercase text-white mt-3">Muridke</span>
                </div>
              </div>

              <p className="mt-6 text-sm text-white/90 max-w-xl">
                Complete this quick inquiry form and our admissions team will call you for guidance on the right program.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10 rounded-3xl bg-white/10 p-6"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white text-2xl font-bold">
                    ✓
                  </div>
                  <p className="mt-4 text-white font-semibold text-lg">Thank you! Inquiry sent.</p>
                  <p className="mt-2 text-sm text-white/80">We will contact you shortly on the provided number.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-white/15"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-white/15"
                    />
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Contact Number (e.g., 03001234567)"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-white/15"
                  />

                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-white/15"
                  >
                    {COURSES.map((course) => (
                      <option key={course.id} value={course.name} className="text-slate-900">
                        {course.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none transition focus:border-white/40 focus:bg-white/15"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-3xl bg-white text-slate-950 px-4 py-3 text-sm font-semibold shadow-lg shadow-white/20 transition hover:bg-slate-100"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}

              <p className="mt-6 text-xs text-white/80">
                Call us anytime: {CONTACT_INFO.phone} • WhatsApp support available
              </p>
            </div>

            <div className="relative bg-slate-100 flex items-center justify-center p-0">
              <img
                src={promoImage}
                alt="Professional IT Training"
                className="w-full h-auto max-h-[80vh] lg:max-h-none object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}


