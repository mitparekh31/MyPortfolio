import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-20 bg-background/50">
      <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
        <span className="text-2xl font-black italic tracking-tighter text-white">
          {PROFILE.brand}.
        </span>
        <p className="text-slate-600 font-bold text-sm tracking-widest uppercase italic">
          Built with passion for DevOps &amp; Automation // &copy;2026
        </p>
      </div>
    </footer>
  );
}
