"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const LOOKBOOK_POSTERS = [
  {
    id: 1,
    title: "THRISSUR RITUALS",
    sub: "HEAVY COTTON CAMPAIGN",
    accent: "#A11217",
    tag: "PAGE_01 // THEYYAM.STUDY",
  },
  {
    id: 2,
    title: "KOCHI URBAN STREETS",
    sub: "PORT POSTAGE SHADOWS",
    accent: "#7A0F13",
    tag: "PAGE_02 // SHORELINE",
  },
  {
    id: 3,
    title: "CALICUT SHORELINE",
    sub: "SPICE DISTRICT CANVAS",
    accent: "#A11217",
    tag: "PAGE_03 // BAZAAR.GRID",
  },
  {
    id: 4,
    title: "ALLEPPEY WATERWAYS",
    sub: "KERALA CHIP LOGISTICS",
    accent: "#7A0F13",
    tag: "PAGE_04 // TRANSIT",
  },
  {
    id: 5,
    title: "TRIVANDRUM ARCHIVE",
    sub: "ROYAL COURT TAILORING",
    accent: "#A11217",
    tag: "PAGE_05 // PALACE.SEAM",
  },
  {
    id: 6,
    title: "GLOBAL ARCHIVE // OOSI",
    sub: "THE WORLD WEARS OOSI",
    accent: "#A11217",
    tag: "PAGE_06 // DISTRIBUTION",
  },
];

function CampaignPosterModule({ item }: { item: typeof LOOKBOOK_POSTERS[0] }) {
  return (
    <div className="absolute inset-0 bg-[#0B0B0B] border border-[#1A1A1A] p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#A11217] group card-poster-offset">
      
      {/* Halftone dot overlays */}
      <div className="halftone-overlay" />

      {/* Top Banner info */}
      <div className="flex justify-between items-center border-b border-[#1A1A1A] pb-3 relative z-10">
        <span className="font-sans text-[8px] font-bold text-[#8D8D8D] uppercase tracking-wider">{item.tag}</span>
        <span className="font-display-wide text-[7px] text-[#A11217] tracking-widest font-extrabold">OOSI.CO</span>
      </div>

      {/* Center Screenprint Graphic Art */}
      <div className="flex-1 flex flex-col justify-center items-center py-6 opacity-30 group-hover:opacity-85 transition-opacity duration-300 relative z-10">
        {item.id === 1 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5" strokeLinecap="round">
            <path d="M12 2 L2 22 L22 22 Z" />
            <circle cx="12" cy="14" r="5" stroke="#F2F2F2" strokeWidth="1.5" />
          </svg>
        )}
        {item.id === 2 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" />
            <path d="M3 12 L21 12 M12 3 L12 21" stroke="#F2F2F2" />
          </svg>
        )}
        {item.id === 3 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5">
            {[2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22].map((x) => (
              <line key={x} x1={x} y1="2" x2={x} y2="22" strokeDasharray="3,3" />
            ))}
          </svg>
        )}
        {item.id === 4 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5">
            <path d="M2 12 Q12 2 22 12 T2 12" strokeWidth="2" />
          </svg>
        )}
        {item.id === 5 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5">
            <polygon points="12,2 22,12 12,22 2,12" />
          </svg>
        )}
        {item.id === 6 && (
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="1.5">
            <circle cx="12" cy="12" r="9" />
            <line x1="3" y1="12" x2="21" y2="12" stroke="#F2F2F2" />
          </svg>
        )}
        
        <span className="font-display-condensed text-3xl text-[#F2F2F2] group-hover:text-[#A11217] transition-colors duration-300 mt-4 tracking-widest">
          {item.title}
        </span>
      </div>

      {/* Bottom labels */}
      <div className="space-y-1 relative z-10">
        <span className="font-sans text-[8px] font-bold text-[#8D8D8D] block uppercase tracking-wider">
          {item.sub}
        </span>
        <div className="flex justify-between items-end border-t border-[#1A1A1A] pt-2">
          <span className="font-display-wide text-[8px] text-[#A11217] tracking-wider">OOSI // ARCHIVE_02</span>
          <span className="font-sans text-[9px] font-bold text-[#F2F2F2] uppercase tracking-wide">STITCHED IN INK</span>
        </div>
      </div>
    </div>
  );
}

export default function Lookbook() {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="lookbook" className="section-pad bg-[#050505] border-t border-[#1A1A1A]">
      <div className="container">
        
        {/* Editorial Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-[#1A1A1A] pb-10"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold mb-3"
            >
              LOOKBOOK // ARCHIVE 2025
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="display-poster text-[#F2F2F2]"
            >
              The Lookbook
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-sans text-sm text-[#8D8D8D] font-bold max-w-sm leading-relaxed uppercase tracking-wider"
          >
            A bold visual gallery tracing OOSI campaign posters and streetwear drops globally.
          </motion.p>
        </div>

        {/* Magazine Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 1: 3/4 layout, spans 2 rows on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="img-zoom relative md:row-span-2 overflow-hidden"
            style={{ aspectRatio: "3/4" }}
            id="lookbook-1"
          >
            <CampaignPosterModule item={LOOKBOOK_POSTERS[0]} />
          </motion.div>

          {/* Modules 2, 3, 4, 5: Square layouts */}
          {LOOKBOOK_POSTERS.slice(1, 5).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="img-zoom relative overflow-hidden"
              style={{ aspectRatio: "1/1" }}
              id={`lookbook-${item.id}`}
            >
              <CampaignPosterModule item={item} />
            </motion.div>
          ))}

          {/* Module 6: Wide aspect ratio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="img-zoom relative col-span-1 overflow-hidden"
            style={{ aspectRatio: "16/9" }}
            id="lookbook-6"
          >
            <CampaignPosterModule item={LOOKBOOK_POSTERS[5]} />
          </motion.div>
        </div>

        {/* Tag link */}
        <div className="mt-16 text-center">
          <a
            href="https://instagram.com/oosi.in"
            target="_blank"
            rel="noopener noreferrer"
            id="lookbook-ig-link"
            className="font-display-condensed text-2xl text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-300 tracking-widest"
          >
            Tag @oosi.in to be featured in our lookbook archive →
          </a>
        </div>
      </div>
    </section>
  );
}
