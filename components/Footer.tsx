import { Coffee } from "lucide-react";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-coffee/50 py-8 text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center">
          <Coffee size={14} className="text-espresso" />
        </div>
        <span className="font-display font-bold text-latte text-lg tracking-wide">Barista Cafe</span>
      </div>
      <p className="font-body text-fog/50 text-xs mb-1">{SITE.nameHindi} · Shahpura, Bhopal</p>
      <p className="font-body text-fog/35 text-xs">
        © {new Date().getFullYear()} Barista Cafe · {SITE.address.line2}
      </p>
    </footer>
  );
}
