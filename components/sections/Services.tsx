import { ArrowUpRight, Code2, Globe, Layers, Server } from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Building robust, responsive websites and scalable web applications from scratch, prioritizing maintainability and accessibility.",
    icon: Globe,
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Crafting rich, animated, and lightning-fast client interfaces with state-of-the-art component systems and lightweight architectures.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Backend & API Development",
    description:
      "Building robust server-side logic, secure RESTful APIs, and efficient database architectures using Node.js, Express, and MongoDB.",
    icon: Server,
  },
  {
    number: "04",
    title: "Full Stack Integration",
    description:
      "Seamlessly bridging frontend interfaces with structured Node.js backends, secure APIs, and responsive database interactions.",
    icon: Layers,
  },
];

export default function Services() {
  return (
    <section
      className="w-full py-space-2xl md:py-space-3xl bg-[#DDF5EC]/40"
      id="services"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        {/* Section Header */}
        <div className="mb-10 md:mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span className="font-label-caps text-label-caps text-[#075548] tracking-[0.14em] uppercase font-bold">
              SPECIALIZATIONS
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-[#003B32] tracking-tight mt-1.5">
            What I Do
          </h2>
        </div>

        {/* 2-Column Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-space-lg">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group bg-gradient-to-br from-white via-white to-[#EFFBF7]/75 p-6 sm:p-8 rounded-2xl border border-[#003B32]/10 hover:border-[#059669]/35 shadow-[0_2px_12px_rgba(0,59,50,0.04)] hover:shadow-[0_12px_28px_-10px_rgba(0,59,50,0.12)] hover:-translate-y-1 flex flex-col justify-between transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <div>
                  {/* Top Row: Icon + Number & Arrow */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#DDF5EC]/80 border border-[#003B32]/10 text-[#003B32] flex items-center justify-center group-hover:bg-[#003B32] group-hover:text-white group-hover:border-[#003B32] transition-colors duration-300 motion-reduce:transition-none">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-display-hero text-base sm:text-lg font-bold text-[#075548]/80 group-hover:text-[#003B32] transition-colors duration-300 motion-reduce:transition-none">
                        {service.number}
                      </span>
                      <ArrowUpRight
                        className="w-5 h-5 text-[#647873] group-hover:text-[#059669] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-headline-md text-xl sm:text-[22px] text-[#003B32] mb-2.5 font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="font-body-md text-[15px] sm:text-base text-[#163D36]/85 leading-relaxed max-w-prose">
                    {service.description}
                  </p>
                </div>

                {/* Subtle Bottom Accent Bar */}
                <div className="mt-6 pt-4 border-t border-[#003B32]/6">
                  <div className="h-[2px] w-10 rounded-full bg-[#059669]/40 group-hover:w-16 group-hover:bg-[#059669] transition-all duration-300 motion-reduce:transition-none" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
