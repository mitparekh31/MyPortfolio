"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { HERO_STACK, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [activeStack, setActiveStack] = useState<string | null>(null);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden">
      <div className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[10%] -left-[5%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="container max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-24 items-center">
        {/* Left column */}
        <div className="order-2 lg:order-1 space-y-8">
          <div className="inline-flex items-center gap-3 border-l-2 border-primary pl-3">
            <span className="text-xs font-bold text-primary uppercase tracking-[0.18em]">
              {PROFILE.role}
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-semibold tracking-[-0.06em] text-white leading-[0.88]">
              Infrastructure <br />
              <span className="text-primary">that ships.</span>
            </h1>
            <p className="text-base md:text-xl text-slate-300 font-medium max-w-xl leading-relaxed">
              I build automated AWS environments, containerized microservices, and CI/CD pipelines
              backed by Java &amp; Spring Boot engineering, helping teams move from manual setups
              to reliable releases.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:gap-4">
            <a
              href="#projects"
              className="px-5 py-3 text-sm md:px-7 md:py-4 md:text-base bg-primary text-slate-950 font-bold rounded-lg hover:bg-white transition-all duration-300 flex items-center gap-2 group whitespace-nowrap"
            >
              View Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="px-5 py-3 text-sm md:px-7 md:py-4 md:text-base border border-white/20 rounded-lg font-bold hover:bg-white/10 transition-all flex items-center gap-2 group whitespace-nowrap text-white"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-7 border-t border-white/10">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              Works with
            </p>
            <div className="flex items-center gap-3">
              {HERO_STACK.map((tool) => {
                const isSelected = activeStack === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setActiveStack(isSelected ? null : tool.name)}
                    aria-label={`${tool.name} preferred stack`}
                    aria-pressed={isSelected}
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-all duration-500 ${
                      isSelected
                        ? "border-primary/50 bg-white/10 opacity-100 grayscale-0"
                        : "border-transparent opacity-70 grayscale hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      width={tool.name === "AWS" ? 38 : 24}
                      height={tool.name === "AWS" ? 38 : 24}
                      className={`object-contain ${tool.name === "AWS" ? "w-9 h-9" : "w-6 h-6"}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Profile photo + floating System Pulse pill */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div
            className="relative group z-[10000] cursor-pointer"
            role="button"
            aria-pressed="false"
            aria-label="Profile photo"
            tabIndex={0}
          >
            <div className="absolute inset-8 bg-primary/20 rounded-full transition-all duration-1000 -z-10 blur-[70px] group-hover:blur-[90px]" />
            <div className="relative w-72 h-80 md:w-[26rem] md:h-[34rem] rounded-[2rem] overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
              <Image
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                fill
                priority
                sizes="(max-width: 768px) 288px, 416px"
                className="object-cover object-top transition-transform duration-[1500ms] ease-in-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 glass-morphism p-3 md:p-4 rounded-xl shadow-xl border-white/10 flex items-center gap-2 md:gap-3">
              <div className="relative flex h-2 w-2 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-primary" />
              </div>
              <div>
                <p className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-0.5 md:mb-1">
                  System Pulse
                </p>
                <p className="text-xs md:text-base font-black text-white italic tracking-tight leading-none whitespace-nowrap">
                  {activeStack ? `${activeStack} Ready` : "Open to DevOps"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
