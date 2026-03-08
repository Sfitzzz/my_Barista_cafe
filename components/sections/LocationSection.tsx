"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Navigation, BookmarkPlus, Smartphone, Car } from "lucide-react";
import { SITE } from "@/lib/data";

export default function LocationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="location" className="py-24 bg-latte relative">
      <div className="max-w-6xl mx-auto px-5" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Find Us</p>
          <h2 className="font-display font-bold text-espresso leading-tight mb-3"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            Our <span className="text-gold italic">Location</span>
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-2xl shadow-espresso/15 border border-fog/30"
            style={{ minHeight: 380 }}
          >
            <iframe
              title="Barista Cafe Location"
              src={SITE.address.embedUrl}
              width="100%"
              height="400"
              className="w-full"
              style={{ border: "none" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* Address card */}
            <div className="bg-white rounded-2xl p-6 shadow-md border border-latte/80">
              <div className="flex gap-3 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-gold" />
                </div>
                <div>
                  <p className="font-body font-semibold text-espresso text-sm mb-1">Address</p>
                  <p className="font-body text-warm text-sm leading-relaxed">
                    {SITE.address.line1},<br />
                    {SITE.address.line2}
                  </p>
                  <p className="font-body text-warm/60 text-xs mt-1">Plus Code: {SITE.address.plusCode}</p>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl p-6 shadow-md border border-latte/80">
              <p className="font-body font-semibold text-espresso text-sm mb-4">Amenities</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "🍽️", label: "Dine-In" },
                  { icon: "📱", label: "Online Ordering" },
                  { icon: "📅", label: "Table Reservation" },
                  { icon: "🅿️", label: "Nearby Parking" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 font-body text-sm text-warm">
                    <span>{s.icon}</span> {s.label}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-3">
              <a
                href={SITE.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-espresso text-latte font-body font-semibold text-sm py-3.5 rounded-full hover:bg-coffee transition-colors duration-200 shadow-lg"
              >
                <Navigation size={16} /> Navigate with Google Maps
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 bg-white border border-fog/40 text-espresso font-body font-medium text-sm py-3 rounded-full hover:border-gold hover:text-gold transition-colors"
                >
                  <BookmarkPlus size={15} /> Save Location
                </a>
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center justify-center gap-2 bg-white border border-fog/40 text-espresso font-body font-medium text-sm py-3 rounded-full hover:border-gold hover:text-gold transition-colors"
                >
                  <Smartphone size={15} /> Call Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
