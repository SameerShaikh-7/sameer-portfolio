const MILESTONES = [
  {
    step: "01",
    period: "2025 — PRESENT",
    title: "BCA (Bachelor of Computer Applications)",
    description:
      "Commenced formal academic journey in computer science, diving deep into data structures, algorithms, object-oriented paradigms, C, and foundational systems.",
  },
  {
    step: "02",
    period: "2026 — SKILL BUILDING",
    title: "Modern Web Engineering",
    description:
      "Mastering the React ecosystem, modern TypeScript, Tailwind design systems, component state paradigms, and performance optimization techniques.",
  },
  {
    step: "03",
    period: "PRESENT — ACTIVE SHIPPING",
    title: "Practical Projects & Application Development",
    description:
      "Engineering full-stack web products, expanding backend architectures with Node.js and Express, contributing to open-source software, and solving real user problems.",
  },
];

export default function MyJourney() {
  return (
    <section
      id="journey"
      className="w-full py-space-2xl md:py-space-3xl bg-[#d5fcf5]/45"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Heading */}
        <div className="mb-10 md:mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span className="font-label-caps text-label-caps text-[#36675b] tracking-[0.14em] uppercase font-bold">
              BACKGROUND
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-[#002923] tracking-tight mt-1.5">
            My Journey
          </h2>
          <p className="font-body-md text-body-md text-[#404846] mt-2 leading-relaxed">
            A continuous journey of learning, building, and growing.
          </p>
        </div>

        {/* Single-Sided Vertical Timeline */}
        <div className="max-w-3xl space-y-space-xl">
          {MILESTONES.map((item, idx) => {
            const isLast = idx === MILESTONES.length - 1;
            return (
              <article
                key={item.step}
                className="group flex items-stretch gap-3.5 sm:gap-6"
              >
                {/* Timeline Track: Numbered Indicator + Continuous Vertical Connector */}
                <div className="flex flex-col items-center flex-shrink-0 w-9 sm:w-11">
                  <div className="relative z-10 mt-1.5 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#002923] text-white border border-[#0b4039]/30 ring-4 ring-[#e4fffa] shadow-sm flex items-center justify-center font-label-caps text-xs sm:text-[13px] font-bold tracking-wider transition-all duration-300 group-hover:bg-[#0b4039] group-hover:ring-[#cff6ef] group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none">
                    {item.step}
                  </div>
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="w-[2px] flex-1 bg-gradient-to-b from-[#059669]/60 via-[#36675b]/45 to-[#059669]/55 -mb-[calc(2.5rem+0.375rem)]"
                    />
                  )}
                </div>

                {/* Timeline Card */}
                <div className="relative flex-1 min-w-0 overflow-hidden bg-[#ffffff] border border-[#c0c8c5]/70 group-hover:border-[#059669]/40 rounded-2xl p-4 sm:p-7 shadow-[0_2px_12px_rgba(0,41,35,0.04)] group-hover:shadow-[0_12px_28px_-10px_rgba(0,41,35,0.12)] group-hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none">
                  {/* Thin Emerald Left Accent */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-gradient-to-b from-[#059669] to-[#36675b]/60 opacity-75 group-hover:opacity-100 transition-opacity duration-300 motion-reduce:transition-none"
                  />

                  <span className="inline-block font-label-caps text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#36675b]">
                    {item.period}
                  </span>

                  <h3 className="font-headline-sm text-lg sm:text-[21px] font-semibold text-[#002923] mt-1.5 mb-2.5 leading-snug">
                    {item.title}
                  </h3>

                  <p className="font-body-md text-[14.5px] sm:text-base text-[#404846] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
