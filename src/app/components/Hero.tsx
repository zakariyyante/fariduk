import { ShieldCheck, Zap, CreditCard, Trophy } from "lucide-react";

export default function Hero() {
  const year = new Date().getFullYear();

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/10 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/5 border border-blue-500/20 text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-8 animate-pulse">
          <Trophy size={16} className="text-amber-500" />
          UK&apos;s Elite Casino Review Portal {year}
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
          <span className="silver-text">FIND THE BEST</span><br />
          <span className="gold-text">UK CASINO</span><br />
          <span className="silver-text">EXPERIENCE</span>
        </h1>

        <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
          Unlock exclusive <span className="text-amber-500 font-bold">VIP bonuses</span>, lightning-fast payouts, and 100% secure gaming environments verified by our experts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/30 transition-all group">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShieldCheck className="text-blue-500" size={32} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest text-slate-300">Fully Licensed</span>
          </div>
          <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/30 transition-all group">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="text-amber-500" size={32} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest text-slate-300">Expert Verified</span>
          </div>
          <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/30 transition-all group">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CreditCard className="text-emerald-500" size={32} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest text-slate-300">Instant Payouts</span>
          </div>
        </div>
      </div>
    </section>
  );
}
