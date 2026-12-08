"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function About() {
  return (
    <motion.section 
      className="w-full py-space-2xl md:py-space-3xl bg-surface-container-low/50" 
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={staggerContainer}
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Tag */}
        <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-space-sm">
          <span className="w-2 h-2 rounded-full bg-primary"></span>
          <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">ABOUT ME</span>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <h2 className="font-headline-lg text-headline-xl-mobile md:text-headline-lg text-primary tracking-tight mb-space-md">
              I create clean, modern, and meaningful digital experiences.
            </h2>
            <div className="space-y-4 text-on-surface-variant font-body-lg text-body-lg">
              <p className="">I am a BCA student and a passionate Full-Stack Developer specializing in the React ecosystem and modern web technologies. As a fresher, I enjoy building responsive, user-friendly applications and am constantly exploring new tools to refine my craft and solve real-world problems.</p>
            </div>
          </motion.div>
          
          {/* Stat Row Cards in Modern Minimal Grid */}
          <motion.div variants={fadeInUp} className="lg:col-span-5 grid grid-cols-2 gap-space-md">
            <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <span className="font-display-hero text-headline-lg md:text-headline-xl text-primary font-extrabold tracking-tight">5+</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-2">Projects Built</span>
            </div>
            <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <span className="font-display-hero text-headline-lg md:text-headline-xl text-primary font-extrabold tracking-tight">12+</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-2">Technologies Explored</span>
            </div>
            <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <span className="font-display-hero text-headline-lg md:text-headline-xl text-primary font-extrabold tracking-tight">1+</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-2">Year of Coding</span>
            </div>
            <div className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <span className="font-display-hero text-headline-lg md:text-headline-xl text-primary font-extrabold tracking-tight">100%</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-2">Responsive Designs</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
