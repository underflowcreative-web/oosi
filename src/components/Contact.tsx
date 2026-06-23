"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const CONTACTS = [
  {
    id: "contact-wa",
    label: "WhatsApp Support Desk",
    value: "+91 94463 28266",
    sub: "Fulfillment, drops & custom orders",
    href: "https://wa.me/919446328266?text=" + encodeURIComponent("Hi OOSI, I am interested in your products. Please share more details."),
    color: "hover:border-[#A11217] hover:bg-[#A11217]/5",
    iconColor: "group-hover:bg-[#A11217] group-hover:text-[#F2F2F2]",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    id: "contact-email",
    label: "Email Inbox Channel",
    value: "oosiclothing@gmail.com",
    sub: "General, business & logistics",
    href: "mailto:oosiclothing@gmail.com",
    color: "hover:border-[#7A0F13] hover:bg-[#7A0F13]/5",
    iconColor: "group-hover:bg-[#7A0F13] group-hover:text-[#F2F2F2]",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    id: "contact-ig",
    label: "Instagram Messenger",
    value: "@oosi.in",
    sub: "Design submissions & alerts",
    href: "https://instagram.com/oosi.in",
    color: "hover:border-[#A11217] hover:bg-[#A11217]/5",
    iconColor: "group-hover:bg-[#A11217] group-hover:text-[#F2F2F2]",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [xy, setXy] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setXy({ x, y });
  };

  return (
    <section 
      ref={ref} 
      onMouseMove={handleMouseMove}
      id="contact" 
      className="section-pad bg-[#050505] border-t border-[#1A1A1A] spotlight-glow relative"
      style={{
        // Pass cursor offsets to CSS variables for spotlight radial gradients
        "--x": `${xy.x}px`,
        "--y": `${xy.y}px`,
      } as React.CSSProperties}
    >
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          
          {/* Left Panel — Poster Slogan */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="font-display-wide text-[10px] text-[#A11217] tracking-[0.2em] font-extrabold mb-4"
            >
              COMMUNICATIONS // CONTACTS
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="display-poster text-[#F2F2F2] mb-8"
            >
              WE ARE JUST<br />A MESSAGE<br />AWAY.
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="font-sans text-sm text-[#8D8D8D] font-bold leading-relaxed max-w-sm uppercase tracking-wider"
            >
              No carts. No checkouts. No complex processes. Every order is handled personally over WhatsApp. Streetwear direct from source.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-10"
            >
              <a
                href={CONTACTS[0].href}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-main-cta"
                className="btn-primary py-5 px-10 text-xl font-bold tracking-widest border-[#A11217]"
              >
                <span>Shop via WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Right Panel — Screenprint Contact Cards */}
          <div className="space-y-4">
            {CONTACTS.map((c, i) => (
              <motion.a
                key={c.id}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                id={c.id}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
                className={`group card-poster-offset flex items-center gap-6 p-6 border border-[#1A1A1A] bg-[#0B0B0B] transition-all duration-300 ${c.color}`}
              >
                {/* Halftone graphic dot mask */}
                <div className="halftone-overlay" />

                {/* Visual Icon Casing */}
                <div className={`w-12 h-12 bg-[#050505] border border-[#1A1A1A] flex items-center justify-center text-[#8D8D8D] transition-all duration-300 shrink-0 relative z-10 ${c.iconColor}`}>
                  {c.icon}
                </div>
                
                <div className="flex-1 relative z-10">
                  <span className="font-display-wide text-[7px] text-[#8D8D8D] tracking-wider block mb-1">
                    {c.label}
                  </span>
                  <p className="font-display-condensed text-2xl tracking-wide text-[#F2F2F2]">{c.value}</p>
                  <p className="font-sans text-xs text-[#8D8D8D] font-bold mt-0.5 uppercase tracking-wide">{c.sub}</p>
                </div>
                
                <span className="text-[#8D8D8D] group-hover:text-[#F2F2F2] transition-colors text-sm font-bold relative z-10">
                  →
                </span>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
