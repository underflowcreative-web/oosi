"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

export default function BrandStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="story" className="bg-[#050505] overflow-hidden border-t border-[#1A1A1A] relative">
      
      {/* 1. Large Faded Logo Watermark Emblem behind the entire section */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-[0.015] select-none pointer-events-none z-0">
        <span className="font-display-condensed text-[50vw] leading-none text-[#F2F2F2]">
          OOSI
        </span>
      </div>

      {/* 2. Giant Skewed Slogan Billboard Tape */}
      <div className="w-full bg-[#A11217] text-[#F2F2F2] py-8 md:py-10 border-y border-[#7A0F13] overflow-hidden rotate-[-2deg] my-16 md:my-20 scale-105 z-10 relative select-none">
        <div className="ticker-track flex justify-center items-center">
          <h2 className="font-display-condensed text-4xl md:text-6xl tracking-wider uppercase leading-none whitespace-nowrap px-8">
            WE STARTED WITH A SINGLE NEEDLE AND A STUBBORN DREAM · WE STARTED WITH A SINGLE NEEDLE AND A STUBBORN DREAM
          </h2>
        </div>
      </div>

      {/* 3. Magazine Grid Structure */}
      <div ref={parallaxRef} className="container py-12 grid md:grid-cols-12 gap-8 md:gap-16 items-center relative z-10">
        
        {/* Left Side: Image collage (Spans 5 cols) */}
        <div className="md:col-span-5 relative" ref={containerRef}>
          {/* Vertical rotated title */}
          <div className="absolute -left-6 top-10 z-20 origin-top-left -rotate-90 select-none hidden md:block">
            <span className="font-display-condensed text-3xl tracking-widest text-[#A11217]">
              MANIFESTO // EST. 2024
            </span>
          </div>

          {/* Collage frame */}
          <div className="relative overflow-hidden aspect-[3/4] border border-[#1A1A1A] bg-[#0B0B0B] card-poster-offset">
            <motion.div style={{ y: imgY }} className="absolute inset-[-10%]">
              <Image
                src="/kerala-culture-bg.png"
                alt="OOSI Theyyam Collage"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center scale-105 opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            </motion.div>
            
            {/* Halftone mask */}
            <div className="halftone-overlay" />
            
            {/* Bottom text inside frame */}
            <div className="absolute bottom-6 right-6">
              <span className="font-display-wide text-[9px] text-[#A11217] tracking-widest">
                THEYYAM CAMPAIGN
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Editorial text layout (Spans 7 cols) */}
        <div className="md:col-span-7 flex flex-col justify-center bg-transparent">
          <span className="font-display-wide text-[10px] text-[#A11217] tracking-[0.2em] font-extrabold mb-6 block">
            THE MANIFESTO / STREETWEAR
          </span>
          
          <h3 className="font-display-condensed text-5xl md:text-7xl text-[#F2F2F2] leading-none mb-8 tracking-wide">
            CULTURE STITCHED WITH INTENTION.
          </h3>

          <div className="space-y-6 mb-12">
            {[
              "OOSI is a premium Kerala-born clothing brand obsessed with translating deep cultural heritage into high-impact contemporary garments. We reject the generic, safe visual templates of the commercial fashion industry.",
              "From abstract Theyyam prints to bold typographic statements, OOSI represents a new wave of apparel. Every release is produced in limited series, designed to be collectible artifacts rather than mass-market fast fashion.",
              "We curate designs for those who wear their stories on their sleeves. Stitched with absolute intent, manufactured locally, distributed globally.",
            ].map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="font-sans text-sm text-[#8D8D8D] font-bold leading-relaxed uppercase tracking-wide"
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* Technical Spec List */}
          <div className="space-y-0 border-t border-[#1A1A1A]">
            {[
              { k: "GARMENT DENSITY", v: "240GSM CUSTOM BIO-WASH COTTON" },
              { k: "PRINT METHOD", v: "HEAVY INK SCREENPRINT REPLICAS" },
              { k: "RELEASE VOLUME", v: "STRICTLY LIMITED DROP RUNS" },
              { k: "TAILORING ORIGIN", v: "TAILORED IN KERALA, INDIA" },
            ].map((row, i) => (
              <motion.div
                key={row.k}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center justify-between py-4 border-b border-[#1A1A1A]"
              >
                <span className="font-display-wide text-[9px] text-[#A11217] tracking-wider">{row.k}</span>
                <span className="font-sans text-xs text-[#F2F2F2] font-bold tracking-wider">{row.v}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
