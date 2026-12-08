"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FolderOpen,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("shaikh.sameer.76220@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="w-full py-space-2xl md:py-space-3xl relative overflow-hidden" id="contact">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-sm border border-[#003B32]/8 relative overflow-hidden">
          {/* Subtle Ambient Mint Accents */}
          <div className="absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-[#DDF5EC]/80 blur-3xl pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#EFFBF7] blur-3xl pointer-events-none" />

          {/* Balanced 2-Column Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">

            {/* Left Column: Introduction, Availability, CTAs & Follow Me */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDF5EC]/75 text-[#075548] w-fit mb-5">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                <span className="font-label-caps text-[11px] tracking-widest uppercase font-bold">
                  GET IN TOUCH
                </span>
              </div>

              <h2 className="font-display-hero text-[34px] sm:text-[44px] md:text-[52px] text-[#003B32] tracking-tight font-extrabold leading-[1.1] mb-5">
                Let&apos;s build something extraordinary{" "}
                <span className="text-[#059669]">together.</span>
              </h2>

              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#DDF5EC]/70 border border-[#059669]/20 text-[#163D36] text-xs sm:text-sm font-label-md font-semibold tracking-wide w-fit mb-5">
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#059669]" />
                </span>
                <span>Open to new opportunities &amp; collaborations</span>
              </div>

              <p className="font-body-lg text-base sm:text-lg text-[#647873] leading-relaxed mb-7 max-w-xl">
                Have an exciting project, open engineering position, or just want to discuss modern web architecture? My inbox is always open.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-8">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Sameer-CV.pdf"
                  className="group inline-flex items-center justify-center gap-2.5 bg-[#003B32] text-white font-label-md text-xs sm:text-sm font-bold tracking-wider uppercase px-7 py-3.5 rounded-full shadow-md hover:bg-[#075548] hover:shadow-[0_12px_28px_-6px_rgba(0,59,50,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
                >
                  <Download className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
                  <span className="leading-none">DOWNLOAD RESUME</span>
                </a>

                <a
                  href="#work"
                  className="group inline-flex items-center justify-center gap-2.5 bg-white text-[#003B32] font-label-md text-xs sm:text-sm font-bold tracking-wider uppercase px-7 py-3.5 rounded-full border border-[#003B32]/15 shadow-xs hover:bg-[#003B32] hover:text-white hover:border-transparent hover:shadow-[0_12px_28px_-6px_rgba(0,59,50,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
                >
                  <FolderOpen className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
                  <span className="leading-none">EXPLORE WORK</span>
                </a>
              </div>

              {/* Follow Me Quick Links (Only Existing Channels) */}
              <div className="pt-5 border-t border-[#003B32]/8 flex flex-col gap-3">
                <span className="font-label-caps text-[11px] font-bold tracking-widest uppercase text-[#647873]">
                  Follow Me
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/SameerShaikh-7"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-full bg-[#EFFBF7] border border-[#003B32]/12 flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>

                  <a
                    href="https://linkedin.com/in/sameer-shaikh76220"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-[#EFFBF7] border border-[#003B32]/12 flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                    </svg>
                  </a>

                  <a
                    href="https://wa.me/917622033987?text=Hi%20Sameer,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 rounded-full bg-[#EFFBF7] border border-[#003B32]/12 flex items-center justify-center text-[#059669] hover:bg-[#059669] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <MessageCircle className="w-[18px] h-[18px]" strokeWidth={2} />
                  </a>

                  <a
                    href="mailto:shaikh.sameer.76220@gmail.com"
                    aria-label="Email"
                    className="w-10 h-10 rounded-full bg-[#EFFBF7] border border-[#003B32]/12 flex items-center justify-center text-[#003B32] hover:bg-[#003B32] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Mail className="w-[18px] h-[18px]" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Direct Channels Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#EFFBF7]/75 border border-[#003B32]/10 rounded-3xl p-5 sm:p-7 flex flex-col gap-4 shadow-xs">

                {/* Card Header */}
                <div className="flex flex-col gap-0.5 pb-1">
                  <div className="inline-flex items-center gap-1.5 text-[#075548]">
                    <Send className="w-3.5 h-3.5" strokeWidth={2} />
                    <span className="font-label-caps text-[11px] font-extrabold uppercase tracking-widest">
                      Direct Channels
                    </span>
                  </div>
                  <h3 className="text-2xl font-display-hero font-extrabold text-[#003B32] tracking-tight">
                    Let&apos;s Connect
                  </h3>
                </div>

                {/* Primary Email Card */}
                <div className="bg-white rounded-2xl p-5 border border-[#003B32]/10 shadow-2xs flex flex-col gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#003B32] text-white flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-label-md text-sm font-bold text-[#003B32]">
                        Primary Inbox
                      </p>
                      <p className="font-body-sm text-xs text-[#647873]">
                        Direct Communication
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#EFFBF7] rounded-xl px-4 py-2.5 border border-[#003B32]/8">
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#163D36] select-all break-all">
                      shaikh.sameer.76220@gmail.com
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className={`font-label-md flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-bold tracking-wide transition-all duration-200 border ${copied
                          ? "bg-[#059669] text-white border-[#059669]"
                          : "bg-white text-[#003B32] border-[#003B32]/15 hover:bg-[#DDF5EC]/60 active:scale-95"
                        }`}
                    >
                      {copied ? <Check className="w-4 h-4" strokeWidth={2} /> : <Copy className="w-4 h-4" strokeWidth={2} />}
                      <span>{copied ? "Copied!" : "Copy Email"}</span>
                    </button>

                    <a
                      href="mailto:shaikh.sameer.76220@gmail.com"
                      className="font-label-md group/btn flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-bold tracking-wide bg-[#003B32] text-white hover:bg-[#075548] active:scale-95 transition-all duration-200"
                    >
                      <span>Write Mail</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={2} />
                    </a>
                  </div>
                </div>

                {/* Prominent WhatsApp Card */}
                <a
                  href="https://wa.me/917622033987?text=Hi%20Sameer,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#003B32]/10 hover:border-[#059669]/45 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-[#059669] text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.72 14.83 12.16 15.88C12.74 16.13 13.19 16.28 13.54 16.39C14.12 16.57 14.65 16.55 15.07 16.49C15.54 16.42 16.51 15.9 16.71 15.33C16.92 14.76 16.92 14.27 16.86 14.17C16.8 14.07 16.64 14.01 16.4 13.89C16.16 13.77 14.98 13.19 14.76 13.11C14.54 13.03 14.38 12.99 14.22 13.23C14.06 13.48 13.6 14.01 13.46 14.17C13.32 14.33 13.18 14.35 12.94 14.23C12.7 14.11 11.93 13.86 11.01 13.04C10.3 12.4 9.81 11.62 9.68 11.38C9.54 11.14 9.66 11.01 9.78 10.89C9.89 10.78 10.03 10.6 10.15 10.46C10.27 10.32 10.31 10.22 10.39 10.06C10.47 9.9 10.43 9.76 10.37 9.64C10.31 9.52 9.85 8.39 9.66 7.92C9.47 7.47 9.28 7.53 9.14 7.52C9 7.52 8.84 7.52 8.68 7.52L8.53 7.33Z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-md text-sm font-bold text-[#003B32]">
                        WhatsApp Chat
                      </p>
                      <p className="font-mono text-xs sm:text-sm font-medium text-[#647873] truncate">
                        +91 76220 33987
                      </p>
                    </div>
                  </div>

                  <div className="font-label-md flex items-center gap-1.5 bg-[#003B32] text-white px-4 py-2 rounded-full text-xs font-bold tracking-wide group-hover:bg-[#059669] transition-colors flex-shrink-0">
                    <span>Chat</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                  </div>
                </a>

                {/* Professional Networks */}
                <div className="pt-1">
                  <div className="flex items-center justify-between mb-2.5 px-1">
                    <span className="font-label-caps text-[10px] font-bold text-[#647873] uppercase tracking-widest">
                      Professional Networks
                    </span>
                    <span className="font-label-caps text-[10px] font-bold text-[#075548] uppercase tracking-wider">
                      Connect Directly
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* GitHub Card */}
                    <a
                      href="https://github.com/SameerShaikh-7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl p-4 border border-[#003B32]/10 hover:border-[#003B32]/30 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#003B32] text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="font-label-md text-sm font-bold text-[#003B32]">GitHub</p>
                          <p className="font-mono text-xs text-[#647873] truncate">
                            SameerShaikh-7
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#647873] group-hover:text-[#003B32] flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                    </a>

                    {/* LinkedIn Card */}
                    <a
                      href="https://linkedin.com/in/sameer-shaikh76220"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl p-4 border border-[#003B32]/10 hover:border-[#003B32]/30 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 1 0 0-3.36 1.68 1.68 0 0 0 0 3.36m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="font-label-md text-sm font-bold text-[#003B32]">LinkedIn</p>
                          <p className="font-body-sm text-xs text-[#647873] truncate">
                            Sameer Shaikh
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#647873] group-hover:text-[#0A66C2] flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
