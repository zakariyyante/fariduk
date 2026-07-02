"use client";

import { useState, useEffect } from "react";
import { X, ExternalLink, Crown, Star } from "lucide-react";
import { brands } from "../data/brands";
import { track } from "@vercel/analytics";
import Image from "next/image";

interface MobilePopupProps {
  gclidValue?: string;
}

export default function MobilePopup({ gclidValue }: MobilePopupProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isMobileDevice = /Mobi|Android/i.test(navigator.userAgent);
    if (gclidValue && isMobileDevice) {
      setIsOpen(true);
    }
  }, [gclidValue]);

  if (!isOpen) return null;

  const mobileBrands = brands.filter(b => b.isMobile);

  const handleBrandClick = (brand: any) => {
    track("Brand Click", { brand: brand.name, source: "Mobile Popup" });
    const finalUrl = `${brand.url}${gclidValue}`;
    window.open(finalUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#020617] overflow-y-auto animate-in fade-in duration-500">
      <div className="min-h-screen flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#0f172a] border-b border-blue-500/20 px-6 py-5 flex justify-between items-center">
          <div className="relative w-32 h-8">
            <Image src="/logo-full.png" alt="Logo" fill className="object-contain" />
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-slate-400 hover:text-white bg-white/5 rounded-full"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 px-6 py-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-black uppercase tracking-widest mb-4">
              <Crown size={12} />
              Exclusive Mobile VIP Access
            </div>
            <h2 className="text-4xl font-black text-white mb-3 tracking-tighter">ELITE MOBILE<br /><span className="gold-text">CASINOS</span></h2>
            <p className="text-slate-400 text-sm font-medium">Verified premium offers for your device</p>
          </div>

          <div className="flex flex-col gap-6">
            {mobileBrands.map((brand) => (
              <div 
                key={brand.id}
                onClick={() => handleBrandClick(brand)}
                className="casino-card-bg rounded-3xl p-6 flex flex-col gap-5 relative overflow-hidden"
              >
                <div className="flex justify-between items-center">
                  <div className="relative w-28 h-16 bg-white/5 rounded-xl flex items-center justify-center p-3">
                    <Image src={brand.logo} alt={brand.name} fill className="object-contain p-2" />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      <Star size={12} className="fill-amber-500 text-amber-500" />
                      <span className="text-2xl font-black silver-text">{brand.rating}</span>
                    </div>
                    <div className="text-[8px] text-slate-500 font-black uppercase tracking-[0.2em]">Expert Rating</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest mb-1">Welcome Package</div>
                  <div className="text-xl font-black text-white leading-tight">{brand.bonus}</div>
                </div>

                <button className="metallic-btn w-full py-5 text-white font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2">
                  Claim Now
                  <ExternalLink size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-black/40 p-8 text-center border-t border-white/5">
          <div className="flex justify-center gap-6 mb-6 opacity-30 grayscale">
            <div className="text-[10px] font-black border-2 border-slate-500 px-3 py-1 rounded-lg text-slate-500">18+</div>
          </div>
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Please gamble responsibly. T&Cs apply to all offers.
          </p>
        </div>
      </div>
    </div>
  );
}
