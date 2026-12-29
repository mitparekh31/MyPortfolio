import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-32">
      <span className="section-subtitle">Experience</span>
      <h2 className="section-title mt-4">Where I contribute.</h2>

      <div className="mt-16 max-w-5xl mx-auto">
        <div className="relative border-l border-primary/40 pl-6 md:pl-10 ml-2 md:ml-4">
          <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_18px_rgba(125,211,252,0.8)]" />

          <div className="flex flex-col md:flex-row justify-between items-start gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary border border-primary/30 px-2.5 py-1 rounded-md">
                  {EXPERIENCE.type}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {EXPERIENCE.period}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                {EXPERIENCE.role}
              </h3>
              <p className="text-slate-400 font-semibold tracking-wide text-sm mt-2">
                {EXPERIENCE.company}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
              {EXPERIENCE.badges.map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-md border border-primary/20 uppercase tracking-widest"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium max-w-3xl">
              {EXPERIENCE.summary}
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-5">
                Core focus areas
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {EXPERIENCE.focusAreas.map((area) => (
                  <div
                    key={area.num}
                    className="flex gap-3 items-start text-slate-300 bg-white/[0.03] border border-white/10 rounded-lg p-4"
                  >
                    <span className="text-primary font-mono text-xs mt-1">{area.num}</span>
                    <div className="space-y-1">
                      <h4 className="text-sm md:text-base font-semibold text-white">
                        {area.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-400">
                        {area.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
