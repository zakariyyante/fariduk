import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function ComplianceBar() {
  return (
    <div className="bg-black border-b border-white/5 py-3 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-black uppercase tracking-[0.15em] text-slate-500">
        <div className="flex items-center gap-2 text-red-500">
          <ShieldAlert size={14} />
          <span>18+ ONLY</span>
        </div>
        <p className="text-center">
          Gamble Responsibly. Visit{" "}
          <Link href="https://www.begambleaware.org" target="_blank" className="text-slate-300 hover:text-white underline decoration-blue-500/50 underline-offset-4">
            BeGambleAware.org
          </Link>
        </p>
        <div className="hidden md:block w-1 h-1 rounded-full bg-slate-800" />
        <p className="text-slate-400">UK Gambling Commission Regulated</p>
      </div>
    </div>
  );
}
