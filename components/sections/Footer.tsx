import Link from "next/link";
import { Code2, Mail, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-br from-[#e4fffa] via-[#d5fcf5] to-[#cff6ef] border-t border-[#c0c8c5]/60 mt-auto">
      {/* Subtle decorative curved shapes & soft ambient mint gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-64 w-72 rounded-[45%] bg-[#ffffff]/60 blur-2xl" />
        <div className="absolute -top-12 -left-16 h-44 w-56 rounded-br-[80px] bg-[#059669]/[0.06]" />
        <div className="absolute -bottom-28 -right-24 h-72 w-80 rounded-[45%] bg-[#0b4039]/[0.06] blur-2xl" />
        <div className="absolute -bottom-14 -right-12 h-48 w-64 rounded-tl-[100px] bg-[#36675b]/[0.07]" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 md:px-margin py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 pb-10 md:pb-12">

          {/* Column 1: Brand Identity & Social Links */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display-hero text-xl sm:text-2xl text-[#002923] font-extrabold tracking-wider leading-none">
                  SAMEER
                </span>
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
              </div>
              <span className="font-label-caps text-[10px] sm:text-[11px] text-[#36675b] tracking-[0.18em] uppercase mt-1.5 leading-none font-bold">
                FULL STACK DEVELOPER
              </span>
            </div>

            <p className="font-body-md text-body-md text-[#404846] leading-relaxed max-w-sm">
              Engineering robust, user-centric web applications and scalable digital solutions with pristine precision and modern architecture.
            </p>

            {/* Circular Social Icon Row */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/SameerShaikh-7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-[#c0c8c5] bg-[#ffffff]/65 text-[#002923] flex items-center justify-center hover:bg-[#002923] hover:text-white hover:border-[#002923] hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              <a
                href="https://linkedin.com/in/sameer-shaikh76220"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-[#c0c8c5] bg-[#ffffff]/65 text-[#002923] flex items-center justify-center hover:bg-[#002923] hover:text-white hover:border-[#002923] hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>

              <a
                href="https://wa.me/917622033987?text=Hi%20Sameer,%20I%20saw%20your%20portfolio!"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[#c0c8c5] bg-[#ffffff]/65 text-[#002923] flex items-center justify-center hover:bg-[#059669] hover:text-white hover:border-[#059669] hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <MessageCircle className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="mailto:shaikh.sameer.76220@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-[#c0c8c5] bg-[#ffffff]/65 text-[#002923] flex items-center justify-center hover:bg-[#002923] hover:text-white hover:border-[#002923] hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <Mail className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="font-label-caps text-xs font-extrabold tracking-widest uppercase text-[#002923]">
              NAVIGATION
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              <Link
                className="font-body-sm text-sm font-medium text-[#404846] hover:text-[#002923] transition-colors py-1 w-fit motion-reduce:transition-none"
                data-path="home"
                href="/"
              >
                Home
              </Link>
              <Link
                className="font-body-sm text-sm font-medium text-[#404846] hover:text-[#002923] transition-colors py-1 w-fit motion-reduce:transition-none"
                data-path="about"
                href="#about"
              >
                About
              </Link>
              <Link
                className="font-body-sm text-sm font-medium text-[#404846] hover:text-[#002923] transition-colors py-1 w-fit motion-reduce:transition-none"
                data-path="my-work"
                href="#work"
              >
                Work
              </Link>
              <Link
                className="font-body-sm text-sm font-medium text-[#404846] hover:text-[#002923] transition-colors py-1 w-fit motion-reduce:transition-none"
                data-path="contact"
                href="#contact"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Column 3: Connect */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h3 className="font-label-caps text-xs font-extrabold tracking-widest uppercase text-[#002923]">
              CONNECT
            </h3>
            <div className="flex flex-col gap-3">
              <a
                className="group inline-flex items-center gap-3 font-body-sm text-sm text-[#404846] hover:text-[#00201d] transition-colors py-1 w-fit max-w-full motion-reduce:transition-none"
                href="mailto:shaikh.sameer.76220@gmail.com"
              >
                <Mail className="w-[18px] h-[18px] text-[#002923] group-hover:text-[#059669] flex-shrink-0 transition-colors motion-reduce:transition-none" strokeWidth={2} aria-hidden="true" />
                <span className="break-all">shaikh.sameer.76220@gmail.com</span>
              </a>

              <a
                className="group inline-flex items-center gap-3 font-body-sm text-sm text-[#404846] hover:text-[#00201d] transition-colors py-1 w-fit max-w-full motion-reduce:transition-none"
                href="https://wa.me/917622033987?text=Hi%20Sameer,%20I%20saw%20your%20portfolio!"
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle className="w-[18px] h-[18px] text-[#059669] flex-shrink-0 transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none" strokeWidth={2} aria-hidden="true" />
                <span className="break-words">WhatsApp: +91 76220 33987</span>
              </a>

              <a
                className="group inline-flex items-center gap-3 font-body-sm text-sm text-[#404846] hover:text-[#00201d] transition-colors py-1 w-fit max-w-full motion-reduce:transition-none"
                href="https://github.com/SameerShaikh-7"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Code2 className="w-[18px] h-[18px] text-[#002923] group-hover:text-[#059669] flex-shrink-0 transition-colors motion-reduce:transition-none" strokeWidth={2} aria-hidden="true" />
                <span className="break-words">GitHub: SameerShaikh-7</span>
              </a>

              <a
                className="group inline-flex items-center gap-3 font-body-sm text-sm text-[#404846] hover:text-[#00201d] transition-colors py-1 w-fit max-w-full motion-reduce:transition-none"
                href="https://linkedin.com/in/sameer-shaikh76220"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Share2 className="w-[18px] h-[18px] text-[#002923] group-hover:text-[#059669] flex-shrink-0 transition-colors motion-reduce:transition-none" strokeWidth={2} aria-hidden="true" />
                <span className="break-words">LinkedIn: sameer-shaikh76220</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-[#c0c8c5]/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm font-body-sm text-[#404846]">
          <p>© 2026 Sameer. All rights reserved.</p>
          <p className="italic text-[#404846]/90">Crafted with precision &amp; clean code.</p>
        </div>
      </div>
    </footer>
  );
}
