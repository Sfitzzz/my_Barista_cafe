"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS, SITE } from "@/lib/data";

const AVATAR_COLORS = ["#C9A227", "#6B3F3A", "#4B2E2B", "#8B5E52", "#C9A227", "#6B3F3A"];

export default function ReviewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reviews" className="py-24 bg-cream relative overflow-hidden">
      {/* bg motif */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-divider" />

      <div className="max-w-6xl mx-auto px-5" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-4"
        >
          <p className="section-label mb-3">What People Say</p>
          <h2 className="font-display font-bold text-espresso leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            Guest <span className="text-gold italic">Reviews</span>
          </h2>
          <div className="gold-divider w-16 mx-auto mb-6" />

          {/* Overall rating */}
          <div className="inline-flex flex-col items-center gap-1">
            <span className="font-display font-bold text-espresso" style={{ fontSize: "4rem", lineHeight: 1 }}>
              {SITE.rating}
            </span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#C9A227" color="#C9A227" />)}
            </div>
            <span className="font-body text-warm text-sm">Based on {SITE.reviews} Google Reviews</span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="card-lift bg-white rounded-2xl p-6 shadow-md shadow-espresso/8 relative border border-latte"
            >
              {/* Quote icon */}
              <Quote size={28} className="text-gold/20 absolute top-4 right-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.stars)].map((_, j) => <Star key={j} size={13} fill="#C9A227" color="#C9A227" />)}
              </div>

              <p className="font-body text-warm text-sm leading-relaxed italic mb-5">
                "{r.text}"
              </p>

              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-white text-base flex-shrink-0"
                  style={{ background: AVATAR_COLORS[i] }}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className="font-body font-semibold text-espresso text-sm">{r.name}</div>
                  <div className="font-body text-warm/60 text-xs">{r.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href={SITE.social.gmaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-espresso text-latte font-body font-medium text-sm px-6 py-3 rounded-full hover:bg-coffee transition-colors duration-200"
          >
            <Star size={15} fill="#C9A227" color="#C9A227" /> Read All Reviews on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
