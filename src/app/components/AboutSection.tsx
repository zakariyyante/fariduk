import { CheckCircle2, ShieldAlert, Info, Star } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-slate-950/50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <Star className="text-amber-500 fill-amber-500" size={20} />
            <span className="text-amber-500 font-black uppercase tracking-[0.3em] text-sm">Expert Analysis</span>
            <Star className="text-amber-500 fill-amber-500" size={20} />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
            HOW WE <span className="gold-text">RATE & REVIEW</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium">
            Our multi-step verification process ensures every casino listed meets the highest standards of safety, fairness, and player satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Why Our Reviews Stand Out */}
          <div className="casino-card-bg rounded-[2.5rem] p-10 md:p-12 relative group">
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <Info size={160} />
            </div>
            <h3 className="text-3xl font-black mb-8 flex items-center gap-4 silver-text">
              <CheckCircle2 className="text-blue-500" size={32} />
              THE FARIDUK STANDARD
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Official License Verification",
                "RNG Fairness Audits",
                "SSL Encryption Check",
                "Bonus Transparency",
                "Withdrawal Speed Tests",
                "Mobile App UX Review"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-300 font-bold group/item">
                  <span className="w-2 h-2 rounded-full bg-amber-500 group-hover/item:scale-150 transition-transform" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Gambling */}
          <div className="casino-card-bg rounded-[2.5rem] p-10 md:p-12 border-red-500/10 hover:border-red-500/30">
            <h3 className="text-3xl font-black mb-8 flex items-center gap-4 text-red-500">
              <ShieldAlert size={32} />
              PLAY RESPONSIBLY
            </h3>
            <p className="text-slate-400 mb-8 text-lg leading-relaxed font-medium">
              At FaridUK, player safety is our priority. We only promote licensed operators who provide robust tools for responsible gambling.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link 
                href="https://www.begambleaware.org" 
                target="_blank"
                className="flex flex-col p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
              >
                <span className="font-black text-white mb-1">BeGambleAware</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-blue-400">Visit Site →</span>
              </Link>
              <Link 
                href="https://www.gamstop.co.uk" 
                target="_blank"
                className="flex flex-col p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
              >
                <span className="font-black text-white mb-1">GamStop</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-blue-400">Visit Site →</span>
              </Link>
            </div>
            <div className="mt-6 p-6 rounded-2xl bg-red-500/5 border border-red-500/20 text-center">
              <p className="text-red-400 font-black text-sm uppercase tracking-widest mb-1">National Helpline</p>
              <p className="text-2xl font-black text-white tracking-tighter">0808 8020 133</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
