"use client";

import Image from "next/image";
import { Star, ExternalLink, Trophy, Crown, ShieldCheck, Zap } from "lucide-react";
import { track } from "@vercel/analytics";
import { Brand } from "../data/brands";

interface BrandCardProps {
  brand: Brand;
  gclidValue?: string;
  rank?: number;
}

export default function BrandCard({ brand, gclidValue, rank }: BrandCardProps) {
  const buildUrl = (url: string, gclid?: string) => {
    if (!gclid) return url;
    return `${url}${gclid}`;
  };

  const handleCardClick = () => {
    track("Brand Click", { brand: brand.name });
    if (typeof window !== "undefined" && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
    window.open(buildUrl(brand.url, gclidValue), "_blank", "noopener,noreferrer");
  };

  const getRankBadge = (rank?: number) => {
    if (brand.badgeText) {
      return { 
        color: brand.badgeColor || "from-amber-400 to-amber-600", 
        text: brand.badgeText, 
        icon: <Crown size={14} />,
        isCustom: true 
      };
    }
    if (rank === 1) return { color: "from-amber-400 to-amber-600", text: "Elite Choice", icon: <Crown size={14} /> };
    if (rank === 2) return { color: "from-slate-300 to-slate-500", text: "Top Rated", icon: <Trophy size={14} /> };
    if (rank === 3) return { color: "from-amber-700 to-amber-900", text: "Recommended", icon: <Trophy size={14} /> };
    return null;
  };

  const badge = getRankBadge(rank);

  return (
    <div 
      onClick={handleCardClick}
      className="group relative casino-card-bg rounded-[2rem] p-8 cursor-pointer flex flex-col lg:flex-row gap-8 items-center overflow-hidden shadow-2xl"
    >
      {/* Corner Accents */}
      <div className="corner-accent corner-tl" />
      <div className="corner-accent corner-tr" />
      <div className="corner-accent corner-bl" />
      <div className="corner-accent corner-br" />

      {/* Rank/Custom Badge */}
      {badge && (
        <div className={`absolute top-0 left-0 ${badge.isCustom ? badge.color : `bg-gradient-to-r ${badge.color}`} text-white text-[10px] font-black uppercase px-5 py-2 rounded-br-[1.5rem] flex items-center gap-2 z-10 shadow-lg`}>
          {badge.icon}
          {badge.text}
        </div>
      )}

      {/* Left Column: Logo + Rating */}
      <div className="flex flex-col items-center gap-6 w-full lg:w-1/4">
        <div className="relative w-40 h-24 bg-white/5 rounded-2xl p-4 flex items-center justify-center group-hover:bg-white/10 transition-all duration-500 border border-white/5 group-hover:border-blue-500/20">
          <Image src={brand.logo} alt={brand.name} fill className="object-contain p-4 filter group-hover:brightness-110 transition-all" />
        </div>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={i < Math.floor(brand.rating / 2) ? "fill-amber-500 text-amber-500" : "text-slate-700"} 
              />
            ))}
          </div>
          <div className="text-4xl font-black silver-text">{brand.rating.toFixed(1)}</div>
          <div className="text-[10px] text-slate-500 uppercase font-black tracking-[0.3em] mt-1">{brand.votes} VERIFIED VOTES</div>
        </div>
      </div>

      {/* Middle Column: Bonus Info */}
      <div className="flex-1 text-center lg:text-left">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-3">
          Exclusive VIP Offer
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-2 group-hover:blue-glow-text transition-all">
          {brand.bonus}
        </h3>
        <p className="text-slate-400 text-sm font-medium mb-4 leading-relaxed">
          {brand.description}
        </p>
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-blue-500" /> Secure</span>
          <span className="flex items-center gap-1.5"><Zap size={14} className="text-amber-500" /> Fast Payout</span>
        </div>
      </div>

      {/* Right Column: CTA */}
      <div className="w-full lg:w-auto flex flex-col items-center gap-3">
        <button className="metallic-btn w-full lg:w-auto px-12 py-5 text-white font-black uppercase tracking-[0.15em] rounded-2xl flex items-center justify-center gap-3 group-hover:scale-105 transition-all">
          Claim Now
          <ExternalLink size={20} />
        </button>
        <p className="text-[10px] text-slate-500 font-bold">18+ | T&Cs Apply | New Players</p>
      </div>
    </div>
  );
}
