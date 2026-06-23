"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import OosiLogo from "./Logo";

const LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Lookbook",    href: "#lookbook" },
  { label: "Story",       href: "#story" },
  { label: "Contact",     href: "#contact" },
];

const WA = "https://wa.me/919446328266?text=" + encodeURIComponent("Hi OOSI, I am interested in your products. Please share more details.");

function CircularSeal({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-14 h-14 flex items-center justify-center rotate-seal select-none pointer-events-none ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#A11217]">
        <path
          id="sealPath"
          d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          fill="none"
        />
        <text className="font-sans text-[7px] font-extrabold fill-current uppercase" letterSpacing="2">
          <textPath href="#sealPath" startOffset="0%">
            · OOSI CLOTHING · FROM THE NEEDLE UP · EST. 2024
          </textPath>
        </text>
      </svg>
      {/* Center dot */}
      <div className="absolute w-1.5 h-1.5 rounded-full bg-[#F2F2F2]" />
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 25);
      setHidden(y > lastY.current + 10 && y > 150);
      if (y < lastY.current) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050505] border-b border-[#1A1A1A]"
            : "bg-transparent"
        }`}
        style={{ height: "var(--nav-height)" }}
      >
        <div className="container h-full flex items-center justify-between">
          
          {/* Logo container + Monogram rotating seal */}
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="OOSI Home" id="nav-logo" className="transition-opacity hover:opacity-90">
              <OosiLogo variant="light" width={120} />
            </Link>
            <CircularSeal className="hidden lg:flex" />
          </div>

          {/* Desktop Nav - Clean modern typography */}
          <nav className="hidden md:flex items-center gap-10">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                id={`nav-${l.label.toLowerCase()}`}
                className="font-sans text-xs font-bold tracking-widest text-[#8D8D8D] hover:text-[#F2F2F2] transition-colors duration-200 uppercase"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Luxury Red Border button */}
          <div className="hidden md:block">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-shop"
              className="btn-secondary py-3 px-6 text-sm tracking-widest font-bold border-[#1A1A1A] hover:border-[#A11217]"
            >
              <span>Shop on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            id="nav-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center items-end gap-[6px] w-6 h-6 z-50 relative"
            aria-label="Menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7, width: "24px", backgroundColor: "#A11217" } : { rotate: 0, y: 0, width: "20px", backgroundColor: "#F2F2F2" }}
              className="block h-[2px] bg-[#F2F2F2] origin-center transition-all duration-300"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, width: "0px" } : { opacity: 1, width: "16px" }}
              className="block h-[2px] bg-[#F2F2F2] transition-all duration-300"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7, width: "24px", backgroundColor: "#A11217" } : { rotate: 0, y: 0, width: "24px", backgroundColor: "#F2F2F2" }}
              className="block h-[2px] bg-[#F2F2F2] origin-center transition-all duration-300"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu - Campaign Poster Catalog Index */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#050505] flex flex-col justify-between pt-32 pb-12 overflow-hidden"
          >
            {/* Background watermark OOSI monogram logo */}
            <div className="absolute -right-20 -bottom-20 opacity-[0.03] select-none pointer-events-none font-display-condensed text-[40vw] leading-none text-right text-[#F2F2F2]">
              OOSI
            </div>

            <div className="container flex-1 flex flex-col justify-center gap-2 relative z-10">
              <span className="label text-[#A11217] mb-4 text-[10px] tracking-[0.25em] font-extrabold block">
                OOSI // ARCHIVE_INDEX
              </span>
              
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-[#1A1A1A] py-4"
                >
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display-condensed text-5xl tracking-widest text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: LINKS.length * 0.05, duration: 0.5 }}
                className="mt-10"
              >
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full justify-center py-5 text-xl font-bold"
                >
                  <span>Shop via WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Mobile menu bottom links & Rotating seal */}
            <div className="container pt-8 border-t border-[#1A1A1A] flex justify-between items-center relative z-10">
              <span className="font-display-wide text-[9px] text-[#8D8D8D] tracking-widest">
                FROM THE NEEDLE UP
              </span>
              <CircularSeal className="scale-75" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
