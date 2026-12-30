import { ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <span className="section-subtitle">Projects</span>
          <h2 className="section-title">Featured Projects.</h2>
          <p className="max-w-2xl text-base md:text-lg text-slate-400 leading-relaxed">
            Selected work across cloud infrastructure, containerized microservices, and automated
            CI/CD delivery.
          </p>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex px-5 py-3 rounded-lg border border-white/15 hover:bg-white/10 transition-all items-center gap-2 text-sm font-semibold text-slate-300"
        >
          Explore All
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <div
            key={project.number}
            className="group glass-morphism p-3 md:p-4 rounded-2xl border-white/10 transition-all duration-500 overflow-hidden relative hover:border-primary/50"
          >
            {/* 16:9 Architecture Preview Card */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-5 bg-slate-950/90 border border-white/10 flex items-center justify-center p-4">
              <div className="w-full space-y-2.5 font-mono text-[10px] text-slate-300 transition-transform duration-700 group-hover:scale-[1.03]">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-sky-400/15 border border-sky-400/30 px-2 py-1 text-sky-300">
                    {project.architecture.topLeft}
                  </span>
                  <span className="text-slate-600">→</span>
                  <span className="rounded bg-emerald-400/10 border border-emerald-400/30 px-2 py-1 text-emerald-300">
                    {project.architecture.topRight}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded border border-white/10 bg-white/[0.03] px-2 py-1.5 text-center">
                    {project.architecture.boxes[0]}
                  </div>
                  <div className="rounded border border-white/10 bg-white/[0.03] px-2 py-1.5 text-center">
                    {project.architecture.boxes[1]}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10 text-[9px] text-slate-400">
                  <span>{project.architecture.footerLeft}</span>
                  <span className="text-primary">{project.architecture.footerRight}</span>
                </div>
              </div>

              <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-slate-950/75 border border-white/15 text-[10px] font-mono text-primary z-20">
                {project.number}
              </span>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository`}
                className="absolute top-3 right-3 p-3 bg-slate-950/75 border border-white/15 rounded-lg transition-all duration-300 hover:bg-primary hover:text-slate-950 hover:border-primary text-white z-20 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:translate-y-0 focus-visible:pointer-events-auto"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-4 px-2 pb-2">
              <div className="flex justify-between items-start gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base md:text-xl font-semibold tracking-tight leading-tight transition-colors text-white group-hover:text-primary"
                >
                  {project.title}
                </a>
                {project.status && (
                  <span className="shrink-0 rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-400 font-medium line-clamp-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/5 text-[9px] font-bold text-slate-500 uppercase tracking-widest transition-all border border-white/5 group-hover:border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
