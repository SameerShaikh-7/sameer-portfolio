import { LayoutGrid, Server, Terminal } from "lucide-react";

export default function Capabilities() {
  return (
    <section className="w-full py-space-2xl md:py-space-3xl">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl gap-space-sm">
          <div>
            <span className="font-label-caps text-label-caps text-[#075548] tracking-widest uppercase">CAPABILITIES</span>
            <h2 className="font-headline-lg text-headline-lg text-[#003B32] tracking-tight mt-1">Tech Stack &amp; Toolkit</h2>
          </div>
          <p className="font-body-md text-body-md text-[#647873] max-w-md">
            A balanced arsenal spanning modern frontend rendering, performant APIs, and foundational systems.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {/* Frontend Card */}
          <div className="bg-white p-space-xl rounded-2xl shadow-sm border border-[#003B32]/5 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#DDF5EC] text-[#003B32] flex items-center justify-center mb-space-md">
                <LayoutGrid className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-[#003B32] mb-space-xs">Frontend Architecture</h3>
              <p className="font-body-sm text-body-sm text-[#647873] mb-space-lg">
                Crafting reactive, responsive, and pixel-exact web interfaces with seamless user feedback.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-space-xs">
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">HTML5 / CSS3</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">JavaScript (ES6+)</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">TypeScript</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">React.js</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Tailwind CSS</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Bootstrap</span>
            </div>
          </div>
          {/* Backend & Runtime Card */}
          <div className="bg-white p-space-xl rounded-2xl shadow-sm border border-[#003B32]/5 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#DDF5EC] text-[#003B32] flex items-center justify-center mb-space-md">
                <Server className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-[#003B32] mb-space-xs">Backend &amp; Runtime</h3>
              <p className="font-body-sm text-body-sm text-[#647873] mb-space-lg">
                Designing scalable servers, clean API contracts, and robust data persistence layers.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-space-xs">
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Node.js</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Express.js</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">REST APIs</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">JSON Web Tokens</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">MongoDB</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Mongoose</span>
            </div>
          </div>
          {/* Tools & Foundations Card */}
          <div className="bg-white p-space-xl rounded-2xl shadow-sm border border-[#003B32]/5 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#DDF5EC] text-[#003B32] flex items-center justify-center mb-space-md">
                <Terminal className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-[#003B32] mb-space-xs">Tools &amp; Foundations</h3>
              <p className="font-body-sm text-body-sm text-[#647873] mb-space-lg">
                Core computer science knowledge paired with modern automated workflow tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-space-xs">
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Git / GitHub</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">VS Code</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Postman</span>
              <span className="px-3 py-1 bg-[#DDF5EC] rounded-full font-label-caps text-label-caps text-[#163D36] font-semibold">Vite</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}