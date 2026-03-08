"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Clock, Globe, Instagram, MapPin } from "lucide-react";
import { SITE } from "@/lib/data";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const INFO = [
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: SITE.phone,
      sub: "Available during opening hours",
      href: `tel:${SITE.phone}`,
    },
    {
      icon: <Clock size={20} />,
      label: "Opening Hours",
      value: `Weekdays: ${SITE.hours.weekdays}`,
      sub: `Weekends: ${SITE.hours.weekends}`,
    },
    {
      icon: <Globe size={20} />,
      label: "Online Order",
      value: "Available on Zomato & Swiggy",
      sub: "Delivery within 5 km radius",
      href: SITE.social.zomato,
    },
    {
      icon: <MapPin size={20} />,
      label: "Address",
      value: SITE.address.line1,
      sub: SITE.address.line2,
      href: SITE.address.mapsUrl,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-espresso relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #F5E6D3 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

      <div className="max-w-6xl mx-auto px-5" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="font-display font-bold text-latte leading-tight mb-3"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
            Contact <span className="text-gold italic">& Visit</span>
          </h2>
          <div className="gold-divider w-16 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {INFO.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {item.href ? (
                <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex gap-4 items-start bg-coffee/40 hover:bg-coffee/60 rounded-2xl p-5 border border-warm/20 transition-colors duration-200 group"
                >
                  <span className="text-gold group-hover:scale-110 transition-transform mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-body text-fog/60 text-xs uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="font-body font-semibold text-latte text-sm">{item.value}</p>
                    <p className="font-body text-fog/60 text-xs mt-0.5">{item.sub}</p>
                  </div>
                </a>
              ) : (
                <div className="flex gap-4 items-start bg-coffee/40 rounded-2xl p-5 border border-warm/20">
                  <span className="text-gold mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-body text-fog/60 text-xs uppercase tracking-wider mb-0.5">{item.label}</p>
                    <p className="font-body font-semibold text-latte text-sm">{item.value}</p>
                    <p className="font-body text-fog/60 text-xs mt-0.5">{item.sub}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <span className="font-body text-fog/50 text-sm">Follow us on:</span>
          <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-br from-purple-600 to-pink-500 text-white font-body font-medium text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            <Instagram size={15} /> Instagram
          </a>
          <a href={SITE.social.zomato} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-red-600 text-white font-body font-medium text-sm px-5 py-2.5 rounded-full hover:bg-red-700 transition-colors"
          >
            🍽 Zomato
          </a>
          <a href={SITE.social.gmaps} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-espresso font-body font-medium text-sm px-5 py-2.5 rounded-full hover:bg-latte transition-colors"
          >
            <MapPin size={15} /> Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
