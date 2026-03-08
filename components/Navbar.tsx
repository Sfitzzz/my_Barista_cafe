"use client";
import { useState, useEffect } from "react";
import { Menu, X, Coffee } from "lucide-react";
import { SITE } from "@/lib/data";

const LINKS = [
  { label: "About",    href: "#about" },
  { label: "Menu",     href: "#menu" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Reviews",  href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 72);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-espresso/97 backdrop-blur-md shadow-lg shadow-espresso/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-[72px]">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
            <Coffee size={16} className="text-espresso" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-lg text-latte group-hover:text-gold transition-colors duration-200 tracking-wide">
              Barista Cafe
            </span>
            <span className="font-body text-[0.55rem] text-fog/70 tracking-wider">
              {SITE.nameHindi}
            </span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-body text-sm text-latte/80 hover:text-gold transition-colors duration-200 tracking-wide"
            >
              {label}
            </a>
          ))}
          <a
            href="#menu"
            className="bg-gold text-espresso font-body font-semibold text-sm px-5 py-2 rounded-full hover:bg-gold-lt transition-colors duration-200"
          >
            Order Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-latte p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-espresso border-t border-coffee/50 px-5 py-6 flex flex-col gap-4">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="font-body text-base text-latte/90 border-b border-coffee/30 pb-3 hover:text-gold transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#menu"
            className="bg-gold text-espresso text-center font-body font-semibold text-sm py-3 rounded-full"
            onClick={() => setOpen(false)}
          >
            Order Now
          </a>
        </div>
      )}
    </nav>
  );
}
