"use client";
import { Phone, Navigation, CalendarCheck, ShoppingBag } from "lucide-react";
import { SITE } from "@/lib/data";

const FABS = [
  { icon: <Phone size={18} />,         label: "Call",    href: `tel:${SITE.phone}`,        bg: "bg-espresso", text: "text-latte" },
  { icon: <Navigation size={18} />,    label: "Navigate", href: SITE.address.mapsUrl,       bg: "bg-gold",     text: "text-espresso", target: "_blank" },
  { icon: <CalendarCheck size={18} />, label: "Reserve", href: "#contact",                  bg: "bg-coffee",   text: "text-latte" },
  { icon: <ShoppingBag size={18} />,   label: "Order",   href: SITE.social.zomato,          bg: "bg-warm",     text: "text-latte", target: "_blank" },
];

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center md:hidden px-4">
      <div className="flex gap-2 bg-espresso/95 backdrop-blur-md border border-coffee/50 rounded-2xl p-2 shadow-2xl">
        {FABS.map((fab) => (
          <a
            key={fab.label}
            href={fab.href}
            target={fab.target}
            rel={fab.target ? "noopener noreferrer" : undefined}
            className={`flex flex-col items-center gap-0.5 ${fab.bg} ${fab.text} rounded-xl px-3 py-2 text-[0.6rem] font-body font-semibold tracking-wide min-w-[60px]`}
          >
            {fab.icon}
            {fab.label}
          </a>
        ))}
      </div>
    </div>
  );
}
