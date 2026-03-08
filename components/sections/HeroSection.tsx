"use client";
import { motion } from "framer-motion";
import { Star, MapPin, Navigation, CalendarCheck, ShoppingBag, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain"
      style={{
        background: `
          linear-gradient(to bottom, rgba(42,26,22,0.88) 0%, rgba(42,26,22,0.72) 50%, rgba(42,26,22,0.92) 100%),
          url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=85') center/cover no-repeat
        `,
      }}
    >
      {/* Diagonal gold accent line */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          background:
            "repeating-linear-gradient(-45deg, transparent, transparent 80px, rgba(201,162,39,0.15) 80px, rgba(201,162,39,0.15) 81px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 pt-24 pb-16 max-w-4xl mx-auto">

        {/* Badge row */}
        <motion.div {...fadeUp(0.1)} className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-latte border border-white/15 px-3 py-1.5 rounded-full font-body text-xs tracking-wide">
            <Star size={12} fill="#C9A227" color="#C9A227" /> {SITE.rating} Rating · {SITE.reviews} Reviews
          </span>
          <span className="bg-gold/20 backdrop-blur-sm text-gold border border-gold/30 px-3 py-1.5 rounded-full font-body text-xs tracking-wide">
            {SITE.priceRange} per person
          </span>
        </motion.div>

        {/* Hindi name */}
        <motion.p {...fadeUp(0.2)} className="font-display italic text-fog/60 text-base md:text-lg mb-2 tracking-wider">
          {SITE.nameHindi}
        </motion.p>

        {/* Main title */}
        <motion.h1
          {...fadeUp(0.3)}
          className="font-display font-bold text-latte leading-[1.05] mb-4"
          style={{ fontSize: "clamp(3.2rem, 11vw, 7.5rem)" }}
        >
          Barista{" "}
          <span className="text-gold italic" style={{ textShadow: "0 0 60px rgba(201,162,39,0.4)" }}>
            Cafe
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.4)}
          className="font-body text-latte/75 text-base md:text-xl mb-3 tracking-wide max-w-xl mx-auto"
        >
          Premium Coffee Experience in Shahpura, Bhopal
        </motion.p>

        {/* Address */}
        <motion.p {...fadeUp(0.45)} className="flex items-center justify-center gap-1.5 text-fog/60 font-body text-xs mb-10">
          <MapPin size={12} /> {SITE.address.line1}, Shahpura
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-3 justify-center">
          <a
            href="#menu"
            className="flex items-center gap-2 bg-gold text-espresso font-body font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-gold-lt transition-all duration-200 shadow-lg shadow-gold/30"
          >
            <ShoppingBag size={16} /> Order Online
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-latte border border-white/20 font-body font-medium text-sm px-7 py-3.5 rounded-full hover:bg-white/20 transition-all duration-200"
          >
            <CalendarCheck size={16} /> Reserve Table
          </a>
          <a
            href={SITE.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-transparent text-latte border border-white/20 font-body font-medium text-sm px-7 py-3.5 rounded-full hover:border-gold hover:text-gold transition-all duration-200"
          >
            <Navigation size={16} /> Get Directions
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-1 text-latte/40"
        >
          <span className="font-body text-[0.65rem] tracking-[0.28em] uppercase">Explore</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #FDF6EE)" }}
      />
    </section>
  );
}
