"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { GALLERY } from "@/lib/data";

const FILTERS = [
  { id: "all",    label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "food",   label: "Food" },
  { id: "vibe",   label: "Cafe Vibe" },
];

export default function GallerySection() {
  const [filter, setFilter] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter);

  return (
    <section id="gallery" className="py-24 bg-latte relative">
      <div className="max-w-6xl mx-auto px-5" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="section-label mb-3">Visual Stories</p>
          <h2 className="font-display font-bold text-espresso leading-tight mb-3"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            The <span className="text-gold italic">Gallery</span>
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`font-body text-sm px-5 py-2 rounded-full transition-all duration-200 ${
                filter === f.id
                  ? "bg-espresso text-latte font-semibold"
                  : "bg-cream text-warm hover:bg-coffee/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`relative overflow-hidden rounded-xl shadow-md cursor-pointer group img-zoom ${
                  i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                style={{ aspectRatio: i === 0 || i === 5 ? "1/1" : "4/3" }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/50 transition-all duration-400 flex items-end p-3">
                  <span className="font-body font-semibold text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Upload note */}
        <p className="text-center font-body text-warm/60 text-xs mt-6">
          📷 Replace these with your actual cafe images by updating <code className="bg-cream px-1 rounded">lib/data.ts</code>
        </p>
      </div>
    </section>
  );
}
