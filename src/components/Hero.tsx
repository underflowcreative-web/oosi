"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";

const WA = "https://wa.me/919446328266?text=" + encodeURIComponent("Hi OOSI, I am interested in your products. Please share more details.");

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    // Maximum offset of 15px in any direction
    const x = (clientX / width - 0.5) * 30;
    const y = (clientY / height - 0.5) * 30;
    setMouseOffset({ x, y });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        ".hero-theyyam-art",
        { opacity: 0, scale: 0.95 },
        { opacity: 0.35, scale: 1, duration: 1.6 },
        0.2
      )
      .fromTo(
        ".hero-top-bar",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.5
      )
      .fromTo(
        ".hero-massive-title",
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1.3 },
        0.7
      )
      .fromTo(
        ".hero-slogan-block",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9 },
        1.0
      )
      .fromTo(
        ".hero-cta-button",
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.8 },
        1.2
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="relative w-full overflow-hidden bg-[#050505] poster-wall-depth"
      style={{ minHeight: "100svh" }}
    >
      {/* Texture Grain Layer */}
      <div className="noise-overlay" />
      <div className="halftone-overlay" />

      {/* 1. Parallax/Drifting Background Image */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
        <Image
          src="/kerala-culture-bg.png"
          alt="OOSI Creative Heritage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-110 opacity-30 blur-[1px] transition-transform duration-[10s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-[#050505]/85 to-[#050505]" />
      </motion.div>

      {/* 2. Layered SVG Theyyam Mask (Parallax offset + Clean bold crimson style, no technical dials) */}
      <div 
        style={{ 
          transform: `translate(${mouseOffset.x * -0.6}px, ${mouseOffset.y * -0.6}px)`,
          transition: "transform 0.15s ease-out"
        }}
        className="hero-theyyam-art absolute right-0 bottom-0 top-0 w-full md:w-[50%] z-0 select-none pointer-events-none flex items-center justify-center p-8 opacity-0"
      >
        <svg
          viewBox="0 0 400 500"
          className="w-full h-full max-h-[85vh] text-[#A11217]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {/* Stylized high-end Theyyam face graphic */}
          <path d="M200 30 L60 180 L90 320 L200 450 L310 320 L340 180 Z" strokeWidth="2.5" />
          <circle cx="200" cy="190" r="70" stroke="#7A0F13" strokeWidth="4" />
          <circle cx="200" cy="190" r="40" stroke="#FF5722" strokeWidth="2" />
          
          {/* Eyes and expressions */}
          <path d="M130 190 Q200 240 270 190" strokeWidth="3" />
          <polygon points="170,180 200,195 170,195" fill="currentColor" />
          <polygon points="230,180 200,195 230,195" fill="currentColor" />
          
          {/* Ray crowns */}
          <path d="M200 120 L200 40 M150 140 L100 80 M250 140 L300 80 M130 170 L70 140 M270 170 L330 140" strokeWidth="2.5" />
          <path d="M120 280 Q200 350 280 280" strokeWidth="4" />
          <path d="M140 310 Q200 370 260 310" stroke="#7A0F13" strokeWidth="2" />
        </svg>
      </div>

      {/* 3. Interactive Content Layer */}
      <motion.div
        style={{ y: textY, opacity: contentOpacity }}
        className="relative z-10 container h-full min-h-[100svh] flex flex-col justify-between pt-32 pb-12"
      >
        {/* Top: Metadata */}
        <div className="hero-top-bar flex justify-between items-center border-b border-[#1A1A1A] pb-4">
          <span className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold">
            DROP // SERIES_02
          </span>
          <span className="font-sans text-[10px] text-[#8D8D8D] font-bold uppercase tracking-wider">
            STITCHED IN KERALA / MADE FOR THE STREETS
          </span>
        </div>

        {/* Center: Massive title with needle stitching sweeps */}
        <div 
          style={{ 
            transform: `translate(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.4}px)`,
            transition: "transform 0.15s ease-out"
          }}
          className="flex-1 flex flex-col justify-center items-start py-8 relative"
        >
          {/* Overlapping/Oversized Title - Needle line stitch animation */}
          <div className="overflow-visible select-none mb-2 w-full needle-stitch-line">
            <h1 className="hero-massive-title display-poster text-[#F2F2F2] text-[18vw] md:text-[23vw] tracking-tighter leading-none -ml-4 md:-ml-8 opacity-95">
              OOSI
            </h1>
          </div>

          {/* Slogan details */}
          <div className="hero-slogan-block max-w-xl md:max-w-2xl mt-4">
            <h2 className="display-wide text-[#A11217] text-2xl md:text-3xl font-extrabold tracking-tight mb-4">
              KERALA. REIMAGINED.
            </h2>
            <p className="font-sans text-xs md:text-sm text-[#8D8D8D] leading-relaxed uppercase tracking-wider font-bold">
              NOT MADE FOR EVERYONE. ORIGINAL STITCHES FROM THE ARCHIVES.
            </p>
          </div>

          {/* Single strong WhatsApp CTA */}
          <div className="hero-cta-button mt-10">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-shop-btn"
              className="btn-primary px-12 py-5 text-xl font-bold tracking-widest hover:scale-[1.02] active:scale-100 transition-transform duration-200"
            >
              <span>SHOP VIA WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* Bottom Banner Info */}
        <div className="flex justify-between items-center border-t border-[#1A1A1A] pt-4 select-none">
          <span className="font-display-condensed text-xl text-[#8D8D8D] tracking-[0.1em] uppercase">
            STITCHED WITH INTENTION
          </span>
          
          <div className="flex items-center gap-2">
            <span className="font-sans text-[10px] font-extrabold text-[#A11217] tracking-widest uppercase">
              ENTER DROP
            </span>
            <span className="text-[#A11217] animate-bounce">↓</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
