"use client";

import { useState, FormEvent } from "react";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || `Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-32">
      <div className="relative bg-slate-950/45 p-5 md:p-14 rounded-2xl border border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-20 items-center">
          <div className="space-y-6 md:space-y-10">
            <span className="section-subtitle">Contact</span>
            <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight leading-none">
              Let&apos;s build <br />
              <span className="text-primary">something reliable.</span>
            </h2>
            <p className="text-base md:text-xl text-slate-300 font-medium max-w-md">
              I&apos;m open to conversations about cloud infrastructure, platform engineering, and
              Junior DevOps Engineer opportunities.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex text-sm font-semibold text-primary hover:text-white transition-colors border-b border-primary/40 hover:border-white pb-1"
            >
              {PROFILE.email}
            </a>

            <div className="flex gap-4 flex-wrap">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
                className="p-5 glass-morphism rounded-full border-white/5 text-slate-500 hover:text-white hover:border-primary/40 transition-all duration-700"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub Profile"
                className="p-5 glass-morphism rounded-full border-white/5 text-slate-500 hover:text-white hover:border-primary/40 transition-all duration-700"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) Profile"
                title="X (Twitter) Profile"
                className="p-5 glass-morphism rounded-full border-white/5 text-slate-500 hover:text-white hover:border-primary/40 transition-all duration-700"
              >
                <XIcon className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                title="Send Email"
                className="p-5 glass-morphism rounded-full border-white/5 text-slate-500 hover:text-white hover:border-primary/40 transition-all duration-700"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 block">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-5 py-3 md:px-6 md:py-4 outline-none focus:border-primary/60 transition-all text-slate-200"
                  placeholder="John Doe"
                  name="name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-5 py-3 md:px-6 md:py-4 outline-none focus:border-primary/60 transition-all text-slate-200"
                  placeholder="john@example.com"
                  name="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 block">
                Subject
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-5 py-3 md:px-6 md:py-4 outline-none focus:border-primary/60 transition-all text-slate-200"
                placeholder="Project Discussion"
                name="subject"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1 block">
                Message
              </label>
              <textarea
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 md:p-5 h-32 md:h-40 outline-none focus:border-primary/60 transition-all text-slate-200"
                placeholder="How can I help you?"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-slate-950 font-bold uppercase tracking-[0.25em] text-xs rounded-lg hover:bg-white transition-all duration-300"
            >
              Send message
            </button>

            {sent && (
              <p className="text-xs font-mono text-primary text-center">
                Opening your email client to send message to {PROFILE.email}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
