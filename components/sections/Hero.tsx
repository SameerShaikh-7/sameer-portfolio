"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, FolderOpen, Hand, MessageSquare } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <motion.section
      id="home"
      className="relative w-full overflow-hidden pb-space-2xl md:pb-space-3xl pt-space-md"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Subtle Mint Background Accents */}
      <div className="drift-a absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#DDF5EC]/60 blur-3xl pointer-events-none"></div>
      <div className="drift-b absolute top-1/2 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#DDF5EC]/80 blur-3xl pointer-events-none"></div>
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin relative z-10">

        {/* Greeting Pill Badge */}
        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-space-md py-1.5 rounded-full bg-[#DDF5EC] text-[#003B32] shadow-sm mb-space-lg">
          <Hand className="w-4 h-4 text-[#059669]" strokeWidth={2} />
          <span className="font-label-md text-label-md tracking-wide">Hello, I&apos;m Sameer</span>
        </motion.div>

        {/* Hero Grid: Massive Typography on Left + Portrait Visual on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-8 flex flex-col">
            {/* Editorial Layered Headline */}
            <motion.div variants={fadeInUp} className="flex flex-col tracking-tighter leading-none select-none">
              <span className="font-display-hero text-display-hero-mobile md:text-display-hero text-[#003B32] tracking-tight">Full Stack</span>
              <span className="font-display-hero text-display-hero-mobile md:text-display-hero tracking-tight text-transparent transition-all" style={{ WebkitTextStroke: "2px rgb(0, 59, 50)", color: "transparent" }}>Developer</span>
            </motion.div>
            {/* Subtitle / Location */}
            <motion.div variants={fadeInUp} className="mt-space-lg max-w-2xl">
              <p className="font-headline-md text-headline-md text-[#003B32] font-medium tracking-normal mb-space-md">
                based in India.
              </p>
              <p className="font-body-lg text-body-lg text-[#647873] max-w-xl">I build modern, responsive, and user-focused web experiences using React, Node.js, and clean code architecture.</p>
            </motion.div>

            {/* CTAs & Tech Marks Row */}
            <motion.div variants={fadeInUp} className="mt-space-xl flex flex-wrap items-center gap-space-md">
              <Link 
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#003B32] text-white font-label-md text-sm font-bold tracking-wider uppercase px-7 py-3.5 rounded-full shadow-md hover:bg-[#075548] hover:shadow-[0_12px_28px_-6px_rgba(0,59,50,0.35)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] transition-all duration-200"
              >
                <MessageSquare className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
                <span className="leading-none">LET&apos;S WORK TOGETHER</span>
              </Link>
              <Link 
                href="#work"
                className="group inline-flex items-center gap-2.5 bg-white text-[#003B32] font-label-md text-sm font-bold tracking-wider uppercase px-7 py-3.5 rounded-full border border-[#003B32]/15 shadow-xs hover:bg-[#003B32] hover:text-white hover:border-transparent hover:shadow-[0_12px_28px_-6px_rgba(0,59,50,0.25)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] transition-all duration-200"
              >
                <FolderOpen className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
                <span className="leading-none">VIEW MY WORK</span>
              </Link>
            </motion.div>

            {/* Tech Badges Pill Row with Authentic Brand Logos */}
            <motion.div variants={fadeInUp} className="mt-space-xl flex items-center gap-space-md flex-wrap pt-space-xs">
              <span className="font-label-caps text-label-caps text-[#075548] tracking-widest uppercase font-bold">
                CORE ARSENAL:
              </span>
              <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                {[
                  { name: "React", icon: "/tech/react.svg" },
                  { name: "Next.js", icon: "/tech/nextjs.svg" },
                  { name: "Node.js", icon: "/tech/nodejs.svg" },
                  { name: "Express.js", icon: "/tech/express.svg" },
                  { name: "MongoDB", icon: "/tech/mongodb.svg" },
                  { name: "TypeScript", icon: "/tech/typescript.svg" },
                  { name: "Tailwind CSS", icon: "/tech/tailwind.svg" },
                ].map((tech) => (
                  <div key={tech.name} className="relative group flex items-center justify-center">
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white border border-[#003B32]/10 shadow-xs hover:border-[#059669]/40 hover:shadow-md flex items-center justify-center p-2 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer"
                      title={tech.name}
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        className="w-5.5 h-5.5 sm:w-6 sm:h-6 object-contain pointer-events-none transition-transform duration-200 group-hover:scale-110"
                        loading="eager"
                      />
                    </div>

                    {/* Studio Hover Tooltip */}
                    <div className="font-label-md absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#003B32] text-white text-[11px] font-semibold tracking-wide rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 -translate-y-1 group-hover:translate-y-0 whitespace-nowrap z-30">
                      {tech.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#003B32]" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: Portrait Showcase */}
          <motion.div variants={fadeInUp} className="lg:col-span-4 relative flex justify-center mt-space-xl lg:mt-0">
            <div className="relative w-full max-w-sm">
              {/* Ambient Glow Behind Image */}
              <div className="absolute inset-0 bg-[#003B32]/10 rounded-3xl blur-2xl transform rotate-2"></div>
              {/* Portrait Container */}
              <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl">
                <img alt="Editorial studio portrait of Sameer, Full Stack Developer" className="w-full h-auto object-cover aspect-[3/4] hover:scale-102 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzfG5XIiWhXTWXqD4cLLqxGw1ezhPC7VhCgfwYqK_T3rVwg3gfWUEiVsRVMZYz9eWLzuDaSPyq8Sx43xW-e5Wn0X7GzGDJ95FBddoq5XyC7MrmeElCidNoaoyFtsrsFwAzM2IieJWoTORj97DeHnG4T98TMoMkP_khGCxMTRHn4H2dQysvm2F33fRWzxlazqY_5QP8lzGaIa1s2uzGUN5cgRlDjm_FFeqw9Jy3oizXnsdlDJ7lixVrm2AeARQXWfrvYw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003B32]/30 via-transparent to-transparent"></div>
              </div>

              {/* Floating Micro Pill Tags */}
              <div className="float-a absolute -top-4 -right-4 bg-white/95 backdrop-blur-md px-space-md py-2 rounded-full shadow-md flex items-center gap-2 border border-[#003B32]/10">
                <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-ping"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#059669] -ml-4"></span>
                <span className="font-label-caps text-label-caps text-[#003B32] uppercase">Available For Hire</span>
              </div>

              <div className="float-b absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-md px-space-md py-2 rounded-full shadow-md flex items-center gap-2 border border-[#003B32]/10">
                <BadgeCheck className="w-[18px] h-[18px] text-[#059669]" strokeWidth={2} />
                <span className="font-label-caps text-label-caps text-[#003B32] tracking-wide">React • Node • MongoDB</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
