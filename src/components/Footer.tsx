"use client";

import OosiLogo from "./Logo";

const WA = "https://wa.me/919446328266?text=" + encodeURIComponent("Hi OOSI, I am interested in your products. Please share more details.");

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1A1A1A] relative z-10 select-none overflow-hidden">
      
      {/* Faded Large Monogram Watermark */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-[0.015] select-none pointer-events-none z-0">
        <span className="font-display-condensed text-[55vw] leading-none text-[#F2F2F2]">
          OOSI
        </span>
      </div>

      {/* Main Footer Container */}
      <div className="container py-20 md:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          
          {/* Logo & Manifesto block */}
          <div className="md:col-span-6 space-y-6">
            <OosiLogo variant="light" width={140} className="mb-4" />
            <p className="font-sans text-xs text-[#8D8D8D] leading-relaxed max-w-sm font-bold uppercase tracking-wider">
              Kerala-inspired apparel. Engineered with deep cultural motifs, crafted for modern streetwear drops. Built from the needle up.
            </p>
            <div className="pt-2">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-shop-btn"
                className="btn-secondary py-3 px-6 text-sm tracking-widest font-bold border-[#1A1A1A] hover:border-[#A11217]"
              >
                <span>Shop via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Collection Links */}
          <div className="md:col-span-3">
            <span className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold mb-6 block">
              COLLECTIONS
            </span>
            <ul className="space-y-4 font-sans text-xs font-bold uppercase tracking-wider">
              {["Theyyam Tee", "KeraLITE Tee", "Sun Mandala", "Ke Chips Tee", "Kerala Map Stamp"].map((item) => (
                <li key={item}>
                  <a
                    href="#collections"
                    className="text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-3">
            <span className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold mb-6 block">
              DIRECTORY
            </span>
            <ul className="space-y-4 font-sans text-xs font-bold uppercase tracking-wider">
              {[
                { l: "Our Story", h: "#story" },
                { l: "Lookbook", h: "#lookbook" },
                { l: "Instagram", h: "https://instagram.com/oosi.in" },
                { l: "WhatsApp support", h: WA },
              ].map((item) => (
                <li key={item.l}>
                  <a
                    href={item.h}
                    target={item.h.startsWith("http") ? "_blank" : undefined}
                    rel={item.h.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-200"
                  >
                    {item.l}
                  </a>
                </li>
              ))}
            </ul>

            {/* Inquiries */}
            <div className="mt-8 pt-6 border-t border-[#1A1A1A]">
              <span className="font-display-wide text-[8px] text-[#8D8D8D] tracking-widest block mb-2">
                INQUIRY LEDGER
              </span>
              <p className="font-sans text-xs text-[#F2F2F2] font-bold">oosiclothing@gmail.com</p>
              <p className="font-sans text-xs text-[#8D8D8D] font-bold mt-1">+91 94463 28266</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom technical baseline */}
      <div className="border-t border-[#1A1A1A] py-6 relative z-10">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display-wide text-[8px] text-[#8D8D8D] tracking-widest font-extrabold">
            © 2026 OOSI. ALL RIGHTS RESERVED.
          </span>
          <span className="font-display-wide text-[8px] text-[#8D8D8D] tracking-widest font-extrabold">
            KERALA, INDIA · BUILT FROM THE NEEDLE UP
          </span>
        </div>
      </div>
    </footer>
  );
}
