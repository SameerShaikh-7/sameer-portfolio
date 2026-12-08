import Link from "next/link";
import { Armchair, ArrowUpRight, Camera, Server, Watch } from "lucide-react";

export default function SelectedWork() {
  return (
    <section className="w-full py-space-2xl md:py-space-3xl" id="work">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl gap-space-sm">
          <div>
            <span className="font-label-caps text-label-caps text-[#075548] tracking-widest uppercase">PORTFOLIO</span>
            <h2 className="font-headline-lg text-headline-lg text-[#003B32] tracking-tight mt-1">Selected Work</h2>
          </div>
          <p className="font-body-md text-body-md text-[#647873] max-w-md">
            Featured full-stack, frontend, and backend projects built with focus on architecture, utility, and polish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
          {/* Project 01: ProShots */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#003B32]/5 flex flex-col hover:shadow-md transition-all group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-[#003B32]">
              <img
                src="/projects/proshots.jpg"
                alt="ProShots — Premium Studio & Headshot Booking"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 pointer-events-none" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="font-label-caps text-label-caps text-white px-3 py-1 bg-black/70 backdrop-blur-md rounded-full shadow-sm border border-white/10">
                  01 / STUDIO &amp; BOOKING
                </span>
                <span className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#d4af37]">
                  <Camera className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
                  <span className="text-white text-xs font-serif tracking-wider italic">ProShots</span>
                  <span className="text-[#DDF5EC]/80 text-[10px] font-label-caps uppercase tracking-widest">• Premium Studio</span>
                </div>
              </div>
            </div>
            <div className="p-space-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-headline-md text-[#003B32] font-semibold mb-2">ProShots — Premium Studio &amp; Booking App</h3>
                <p className="font-body-md text-body-md text-[#647873] mb-space-md">
                  A cinematic studio and headshot booking application featuring interactive session reservations, package customization, and an editorial dark luxury UI.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-space-lg">
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Next.js</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">React</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Tailwind CSS</span>
                </div>
                <Link className="group inline-flex items-center gap-2 font-label-md text-label-md text-[#003B32] hover:text-[#059669] font-bold tracking-wide transition-colors" href="https://react-learning-lab-nine.vercel.app/">
                  <span>VIEW PROJECT</span>
                  <ArrowUpRight className="w-[18px] h-[18px] inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          {/* Project 02: The Analogy */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#003B32]/5 flex flex-col hover:shadow-md transition-all group">
            <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-[#003B32]">
              <img
                src="/projects/the-analogy-watch.jpg"
                alt="The Analogy — Curated Heritage Timepieces"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003B32]/85 via-[#003B32]/20 to-black/40 pointer-events-none" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="font-label-caps text-label-caps text-white px-3 py-1 bg-[#003B32]/85 backdrop-blur-md rounded-full shadow-sm border border-white/10">
                  02 / COMMERCE EXPERIENCE
                </span>
                <span className="w-8 h-8 rounded-full bg-[#003B32]/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                  <Watch className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                  <span className="text-white text-xs font-serif tracking-wider">THE ANALOGY</span>
                  <span className="text-[#DDF5EC]/80 text-[10px] font-label-caps uppercase tracking-widest">• Curated Timepieces</span>
                </div>
              </div>
            </div>
            <div className="p-space-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-headline-md text-[#003B32] font-semibold mb-2">The Analogy — Curated Storefront</h3>
                <p className="font-body-md text-body-md text-[#647873] mb-space-md">
                  A modern single-page product management application featuring interactive cart state management, full CRUD operations, and a luxury UI.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-space-lg">
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">React</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">TypeScript</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Tailwind CSS</span>
                </div>
                <Link className="group inline-flex items-center gap-2 font-label-md text-label-md text-[#003B32] hover:text-[#059669] font-bold tracking-wide transition-colors" href="https://theanalogy.vercel.app/">
                  <span>VIEW PROJECT</span>
                  <ArrowUpRight className="w-[18px] h-[18px] inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          {/* Project 03: StockMate-PR (Backend API) */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#003B32]/5 flex flex-col hover:shadow-md transition-all">
            <div className="h-64 sm:h-72 bg-[#003B32] p-space-lg flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <span className="font-label-caps text-label-caps text-[#DDF5EC] px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                  03 / BACKEND REST API
                </span>
                <Server className="w-5 h-5 text-[#DDF5EC]" strokeWidth={2} />
              </div>
              {/* Mock API Endpoints Preview */}
              <div className="w-full max-w-xs mx-auto bg-black/45 backdrop-blur-md border border-white/10 rounded-xl p-3.5 shadow-sm relative z-10 space-y-2 font-mono text-[11px]">
                <div className="flex items-center justify-between text-[#DDF5EC]">
                  <span><span className="px-1.5 py-0.5 rounded bg-[#059669]/25 text-[#DDF5EC] font-bold mr-1.5">POST</span>/api/auth/login</span>
                  <span className="text-[10px] text-[#059669]">200 OK</span>
                </div>
                <div className="flex items-center justify-between text-[#DDF5EC]">
                  <span><span className="px-1.5 py-0.5 rounded bg-[#075548]/60 text-[#DDF5EC] font-bold mr-1.5">GET</span>/api/products</span>
                  <span className="text-[10px] text-[#059669]">JWT Auth</span>
                </div>
                <div className="flex items-center justify-between text-[#DDF5EC]">
                  <span><span className="px-1.5 py-0.5 rounded bg-white/15 text-white font-bold mr-1.5">PUT</span>/api/products/:id</span>
                  <span className="text-[10px] text-[#DDF5EC]/70">MongoDB</span>
                </div>
              </div>
              <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#059669]/25 blur-2xl"></div>
            </div>
            <div className="p-space-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-headline-md text-[#003B32] font-semibold mb-2">StockMate — Inventory &amp; Auth API</h3>
                <p className="font-body-md text-body-md text-[#647873] mb-space-md">
                  Scalable Node.js &amp; Express REST API with MVC architecture, MongoDB persistence, Bcrypt password hashing, and JWT-protected inventory routes.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-space-lg">
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Node.js</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Express.js</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">MongoDB</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">JWT</span>
                </div>
                <Link className="group inline-flex items-center gap-2 font-label-md text-label-md text-[#003B32] hover:text-[#059669] font-bold tracking-wide transition-colors" href="https://github.com/SameerShaikh-7/Node-Core-Hub/tree/main/Projects/StockMate-PR">
                  <span>VIEW CODE</span>
                  <ArrowUpRight className="w-[18px] h-[18px] inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

          {/* Project 04: Campus Seat Finder */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#003B32]/5 flex flex-col hover:shadow-md transition-all">
            <div className="h-64 sm:h-72 bg-[#DDF5EC] p-space-lg flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <span className="font-label-caps text-label-caps text-[#003B32] px-3 py-1 bg-white rounded-full shadow-sm">
                  04 / BOOKING SYSTEM
                </span>
                <Armchair className="w-5 h-5 text-[#003B32]" strokeWidth={2} />
              </div>
              {/* Mock Seat Grid Preview */}
              <div className="w-full max-w-xs mx-auto bg-white/95 backdrop-blur rounded-xl p-4 shadow-sm relative z-10">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-label-md text-xs text-[#003B32] font-bold">Library Floor A</span>
                  <span className="font-label-caps text-[10px] font-bold text-[#075548] bg-[#DDF5EC] px-2 py-0.5 rounded-full">18 Available</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  <div className="h-5 rounded bg-[#059669]" title="Booked" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#059669]" title="Booked" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#059669]" title="Booked" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#059669]" title="Booked" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                  <div className="h-5 rounded bg-[#059669]" title="Booked" />
                  <div className="h-5 rounded bg-[#DDF5EC]" title="Open" />
                </div>
              </div>
              <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-[#059669]/15 blur-2xl"></div>
            </div>
            <div className="p-space-xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-headline-md text-headline-md text-[#003B32] font-semibold mb-2">Campus Seat Finder</h3>
                <p className="font-body-md text-body-md text-[#647873] mb-space-md">
                  Modular React &amp; TypeScript seat reservation dashboard featuring interactive seat grids, live occupancy stats, and booking management.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-space-lg">
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">React</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">TypeScript</span>
                  <span className="font-label-caps text-label-caps px-3 py-1 bg-[#DDF5EC] text-[#003B32] font-bold rounded-full">Axios</span>
                </div>
                <Link className="group inline-flex items-center gap-2 font-label-md text-label-md text-[#003B32] hover:text-[#059669] font-bold tracking-wide transition-colors" href="https://github.com/SameerShaikh-7/React-Learning-lab/tree/main/PRACTICE-PROJECTS/Campus-Seat-Finder">
                  <span>VIEW CODE</span>
                  <ArrowUpRight className="w-[18px] h-[18px] inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
