"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Coffee, Users, Clock, Award } from "lucide-react";

const PILLARS = [
  { icon: <Coffee size={22} />,  title: "Artisan Coffee",  desc: "Every cup is crafted with precision — from single-origin espresso to indulgent cold brews." },
  { icon: <Users size={22} />,   title: "Warm Hospitality", desc: "Our team treats every guest like family. Friendly, fast, and genuinely caring service." },
  { icon: <Clock size={22} />,   title: "Open All Week",   desc: "From your morning ritual to a late evening unwind — we're here for every moment." },
  { icon: <Award size={22} />,   title: "4.8 ⭐ Rated",   desc: "Consistently praised for taste, ambiance, and the overall cafe experience." },
];

function FadeIn({ children, delay = 0, direction = "up" }: { children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right"; }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const initial = direction === "up" ? { opacity: 0, y: 36 } : direction === "left" ? { opacity: 0, x: -36 } : { opacity: 0, x: 36 };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export { FadeIn };

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative coffee ring */}
      <div
        className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ border: "40px solid #4B2E2B" }}
      />

      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image collage */}
          <FadeIn direction="left">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl shadow-espresso/20">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=85"
                  alt="Barista Cafe interior"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-5 -right-5 bg-espresso text-latte rounded-xl p-4 shadow-xl w-44">
                <div className="font-display font-bold text-3xl text-gold leading-none">4.8</div>
                <div className="flex gap-0.5 my-1">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-gold text-xs">★</span>)}
                </div>
                <div className="font-body text-fog/80 text-xs">18 Google Reviews</div>
              </div>
              {/* Small overlay */}
              <div className="absolute -top-5 -left-5 rounded-xl overflow-hidden w-28 h-28 shadow-xl border-4 border-cream">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"
                  alt="Coffee art"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right" delay={0.1}>
            <p className="section-label mb-3">Our Story</p>
            <h2 className="font-display font-bold text-espresso leading-tight mb-5"
              style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
              A Cozy Corner of{" "}
              <span className="text-gold italic">Shahpura</span>
            </h2>
            <div className="gold-divider w-16 mb-6" />
            <p className="font-body text-warm leading-relaxed mb-4 text-sm md:text-base">
              Barista Cafe offers an elevated coffee experience in the heart of Shahpura, Bhopal. We believe every cup should tell a story — from the origins of our carefully sourced beans to the final pour into your hands.
            </p>
            <p className="font-body text-warm leading-relaxed mb-8 text-sm md:text-base">
              With expertly brewed coffee, freshly crafted food, and a comfortable warm-lit space, Barista Cafe is the perfect destination for morning meetings, afternoon catch-ups, and relaxing evening conversations.
            </p>

            {/* Pillars grid */}
            <div className="grid grid-cols-2 gap-4">
              {PILLARS.map((p) => (
                <div key={p.title} className="flex flex-col gap-1.5 bg-latte/60 rounded-xl p-4 border border-fog/30">
                  <span className="text-gold">{p.icon}</span>
                  <span className="font-body font-semibold text-espresso text-sm">{p.title}</span>
                  <span className="font-body text-warm text-xs leading-relaxed">{p.desc}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
