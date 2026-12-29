import { ABOUT_STATS, EDUCATION_AND_CERT, PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5">
          <span className="section-subtitle">About me</span>
          <h2 className="section-title mt-4">
            Building systems <br /> people can trust.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-8 text-base md:text-xl text-slate-400 font-medium leading-relaxed">
          <p>
            I&apos;m <span className="text-white">{PROFILE.name}</span>, a Java backend developer
            moving into DevOps and cloud infrastructure. With experience building Java and Spring
            Boot applications at <span className="text-white">Niall Services</span>, I understand
            how backend systems are built, deployed, automated, and scaled.
          </p>
          <p>
            What I bring to a DevOps team: because of my{" "}
            <span className="text-primary italic">backend engineering background</span>, I
            understand the applications running on the infrastructure—not just the scripts around
            them. I provision modular AWS environments with Terraform, containerize services with
            Docker, and automate delivery with GitHub Actions and Jenkins.
          </p>

          <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8 border-t border-white/10">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label}>
                <h4 className="text-2xl md:text-3xl font-black text-white italic tracking-tighter whitespace-nowrap">
                  {stat.value}
                </h4>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 grid gap-4 sm:grid-cols-3 border-t border-white/10">
            {EDUCATION_AND_CERT.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-white/[0.02] p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  {item.period}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs text-slate-400">{item.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
