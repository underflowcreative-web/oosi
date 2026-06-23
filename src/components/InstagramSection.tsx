"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const IG_DRAFTS = [
  { id: 1, label: "POST_01 // DROP_LEDGER", tag: "RELEASE", color: "group-hover:text-[#A11217]" },
  { id: 2, label: "POST_02 // THEYYAM_MASK", tag: "ARTWORK", color: "group-hover:text-[#A11217]" },
  { id: 3, label: "POST_03 // STAMP_POST", tag: "CONCEPT", color: "group-hover:text-[#7A0F13]" },
  { id: 4, label: "POST_04 // 240GSM_FIT", tag: "STUDIO", color: "group-hover:text-[#A11217]" },
  { id: 5, label: "POST_05 // SEAM_SPECS", tag: "STITCH", color: "group-hover:text-[#7A0F13]" },
  { id: 6, label: "POST_06 // INK_TEST", tag: "SCREENPRINT", color: "group-hover:text-[#A11217]" },
];

const MARQUEE_TEXT = "ORIGINAL STREETWEAR FROM KERALA • LIMITED DROPS ONLY • NOT FAST FASHION • ";

export default function InstagramSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="instagram" className="section-pad bg-[#050505] border-t border-[#1A1A1A] relative">
      
      {/* Background slanted marquee - Rebuilt with the 100% seamless infinite track */}
      <div className="w-full bg-[#A11217] text-[#F2F2F2] py-5 border-y border-[#7A0F13] overflow-hidden select-none mb-16 rotate-[1deg] scale-105 marquee-wrapper z-10 relative">
        <div className="marquee-track-seamless">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className="font-display-condensed text-2xl tracking-[0.1em] whitespace-nowrap px-4 text-[#F2F2F2]"
            >
              {MARQUEE_TEXT.split("•").map((part, i, arr) => (
                <span key={i}>
                  {part.trim()}
                  {i < arr.length - 1 && (
                    <span className="text-[#050505] mx-8">•</span>
                  )}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold mb-3"
          >
            COMMUNITY // CHANNELS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="display-xl text-[#F2F2F2]"
          >
            @oosi.in
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-sans text-sm text-[#8D8D8D] font-bold mt-4 uppercase tracking-wider"
          >
            Follow our digital archive wall for drop updates and process drafts.
          </motion.p>
        </div>

        {/* 6-Grid Graphic Poster Wall */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {IG_DRAFTS.map((item, i) => (
            <motion.a
              key={item.id}
              href="https://instagram.com/oosi.in"
              target="_blank"
              rel="noopener noreferrer"
              id={`ig-post-${item.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="img-zoom relative block overflow-hidden bg-[#0B0B0B] border border-[#1A1A1A] p-5 flex flex-col justify-between hover:bg-[#111111] hover:border-[#A11217] transition-all duration-300 group card-poster-offset"
              style={{ aspectRatio: "1/1" }}
            >
              {/* Halftone graphic mask */}
              <div className="halftone-overlay" />

              {/* Top metadata */}
              <div className="flex justify-between items-start border-b border-[#1A1A1A] pb-2 z-10">
                <span className="font-sans text-[7px] font-bold text-[#8D8D8D]">IG-{item.id}</span>
                <span className="font-display-wide text-[7px] text-[#A11217] tracking-wider font-extrabold">{item.tag}</span>
              </div>

              {/* Center graphic: low opacity instagram print shape */}
              <div className="flex-1 flex flex-col justify-center items-center py-4 opacity-15 group-hover:opacity-60 transition-opacity duration-300 z-10">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F2F2F2"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>

              {/* Bottom text */}
              <div className="border-t border-[#1A1A1A] pt-2 z-10">
                <span className={`font-display-condensed text-xl tracking-wider text-[#8D8D8D] transition-colors duration-200 block truncate ${item.color}`}>
                  {item.label}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA link */}
        <div className="mt-16 flex justify-center">
          <a
            href="https://instagram.com/oosi.in"
            target="_blank"
            rel="noopener noreferrer"
            id="ig-follow-btn"
            className="btn-secondary text-sm font-bold tracking-widest py-3.5 px-8 border-[#1A1A1A]"
          >
            <span>Follow @oosi.in</span>
          </a>
        </div>
      </div>
    </section>
  );
}
