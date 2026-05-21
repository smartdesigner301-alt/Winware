import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sparkles, BookOpen, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { COURSES } from "@/config/data";

const courseDropdownItems = COURSES.map((course) => ({
  name: course.name,
  href: "/courses",
}));

type NavItem = {
  name: string;
  href?: string;
  to?: string;
  dropdown?: { name: string; href: string }[];
};

const navItems: NavItem[] = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Courses", to: "/courses", dropdown: courseDropdownItems },
  { name: "Virtual University", to: "/virtual-university" },
  { name: "Events", to: "/events" },
  { name: "Contact Us", to: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileCourses, setMobileCourses] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 inset-x-0 z-50 transition-all duration-300 bg-background border-b border-border/10",
        scrolled && "shadow-elegant bg-background/95 border-b border-border/40"
      )}
    >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 lg:h-24">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group hover:opacity-90 transition">
            <img 
              src="/assets/logo.webp" 
              alt="Winware Institute of Computer Science" 
              className="h-16 lg:h-20 w-auto object-contain" 
              decoding="async"
            />
          </Link>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.name} className="relative group py-2">
                {item.to ? (
                  <Link
                    to={item.to}
                    className={cn(
                      "px-4 py-2 text-sm font-semibold rounded-full inline-flex items-center gap-1 transition-all duration-200",
                      "text-foreground/80 hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    {item.name}
                    {item.dropdown && <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className={cn(
                      "px-4 py-2 text-sm font-semibold rounded-full inline-flex items-center gap-1 transition-all duration-200",
                      "text-foreground/80 hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    {item.name}
                  </a>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="w-[700px] max-h-[500px] overflow-y-auto grid grid-cols-3 gap-2 rounded-2xl border border-border/80 bg-popover shadow-elegant p-4">
                      {item.dropdown.map((c) => (
                        <Link
                          key={c.name}
                          to={c.href}
                          className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium text-popover-foreground hover:bg-primary hover:text-white transition-all duration-200"
                        >
                          <BookOpen className="w-4 h-4 opacity-70" />
                          <span>{c.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Theme Toggle & Apply Now Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-border/80 bg-secondary text-foreground hover:bg-secondary/80 transition-all duration-300 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-sm font-bold shadow-elegant hover:opacity-95 transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>Apply Now</span>
            </Link>
          </div>

          {/* Mobile Menu & Theme Toggles */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-border/80 bg-secondary text-foreground hover:bg-secondary/80 transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-5 h-5 text-slate-700" /> : <Sun className="w-5 h-5 text-amber-400" />}
            </button>
            <button
              className="p-2 rounded-xl text-foreground hover:bg-secondary transition-colors"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden bg-background border-t border-border/60 overflow-hidden"
            >
              <ul className="px-4 py-5 space-y-2">
                {navItems.map((item) => (
                  <li key={item.name}>
                    {item.dropdown ? (
                      <>
                        <button
                          className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-foreground font-semibold hover:bg-secondary transition-colors"
                          onClick={() => setMobileCourses((v) => !v)}
                        >
                          <span>{item.name}</span>
                          <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", mobileCourses && "rotate-180")} />
                        </button>
                        <AnimatePresence>
                          {mobileCourses && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-4 pr-2 py-1 space-y-1 overflow-hidden"
                            >
                              {item.dropdown.map((c) => (
                                <Link
                                  key={c.name}
                                  to={c.href}
                                  onClick={() => setOpen(false)}
                                  className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all font-medium"
                                >
                                  {c.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : item.to ? (
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 rounded-xl text-foreground font-semibold hover:bg-secondary transition-colors"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 rounded-xl text-foreground font-semibold hover:bg-secondary transition-colors"
                      >
                        {item.name}
                      </a>
                    )}
                  </li>
                ))}
                
                {/* Mobile CTA Apply Now */}
                <li className="pt-4">
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="block text-center px-5 py-3 rounded-full bg-primary text-white font-bold shadow-elegant hover:scale-98 transition-transform"
                  >
                    Apply Now
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
  );
}

