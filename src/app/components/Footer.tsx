import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] border-t border-blue-500/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-20">
          {/* Logo */}
          <Link href="/" className="mb-12 group">
            <div className="relative w-64 h-16">
              <Image 
                src="/logo-full.png" 
                alt="FaridUK Logo" 
                fill 
                className="object-contain"
              />
            </div>
          </Link>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-5xl text-center md:text-left">
            <div className="flex flex-col gap-6">
              <h4 className="text-amber-500 font-black uppercase text-xs tracking-[0.3em]">Navigation</h4>
              <ul className="flex flex-col gap-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="#brands" className="hover:text-white transition-colors">Elite Brands</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors">Our Process</Link></li>
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="text-amber-500 font-black uppercase text-xs tracking-[0.3em]">Legal</h4>
              <ul className="flex flex-col gap-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="text-amber-500 font-black uppercase text-xs tracking-[0.3em]">Resources</h4>
              <ul className="flex flex-col gap-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                <li><Link href="https://www.begambleaware.org" target="_blank" className="hover:text-white transition-colors">Gamble Aware</Link></li>
                <li><Link href="https://www.gamstop.co.uk" target="_blank" className="hover:text-white transition-colors">GamStop</Link></li>
                <li><Link href="https://www.gamcare.org.uk" target="_blank" className="hover:text-white transition-colors">GamCare</Link></li>
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <h4 className="text-amber-500 font-black uppercase text-xs tracking-[0.3em]">Contact</h4>
              <ul className="flex flex-col gap-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                <li><Link href="mailto:contact@fariduk.com" className="hover:text-white transition-colors">Support Email</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Twitter / X</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col items-center text-center">
          <p className="text-[10px] md:text-xs text-slate-500 max-w-4xl mb-12 leading-relaxed font-medium uppercase tracking-widest">
            FaridUK.com is an independent review platform. We receive advertising compensation from the companies featured on this site. This may influence the positioning and order of brands. Our reviews are based on objective criteria including licensing, security, and player experience. We are not a gambling operator. Please gamble responsibly.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mb-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="w-12 h-12 border-2 border-slate-500 rounded-full flex items-center justify-center font-black text-sm text-slate-500">18+</div>
            
            <Link href="https://www.begambleaware.org" target="_blank" className="relative w-32 h-8">
              <Image src="/begambleaware.svg" alt="BeGambleAware" fill className="object-contain" />
            </Link>

            <Link href="https://www.gamstop.co.uk" target="_blank" className="relative w-24 h-10">
              <Image src="/gamestop.png" alt="GamStop" fill className="object-contain" />
            </Link>

            <Link href="https://www.gamcare.org.uk" target="_blank" className="relative w-24 h-10">
              <Image src="/gamcare.png" alt="GamCare" fill className="object-contain" />
            </Link>

          </div>

          <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">
            © {year} FARIDUK.COM | THE GOLD STANDARD IN REVIEWS
          </div>
        </div>
      </div>
    </footer>
  );
}
