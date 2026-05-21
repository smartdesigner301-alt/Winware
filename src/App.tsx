import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Preloader } from "@/components/ui/preloader";
import { ContactPopup } from "@/components/ui/contact-popup";
import { FloatingSocial } from "@/components/ui/floating-social";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";

const HomePage = lazy(() => import("@/routes/index"));
const AboutPage = lazy(() => import("@/routes/about"));
const EventsPage = lazy(() => import("@/routes/events"));
const ContactPage = lazy(() => import("@/routes/contact"));
const VirtualUniversityPage = lazy(() => import("@/routes/virtual-university"));
const CoursesPage = lazy(() => import("@/routes/courses"));
const CourseDetailPage = lazy(() => import("@/routes/course-detail"));

export default function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <>
      <Preloader />
      <ContactPopup />
      <FloatingSocial />
      <WhatsAppFloat />
      <Suspense fallback={<div className="min-h-screen grid place-items-center bg-background text-foreground">Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/virtual-university" element={<VirtualUniversityPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/course/:id" element={<CourseDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
