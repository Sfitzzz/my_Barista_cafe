"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MENU, type MenuItem } from "@/lib/data";

function VegBadge({ veg }: { veg?: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center w-4 h-4 flex-shrink-0 ${veg ? "veg-dot" : "nonveg-dot"} rounded-sm`}>
      <span className={`w-2 h-2 rounded-full ${veg ? "bg-green-600" : "bg-red-700"}`} />
    </span>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="text-[0.6rem] font-body font-semibold tracking-wider uppercase bg-gold/15 text-gold border border-gold/25 px-2 py-0.5 rounded-full">
      {label}
    </span>
  );
}

function MenuItemRow({ item, delay }: { item: MenuItem; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="flex items-center justify-between gap-3 py-3.5 border-b border-latte/70 last:border-none group"
    >
      <div className="flex items-start gap-2.5 flex-1 min-w-0">
        <VegBadge veg={item.veg} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-body text-sm font-medium text-espresso group-hover:text-coffee transition-colors">
              {item.name}
            </span>
            {item.tag && <Tag label={item.tag} />}
          </div>
        </div>
      </div>
      <span className="font-display font-semibold text-coffee text-sm flex-shrink-0">
        ₹{item.price}
      </span>
    </motion.div>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="menu" className="py-24 bg-espresso relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #F5E6D3 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="max-w-6xl mx-auto px-5" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">What We Serve</p>
          <h2 className="font-display font-bold text-latte leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            Our <span className="text-gold italic">Menu</span>
          </h2>
          <div className="gold-divider w-16 mx-auto mb-4" />
          <p className="font-body text-fog/70 text-sm max-w-md mx-auto">
            Crafted with quality ingredients, every item on our menu is made fresh to order.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {MENU.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setActive(i)}
              className={`font-body text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                active === i
                  ? "bg-gold text-espresso font-semibold shadow-md shadow-gold/30"
                  : "bg-coffee/40 text-fog/80 hover:bg-coffee/60"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Menu list */}
            <div className="bg-cream rounded-2xl p-6 shadow-xl">
              <h3 className="font-display font-semibold text-espresso text-xl mb-1">
                {MENU[active].emoji} {MENU[active].label}
              </h3>
              <p className="font-body text-warm/70 text-xs mb-5">
                {MENU[active].items.length} items available
              </p>
              <div>
                {MENU[active].items.map((item, i) => (
                  <MenuItemRow key={item.name} item={item} delay={i * 0.05} />
                ))}
              </div>
            </div>

            {/* Category image */}
            <div className="rounded-2xl overflow-hidden shadow-xl img-zoom">
              <img
                src={MENU[active].image}
                alt={MENU[active].label}
                className="w-full h-full object-cover min-h-[320px]"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <p className="text-center font-body text-fog/50 text-xs mt-8">
          🟢 Veg &nbsp;🔴 Non-Veg &nbsp;·&nbsp; Prices inclusive of taxes · Menu subject to change
        </p>
      </div>
    </section>
  );
}
