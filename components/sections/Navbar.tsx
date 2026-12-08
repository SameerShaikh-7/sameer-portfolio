"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  Code2,
  FolderOpen,
  Home,
  Mail,
  Menu,
  MessageCircle,
  MessageSquare,
  User,
  X,
} from "lucide-react";
import { ease } from "@/lib/animations";

const LINKS = [
  { id: "home", label: "HOME", href: "/", icon: Home },
  { id: "about", label: "ABOUT", href: "#about", icon: User },
  { id: "services", label: "SERVICES", href: "#services", icon: Briefcase },
  { id: "work", label: "MY WORK", href: "#work", icon: Code2 },
  { id: "contact", label: "CONTACT", href: "#contact", icon: Mail },
];
const SPY = ["about", "services", "work", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [animDone, setAnimDone] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";

    requestAnimationFrame(() => {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.location.hash) {
          history.pushState(null, "", window.location.pathname);
        }
        setActive("home");
        return;
      }

      const targetEl = document.getElementById(id);
      if (targetEl) {
        const navbarHeight = 80;
        const offsetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth",
        });
        history.pushState(null, "", href);
        setActive(id);
      }
    });
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      let current = "home";
      for (const id of SPY) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        onAnimationComplete={() => setAnimDone(true)}
        style={animDone ? { transform: "none" } : undefined}
        className={`fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md transition-shadow duration-300 antialiased [text-rendering:optimizeLegibility] [-webkit-font-smoothing:antialiased] [-moz-osx-font-smoothing:grayscale] ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,59,50,0.08)] border-b border-[#003B32]/8" : "shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin h-20 flex items-center justify-between gap-space-md relative">
          <Link className="flex flex-col group z-10 flex-shrink-0" href="/" onClick={(e) => handleNavClick(e, "home", "/")}>
            <div className="flex items-center gap-2">
              <span className="font-display-hero text-xl md:text-2xl text-[#003B32] font-extrabold tracking-wider leading-none">SAMEER</span>
              <span className="w-2 h-2 rounded-full bg-[#059669] transition-transform duration-300 group-hover:scale-125 shadow-xs"></span>
            </div>
            <span className="font-label-caps text-[10px] md:text-[11px] text-[#075548] font-bold tracking-[0.18em] uppercase mt-1 leading-none">FULL STACK DEVELOPER</span>
          </Link>

          {/* Clean, high-definition desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/95 px-2 py-1.5 rounded-full shadow-xs border border-[#003B32]/10">
            {LINKS.map((l) => (
              <Link
                key={l.id}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.id, l.href)}
                aria-current={active === l.id ? "page" : undefined}
                className={`relative font-label-caps text-xs tracking-wider uppercase font-semibold px-3.5 py-1.5 rounded-full inline-flex items-center justify-center transition-colors duration-200 ${
                  active === l.id ? "text-white" : "text-[#163D36] hover:text-[#003B32]"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[#003B32] shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 font-bold">{l.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center z-10">
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => setOpen((v) => !v)}
              className="w-10 h-10 rounded-full bg-[#DDF5EC] text-[#003B32] flex items-center justify-center active:scale-90 transition-transform shadow-xs"
            >
              <motion.span
                key={open ? "x" : "m"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center justify-center"
              >
                {open ? <X className="w-5 h-5" strokeWidth={2} /> : <Menu className="w-5 h-5" strokeWidth={2} />}
              </motion.span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Redesigned Premium Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[65] bg-[#003B32]/30 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              key="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease }}
              className="fixed inset-0 z-[70] lg:hidden bg-gradient-to-b from-[#EFFBF7] via-white to-[#DDF5EC] overflow-y-auto antialiased [text-rendering:optimizeLegibility]"
            >
              {/* Subtle Ambient Mint Accents */}
              <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#DDF5EC]/80 blur-3xl" />
                <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#DDF5EC] blur-3xl" />
              </div>

              <div className="relative z-10 min-h-full max-w-md mx-auto px-5 py-5 flex flex-col justify-between gap-4">
                {/* Drawer Header: Brand Monogram + Clearly Visible Close Button */}
                <div className="flex items-center justify-between pt-1 pb-2">
                  <Link
                    href="/"
                    onClick={(e) => handleNavClick(e, "home", "/")}
                    className="flex items-center gap-3.5 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#003B32] text-white flex items-center justify-center font-display-hero font-extrabold text-lg shadow-md ring-4 ring-[#DDF5EC]">
                      S
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display-hero text-lg text-[#003B32] font-extrabold tracking-wider leading-none">
                          SAMEER
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#059669]" />
                      </div>
                      <span className="font-label-caps text-[10px] text-[#075548] font-bold tracking-[0.16em] uppercase mt-1 leading-none">
                        FULL STACK DEVELOPER
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="w-10 h-10 rounded-full bg-white text-[#003B32] border border-[#003B32]/10 shadow-sm flex items-center justify-center hover:bg-[#DDF5EC] active:scale-90 transition-all"
                  >
                    <X className="w-5 h-5" strokeWidth={2} />
                  </button>
                </div>

                {/* Primary Navigation Links */}
                <div className="flex flex-col gap-1.5">
                  {LINKS.map((l, i) => {
                    const Icon = l.icon;
                    const isActive = active === l.id;
                    return (
                      <motion.div
                        key={l.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 + i * 0.035, duration: 0.3, ease }}
                      >
                        <Link
                          href={l.href}
                          onClick={(e) => handleNavClick(e, l.id, l.href)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex items-center justify-between rounded-full px-3 py-2.5 font-label-md text-sm font-bold tracking-wide transition-all ${
                            isActive
                              ? "bg-[#003B32] text-white shadow-[0_10px_24px_-8px_rgba(0,59,50,0.45)]"
                              : "text-[#163D36] hover:bg-[#DDF5EC]/75"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                isActive
                                  ? "bg-white/15 text-white"
                                  : "bg-[#DDF5EC]/80 text-[#075548]"
                              }`}
                            >
                              <Icon className="w-4 h-4" strokeWidth={2} />
                            </span>
                            <span className="font-label-caps text-xs tracking-wider">{l.label}</span>
                          </span>
                          <ChevronRight
                            className={`w-4 h-4 mr-1 ${isActive ? "text-white/90" : "text-[#647873]"}`}
                            strokeWidth={2}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Separated CTA Section */}
                <div className="border-t border-[#003B32]/10 pt-4 flex flex-col gap-2.5">
                  <Link
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "contact", "#contact")}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#003B32] text-white font-label-md text-xs font-bold tracking-wider uppercase py-3.5 px-6 shadow-md hover:bg-[#075548] active:scale-[0.98] transition-all"
                  >
                    <MessageSquare className="w-4 h-4" strokeWidth={2} />
                    <span>LET&apos;S WORK TOGETHER</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </Link>

                  <Link
                    href="#work"
                    onClick={(e) => handleNavClick(e, "work", "#work")}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#003B32] font-label-md text-xs font-bold tracking-wider uppercase py-3.5 px-6 border border-[#003B32]/15 shadow-xs hover:bg-[#DDF5EC]/60 active:scale-[0.98] transition-all"
                  >
                    <FolderOpen className="w-4 h-4 text-[#075548]" strokeWidth={2} />
                    <span>VIEW MY WORK</span>
                  </Link>
                </div>

                {/* Compact Social Media Row */}
                <div className="pt-2 pb-1 flex items-center justify-between">
                  <span className="font-label-caps text-[10px] font-bold tracking-widest uppercase text-[#647873]">
                    FOLLOW ME
                  </span>
                  <div className="flex items-center gap-2.5">
                    <a
                      href="https://github.com/SameerShaikh-7"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-10 h-10 rounded-full bg-white border border-[#003B32]/10 shadow-xs flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white transition-all"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </a>
                    <a
                      href="https://linkedin.com/in/sameer-shaikh76220"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-10 h-10 rounded-full bg-white border border-[#003B32]/10 shadow-xs flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white transition-all"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                      </svg>
                    </a>
                    <a
                      href="https://wa.me/917622033987?text=Hi%20Sameer,%20I%20saw%20your%20portfolio!"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="w-10 h-10 rounded-full bg-white border border-[#003B32]/10 shadow-xs flex items-center justify-center text-[#059669] hover:bg-[#059669] hover:text-white transition-all"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2} />
                    </a>
                    <a
                      href="mailto:shaikh.sameer.76220@gmail.com"
                      aria-label="Email"
                      className="w-10 h-10 rounded-full bg-white border border-[#003B32]/10 shadow-xs flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white transition-all"
                    >
                      <Mail className="w-4 h-4" strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
