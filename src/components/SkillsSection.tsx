import { SKILL_PILLARS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-32">
      <span className="section-subtitle">Capabilities</span>
      <h2 className="section-title mt-4">Infrastructure, delivery, and operations.</h2>
      <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-400 leading-relaxed">
        A practical toolkit for building secure cloud environments, automating delivery
        pipelines, and engineering the backend services underneath.
      </p>

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {SKILL_PILLARS.map((pillar) => (
          <div
            key={pillar.index}
            className="border border-white/10 rounded-2xl p-5 md:p-7 bg-white/[0.02]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[10px] text-primary font-bold uppercase tracking-[0.2em] mb-2">
                  {pillar.index}
                </p>
                <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
              </div>
              <span className="text-xs font-mono text-slate-600">{pillar.badge}</span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              {pillar.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {pillar.skills.map((skill) => (
                <div
                  key={skill.name}
                  role="button"
                  aria-label={`${skill.name} skill`}
                  tabIndex={0}
                  className="relative p-4 border rounded-lg flex flex-col items-center gap-3 transition-all group overflow-hidden bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-primary/40 focus-visible:bg-white/[0.06] focus-visible:border-primary/40"
                >
                  <div
                    className="absolute inset-0 blur-2xl transition-opacity duration-700 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    style={{ backgroundColor: `${skill.glow}18` }}
                  />
                  <div className="relative w-9 h-9 flex items-center justify-center transition-all duration-700 z-10 grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      width={36}
                      height={36}
                      loading="lazy"
                      className="object-contain w-9 h-9"
                    />
                  </div>
                  <span className="relative text-xs font-semibold transition-colors duration-700 z-10 text-slate-400 group-hover:text-white group-focus-visible:text-white text-center">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
