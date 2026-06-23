"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";

const WA_BASE = "919446328266";

function waLink(productName: string, productCode: string, productPrice: string, selectedSize: string | null) {
  let message = "";
  if (selectedSize) {
    message = `Hi OOSI,
I am interested in ordering:
Product: ${productName}
Size: ${selectedSize}
Product Code: ${productCode}
Price: ${productPrice}

Please share availability and payment details.`;
  } else {
    message = `Hi OOSI,
I am interested in ordering:
Product: ${productName}
Product Code: ${productCode}
Price: ${productPrice}

I would like more information about sizing and availability.
Please share the details.`;
  }
  return `https://wa.me/${WA_BASE}?text=${encodeURIComponent(message)}`;
}

const PRODUCTS = [
  {
    id: "theyyam-tee",
    name: "Theyyam Tee",
    code: "OOSI-TEE-001",
    tagline: "The Spirit Graphic",
    price: "₹999",
    badge: "Bestseller",
    desc: "Traditional Kerala Theyyam deity art on premium 240GSM cotton. Front chest graphic.",
    accent: "text-[#A11217]",
    images: ["/theyyam-front.jpg", "/theyyam-back.jpg"]
  },
  {
    id: "keralite-tee",
    name: "KeraLITE Tee",
    code: "OOSI-TEE-002",
    tagline: "The Heritage Statement",
    price: "₹999",
    badge: "New Drop",
    desc: "Kerala map postage stamp graphic. Back print on acid-washed vintage tee.",
    accent: "text-[#7A0F13]",
    images: ["/keralite-front.png", "/keralite-back.png"]
  },
  {
    id: "sun-mandala-tee",
    name: "Sun Mandala Tee",
    code: "OOSI-TEE-003",
    tagline: "Sacred Geometry",
    price: "₹899",
    badge: "Limited Drop",
    desc: "Sacred sun mandala in white on deep black. Centerpiece chest graphic.",
    accent: "text-[#A11217]",
    images: ["/sun-mandala-front.png", "/sun-mandala-back.jpg"]
  },
  {
    id: "ke-chips-tee",
    name: "Ke Chips Tee",
    code: "OOSI-TEE-004",
    tagline: "Proudly from Kerala",
    price: "₹899",
    badge: "Limited Stock",
    desc: "Oversized Fit • 240 GSM • 100% Cotton • DTF Print • Color: Maroon",
    accent: "text-[#A11217]",
    images: ["/ke-chips-front.png", "/ke-chips-1.png", "/ke-chips-back.jpg", "/ke-chips-4.jpg"]
  },
];

function ProductPosterArtwork({ id }: { id: string }) {
  if (id === "theyyam-tee") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full text-[#A11217]" fill="none" stroke="currentColor">
        <rect width="300" height="400" fill="#0B0B0B" />
        <path d="M150 60 L60 200 L90 320 L150 370 L210 320 L240 200 Z" strokeWidth="2.5" />
        <circle cx="150" cy="180" r="50" stroke="#7A0F13" strokeWidth="4" />
        <polygon points="125,170 150,190 125,190" fill="currentColor" />
        <polygon points="175,170 150,190 175,190" fill="currentColor" />
        <path d="M90 260 C120 310 180 310 210 260" strokeWidth="3" />
        <text x="150" y="340" fill="#F2F2F2" fontSize="24" fontFamily="Bebas Neue" letterSpacing="4" textAnchor="middle">
          OOSI THEYYAM
        </text>
      </svg>
    );
  }

  if (id === "keralite-tee") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full text-[#7A0F13]" fill="none" stroke="currentColor">
        <rect width="300" height="400" fill="#0B0B0B" />
        <rect x="20" y="20" width="260" height="360" strokeWidth="1.5" stroke="#1A1A1A" />
        <path d="M165 70 Q120 190 185 250 T135 340" strokeWidth="6" strokeLinecap="round" stroke="#A11217" />
        <circle cx="185" cy="250" r="10" fill="#F2F2F2" />
        <text x="150" y="120" fill="#F2F2F2" fontSize="48" fontFamily="Bebas Neue" textAnchor="middle" letterSpacing="3">
          KERALITE
        </text>
      </svg>
    );
  }

  if (id === "sun-mandala-tee") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full text-[#A11217]" fill="none" stroke="currentColor">
        <rect width="300" height="400" fill="#0B0B0B" />
        <circle cx="150" cy="185" r="70" strokeWidth="3" stroke="#7A0F13" />
        <circle cx="150" cy="185" r="30" stroke="#F2F2F2" strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="150"
            y1="185"
            x2={150 + Math.cos((angle * Math.PI) / 180) * 100}
            y2={185 + Math.sin((angle * Math.PI) / 180) * 100}
            strokeWidth="1.5"
          />
        ))}
        <text x="150" y="335" fill="#F2F2F2" fontSize="24" fontFamily="Bebas Neue" letterSpacing="4" textAnchor="middle">
          SUN MANDALA
        </text>
      </svg>
    );
  }

  if (id === "ke-chips-tee") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full text-[#A11217]" fill="none" stroke="currentColor">
        <rect width="300" height="400" fill="#0B0B0B" />
        <circle cx="110" cy="170" r="45" fill="#7A0F13" stroke="#7A0F13" fillOpacity="0.4" strokeWidth="2" />
        <circle cx="190" cy="210" r="50" fill="#A11217" stroke="#A11217" fillOpacity="0.4" strokeWidth="2" />
        <text x="150" y="95" fill="#F2F2F2" fontSize="56" fontFamily="Bebas Neue" textAnchor="middle" letterSpacing="2">
          KE CHIPS
        </text>
        <text x="150" y="335" fill="#8D8D8D" fontSize="16" fontFamily="Bebas Neue" letterSpacing="3" textAnchor="middle">
          FLAVOR: SALTED / ORIGINAL STITCH
        </text>
      </svg>
    );
  }

  if (id === "theyyam-back-tee") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full text-[#A11217]" fill="none" stroke="currentColor">
        <rect width="300" height="400" fill="#0B0B0B" />
        <polygon points="150,60 60,220 240,220" strokeWidth="3" />
        <polygon points="150,330 60,170 240,170" strokeWidth="3" stroke="#7A0F13" />
        <circle cx="150" cy="195" r="30" fill="#A11217" fillOpacity="0.3" />
        <text x="150" y="375" fill="#F2F2F2" fontSize="24" fontFamily="Bebas Neue" letterSpacing="4" textAnchor="middle">
          THEYYAM REAR
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 400" className="w-full h-full text-[#7A0F13]" fill="none" stroke="currentColor">
      <rect width="300" height="400" fill="#0B0B0B" />
      <rect x="20" y="20" width="260" height="360" stroke="#A11217" strokeWidth="2" />
      <path d="M125 100 L185 150 L145 230 L195 280 L165 330" strokeWidth="4" strokeLinecap="round" stroke="#A11217" />
      <circle cx="145" cy="230" r="7" fill="#F2F2F2" />
      <text x="150" y="75" fill="#F2F2F2" fontSize="36" fontFamily="Bebas Neue" textAnchor="middle" letterSpacing="2">
        OOSI POST
      </text>
      <text x="150" y="335" fill="#8D8D8D" fontSize="16" fontFamily="Bebas Neue" letterSpacing="3" textAnchor="middle">
        GOD'S OWN COUNTRY
      </text>
    </svg>
  );
}

function ProductCard({ p, index, onOpen }: { p: (typeof PRODUCTS)[0]; index: number; onOpen: (prod: typeof PRODUCTS[0]) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const hasImages = p.images.length > 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      onClick={() => onOpen(p)}
      className="group card-poster-offset flex flex-col justify-between h-full border border-[#1A1A1A] bg-[#0B0B0B] p-6 md:p-8 cursor-pointer transition-all duration-300"
      id={`product-${p.id}`}
    >
      {/* Visual Image Area */}
      <div
        className="img-zoom relative bg-[#050505] overflow-hidden mb-6 border border-[#1A1A1A] w-full h-[280px] md:h-[380px]"
      >
        {hasImages ? (
          <>
            {/* Front Image */}
            <Image
              src={p.images[0]}
              alt={p.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={`object-contain object-center p-4 transition-transform duration-500 group-hover:scale-102 ${p.images[1] ? "group-hover:opacity-0 transition-opacity duration-500" : ""}`}
            />
            {/* Back Image (shown on hover) */}
            {p.images[1] && (
              <Image
                src={p.images[1]}
                alt={`${p.name} detail`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain object-center p-4 absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-102"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4">
            <ProductPosterArtwork id={p.id} />
          </div>
        )}
        
        <div className="halftone-overlay" />

        {/* Badge */}
        {p.badge && (
          <div className="absolute top-4 left-4 bg-[#A11217] px-3.5 py-1 z-10">
            <span className="font-display-condensed text-[#F2F2F2] text-sm tracking-wider">
              {p.badge}
            </span>
          </div>
        )}
      </div>

      {/* Info elements */}
      <div className="space-y-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-end justify-between border-b border-[#1A1A1A] pb-3 mb-3">
            <h3 className="font-display-condensed text-4xl tracking-wider text-[#F2F2F2] group-hover:text-[#A11217] transition-colors duration-300 group-hover:translate-x-1.5 transform">
              {p.name}
            </h3>
            <span className="font-sans text-lg font-bold text-[#F2F2F2] shrink-0 ml-4">
              {p.price}
            </span>
          </div>
          
          <div className="flex justify-between items-center text-[11px] text-[#8D8D8D] font-sans font-bold mb-3 uppercase tracking-wide">
            <span>{p.tagline}</span>
            <span className="font-mono text-[#A11217] transition-transform duration-300 group-hover:translate-x-1 inline-block">
              {p.code}
            </span>
          </div>
          
          <p className="font-sans text-xs text-[#8D8D8D] leading-relaxed line-clamp-2">
            {p.desc}
          </p>
        </div>

        {/* Explore Button instead of WhatsApp */}
        <div className="pt-2 mt-auto">
          <button
            type="button"
            className="btn-primary w-full py-4 text-lg font-bold tracking-widest border-[#A11217] group-hover:shadow-[0_0_20px_rgba(161,18,23,0.3)] transition-all duration-300"
          >
            <span>Explore Piece</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Collections() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  // State management for Modal and Gallery
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxZoomed, setLightboxZoomed] = useState<boolean>(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // Focus reference for modal takeover
  const modalRef = useRef<HTMLDivElement>(null);

  // Swipe gesture hooks
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleOpen = (prod: typeof PRODUCTS[0]) => {
    setSelectedProduct(prod);
    setCurrentImgIndex(0);
    setSelectedSize(null);
  };

  const handleClose = () => {
    setSelectedProduct(null);
    setLightboxOpen(false);
    setLightboxZoomed(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (imgCount: number, stateSetter: React.Dispatch<React.SetStateAction<number>>) => {
    if (imgCount <= 1) return;
    const threshold = 55;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        stateSetter((prev) => (prev + 1) % imgCount);
      } else {
        stateSetter((prev) => (prev - 1 + imgCount) % imgCount);
      }
    }
  };

  // Compile active image paths (virtualizing fallback SVG if list is empty)
  const productImages = useMemo(() => {
    return selectedProduct && selectedProduct.images.length > 0 
      ? selectedProduct.images 
      : ["fallback-svg"];
  }, [selectedProduct]);

  // Focus modal takeover on open to enable immediate keyboard navigation
  useEffect(() => {
    if (selectedProduct) {
      modalRef.current?.focus();
    }
  }, [selectedProduct]);

  // Keyboard navigation event listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProduct) return;
      const imgCount = productImages.length;

      if (lightboxOpen) {
        // Lightbox Keyboard Controls
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setCurrentImgIndex((prev) => (prev - 1 + imgCount) % imgCount);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setCurrentImgIndex((prev) => (prev + 1) % imgCount);
        } else if (e.key === "Escape") {
          e.preventDefault();
          setLightboxOpen(false);
          setLightboxZoomed(false);
        }
      } else {
        // Main Product Modal Keyboard Controls
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setCurrentImgIndex((prev) => (prev - 1 + imgCount) % imgCount);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setCurrentImgIndex((prev) => (prev + 1) % imgCount);
        } else if (e.key === "Escape") {
          e.preventDefault();
          handleClose();
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (productImages[0] !== "fallback-svg") {
            setLightboxOpen(true);
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProduct, lightboxOpen, productImages]);

  return (
    <section id="collections" className="section-pad bg-[#050505] border-t border-[#1A1A1A] spotlight-glow">
      <div className="container">
        
        {/* Section Header */}
        <div
          ref={ref}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 border-b border-[#1A1A1A] pb-12"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="font-display-wide text-[10px] text-[#A11217] tracking-[0.25em] font-extrabold mb-3"
            >
              COLLECTIONS // VOL.02
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="display-poster text-[#F2F2F2]"
            >
              The Collections
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-sans text-sm text-[#8D8D8D] font-bold max-w-sm leading-relaxed uppercase tracking-wider"
          >
            Heavyweight poster-art garments engineered with cultural icons. Direct drops. Strictly limited quantities.
          </motion.p>
        </div>

        {/* 2-Column Product Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} onOpen={handleOpen} />
          ))}
        </div>

        {/* Bottom Details Banner */}
        <div className="mt-20 border border-[#1A1A1A] bg-[#0B0B0B] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-sans text-xs text-[#8D8D8D] font-bold uppercase tracking-wider max-w-lg">
            * All OOSI garments are printed on small batches in Kerala. WhatsApp support handles transactions securely on a first-come base.
          </p>
          <button
            onClick={() => handleOpen(PRODUCTS[3])} // Explore Ke Chips Tee by default
            className="btn-secondary shrink-0 text-sm font-bold tracking-widest py-3.5 px-8 cursor-pointer"
          >
            <span>Explore Featured Piece</span>
          </button>
        </div>
      </div>

      {/* DYNAMIC PRODUCT DETAILS MODAL (FULLSCREEN TAKEOVER) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            ref={modalRef}
            tabIndex={0}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505] overflow-y-auto focus:outline-none flex flex-col"
          >
            {/* STICKY TOP BAR */}
            <div className="sticky top-0 z-20 bg-[#0B0B0B]/95 border-b border-[#1A1A1A] backdrop-blur-md px-6 py-4 flex items-center justify-between">
              <button
                onClick={handleClose}
                className="flex items-center gap-2 font-display-condensed text-lg text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-200 cursor-pointer"
                aria-label="Back to Shop"
              >
                ← BACK TO SHOP
              </button>
              <span className="font-display-condensed text-xl md:text-3xl text-[#F2F2F2] tracking-wider uppercase">
                {selectedProduct.name}
              </span>
              <button
                onClick={handleClose}
                className="font-display-condensed text-lg text-[#8D8D8D] hover:text-[#A11217] transition-colors duration-200 cursor-pointer"
                aria-label="Close Details"
              >
                CLOSE [X]
              </button>
            </div>

            {/* Content Container */}
            <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-10 py-10 pb-32 lg:pb-16 relative">
              {/* Subtle background branding watermark */}
              <div className="absolute right-10 top-24 text-[10vw] font-display-condensed font-black text-[#111111] opacity-25 select-none pointer-events-none tracking-tighter z-0">
                OOSI CLOTHING
              </div>

              {/* Halftone Overlay */}
              <div className="halftone-overlay pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 relative z-10">
                
                {/* COLUMN 1: DYNAMIC PRODUCT GALLERY + SIZE CHART + NARRATIVE */}
                <div className="lg:col-span-6 space-y-8">
                  
                  {/* Gallery Box */}
                  <div className="space-y-4">
                    <div
                      onTouchStart={handleTouchStart}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={() => handleTouchEnd(productImages.length, setCurrentImgIndex)}
                      onClick={() => {
                        if (productImages[0] !== "fallback-svg") {
                          setLightboxOpen(true);
                        }
                      }}
                      className="relative bg-[#050505] border border-[#1A1A1A] overflow-hidden aspect-[3/4] flex items-center justify-center cursor-zoom-in group/mainimg"
                    >
                      {/* Image Viewer with Framer Motion Fade Transition */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentImgIndex}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          {productImages[currentImgIndex] === "fallback-svg" ? (
                            <ProductPosterArtwork id={selectedProduct.id} />
                          ) : (
                            <Image
                              src={productImages[currentImgIndex]}
                              alt={selectedProduct.name}
                              fill
                              priority
                              className="object-contain object-center transition-transform duration-700 group-hover/mainimg:scale-101"
                            />
                          )}
                        </motion.div>
                      </AnimatePresence>

                      {/* Left / Right arrows (only if multiple images) */}
                      {productImages.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImgIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#050505]/80 hover:bg-[#A11217] text-[#F2F2F2] flex items-center justify-center font-display-condensed text-2xl transition-colors duration-200 cursor-pointer z-10"
                            aria-label="Previous Image"
                          >
                            ←
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImgIndex((prev) => (prev + 1) % productImages.length);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#050505]/80 hover:bg-[#A11217] text-[#F2F2F2] flex items-center justify-center font-display-condensed text-2xl transition-colors duration-200 cursor-pointer z-10"
                            aria-label="Next Image"
                          >
                            →
                          </button>
                        </>
                      )}

                      {/* Image Counter Badge */}
                      {productImages.length > 1 && (
                        <div className="absolute bottom-4 right-4 bg-[#050505]/90 px-3 py-1 border border-[#1A1A1A] font-display-condensed text-sm text-[#F2F2F2] tracking-wider z-10">
                          {currentImgIndex + 1} / {productImages.length}
                        </div>
                      )}
                    </div>

                    {/* Thumbnail Row */}
                    {productImages.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto pb-2 border-t border-[#1A1A1A] pt-3">
                        {productImages.map((src, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentImgIndex(i)}
                            className={`relative w-12 h-16 bg-[#050505] border transition-all shrink-0 cursor-pointer ${
                              currentImgIndex === i ? "border-[#A11217] scale-102" : "border-[#1A1A1A] opacity-60 hover:opacity-100"
                            }`}
                          >
                            <Image src={src} alt="" fill className="object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Size Guide Section */}
                  <div className="border border-[#1A1A1A] bg-[#0B0B0B] p-5 relative overflow-hidden">
                    <h4 className="font-display-condensed text-xl text-[#F2F2F2] tracking-wider mb-3 border-b border-[#1A1A1A] pb-2">
                      SIZE GUIDE // OVERSIZED FIT
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-sans text-[11px] font-bold uppercase tracking-wider text-[#8D8D8D] border-collapse">
                        <thead>
                          <tr className="border-b border-[#1A1A1A] text-white">
                            <th className="py-2 px-1">Size</th>
                            <th className="py-2 px-1">Chest (Inches)</th>
                            <th className="py-2 px-1">Length (Inches)</th>
                            <th className="py-2 px-1">Sleeve (Inches)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-[#1A1A1A]/50 hover:bg-[#111] transition-colors">
                            <td className="py-2 px-1 text-[#A11217]">S</td>
                            <td className="py-2 px-1">44</td>
                            <td className="py-2 px-1">28.5</td>
                            <td className="py-2 px-1">8.5</td>
                          </tr>
                          <tr className="border-b border-[#1A1A1A]/50 hover:bg-[#111] transition-colors">
                            <td className="py-2 px-1 text-[#A11217]">M</td>
                            <td className="py-2 px-1">46</td>
                            <td className="py-2 px-1">29.5</td>
                            <td className="py-2 px-1">9.0</td>
                          </tr>
                          <tr className="border-b border-[#1A1A1A]/50 hover:bg-[#111] transition-colors">
                            <td className="py-2 px-1 text-[#A11217]">L</td>
                            <td className="py-2 px-1">48</td>
                            <td className="py-2 px-1">30.5</td>
                            <td className="py-2 px-1">9.5</td>
                          </tr>
                          <tr className="border-b border-[#1A1A1A]/50 hover:bg-[#111] transition-colors">
                            <td className="py-2 px-1 text-[#A11217]">XL</td>
                            <td className="py-2 px-1">50</td>
                            <td className="py-2 px-1">31.5</td>
                            <td className="py-2 px-1">10.0</td>
                          </tr>
                          <tr className="border-b border-[#1A1A1A]/50 hover:bg-[#111] transition-colors">
                            <td className="py-2 px-1 text-[#A11217]">XXL</td>
                            <td className="py-2 px-1">52</td>
                            <td className="py-2 px-1">32.5</td>
                            <td className="py-2 px-1">10.5</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Product Narrative Block */}
                  <div className="border border-[#1A1A1A] bg-[#0B0B0B] p-5">
                    <h4 className="font-display-condensed text-xl text-[#F2F2F2] tracking-wider mb-3 border-b border-[#1A1A1A] pb-2">
                      PRODUCT ARCHIVE // NARRATIVE
                    </h4>
                    <ul className="space-y-2.5 font-sans text-[11px] font-bold uppercase tracking-wider text-[#8D8D8D]">
                      <li className="flex items-start gap-2">
                        <span className="text-[#A11217]">•</span> Designed & conceptualized in Kerala.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#A11217]">•</span> Premium oversized silhouette built for street styling.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#A11217]">•</span> 240 GSM heavyweight combed cotton for structure and weight.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#A11217]">•</span> Custom DTF print finish engineered to withstand everyday wear.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#A11217]">•</span> Authentic OOSI visual statement branding and original artwork.
                      </li>
                    </ul>
                  </div>

                </div>

                {/* COLUMN 2: DESCRIPTION & WHATSAPP CHECKOUT (STICKY RIGHT) */}
                <div className="lg:col-span-6">
                  <div className="lg:sticky lg:top-[100px] space-y-5">
                    
                    {/* Badge / Availability Status */}
                    <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
                      <div>
                        <span className="inline-block bg-[#A11217] text-[#F2F2F2] font-display-condensed px-3 py-0.5 text-xs tracking-wider mb-1">
                          {selectedProduct.badge || "ORIGINAL DROP"}
                        </span>
                        <div className="text-[9px] font-sans font-bold text-white tracking-widest uppercase">
                          STATUS: <span className="text-[#E1FF00]">AVAILABLE // READY TO SHIP</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[9px] text-[#8D8D8D] uppercase tracking-wide block">Code</span>
                        <span className="font-mono text-xs text-[#F2F2F2] font-bold">{selectedProduct.code}</span>
                      </div>
                    </div>

                    {/* Title & Price */}
                    <div className="space-y-1">
                      <h2 className="font-display-condensed text-4xl md:text-5xl text-[#F2F2F2] leading-none tracking-wide">
                        {selectedProduct.name}
                      </h2>
                      
                      <p className="font-display-wide text-[9px] text-[#A11217] tracking-[0.20em] font-extrabold uppercase">
                        {selectedProduct.tagline}
                      </p>

                      <div className="font-sans text-2xl font-black text-[#F2F2F2] pt-1">
                        {selectedProduct.price}
                      </div>
                    </div>

                    <div className="w-full h-[1px] bg-[#1A1A1A]" />

                    {/* Short Description */}
                    <div>
                      <span className="font-display-condensed text-lg text-[#F2F2F2] tracking-wider block mb-1">
                        OVERVIEW
                      </span>
                      <p className="font-sans text-xs text-[#8D8D8D] leading-relaxed uppercase tracking-wider font-bold">
                        {selectedProduct.desc}
                      </p>
                    </div>

                    {/* Size Selector visual badges */}
                    <div className="space-y-2">
                      <span className="font-display-condensed text-lg text-[#F2F2F2] tracking-wider block">
                        SELECT SIZE
                      </span>
                      <div className="flex gap-2">
                        {["S", "M", "L", "XL", "XXL"].map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setSelectedSize(selectedSize === sz ? null : sz)}
                            className={`w-10 h-10 border text-[10px] font-bold font-sans transition-all duration-200 flex items-center justify-center cursor-pointer ${
                              selectedSize === sz 
                                ? "border-[#A11217] bg-[#A11217]/20 text-[#F2F2F2]" 
                                : "border-[#1A1A1A] bg-[#111111] text-[#8D8D8D] hover:border-[#A11217] hover:text-white"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp Order CTA button (Desktop) - Pushed Above Specs */}
                    <div className="pt-2 hidden lg:block">
                      <a
                        href={waLink(selectedProduct.name, selectedProduct.code, selectedProduct.price, selectedSize)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full py-4 text-lg font-bold tracking-widest border-[#A11217] shadow-[0_0_20px_rgba(161,18,23,0.3)] hover:scale-[1.01] active:scale-100 transition-all duration-200 flex items-center justify-center"
                      >
                        <span>ORDER VIA WHATSAPP</span>
                      </a>
                    </div>

                    <div className="w-full h-[1px] bg-[#1A1A1A]" />

                    {/* Spec Cards Grid */}
                    <div className="space-y-2">
                      <span className="font-display-condensed text-lg text-[#F2F2F2] tracking-wider block">
                        GARMENT SPECIFICATIONS
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">WEIGHT</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">240 GSM</span>
                        </div>
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">FABRIC</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">100% COTTON</span>
                        </div>
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">FIT TYPE</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">OVERSIZED FIT</span>
                        </div>
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">PRINT METHOD</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">PREMIUM DTF</span>
                        </div>
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">FINISH</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">BIO-WASHED COAT</span>
                        </div>
                        <div className="bg-[#111111] border border-[#1A1A1A] p-2 flex flex-col items-center justify-center text-center">
                          <span className="font-sans text-[8px] text-[#8D8D8D] font-bold uppercase tracking-wider block">ORIGIN</span>
                          <span className="font-display-condensed text-sm text-[#F2F2F2] tracking-widest mt-0.5">MADE IN KERALA</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

              {/* RELATED PRODUCTS SECTION */}
              <div className="mt-20 border-t border-[#1A1A1A] pt-16 relative z-10">
                <h3 className="font-display-condensed text-4xl text-[#F2F2F2] tracking-wider mb-8 uppercase">
                  YOU MAY ALSO LIKE
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {PRODUCTS.filter((prod) => prod.id !== selectedProduct.id)
                    .slice(0, 4)
                    .map((prod) => {
                      const hasImages = prod.images.length > 0;
                      return (
                        <div
                          key={prod.id}
                          onClick={() => {
                            setSelectedProduct(prod);
                            setCurrentImgIndex(0);
                            setSelectedSize(null);
                            modalRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="group cursor-pointer border border-[#1A1A1A] bg-[#0B0B0B] p-4 flex flex-col justify-between hover:border-[#A11217] transition-all duration-300"
                        >
                          <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-[#050505] border border-[#1A1A1A]">
                            {hasImages ? (
                              <Image
                                src={prod.images[0]}
                                alt={prod.name}
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover"
                              />
                            ) : (
                              <div className="scale-75 w-full h-full flex items-center justify-center">
                                <ProductPosterArtwork id={prod.id} />
                              </div>
                            )}
                          </div>
                          <div className="flex justify-between items-end border-b border-[#1A1A1A] pb-2 mb-2">
                            <h4 className="font-display-condensed text-xl text-[#F2F2F2] truncate tracking-wide">
                              {prod.name}
                            </h4>
                            <span className="font-sans text-xs font-bold text-white shrink-0 ml-2">
                              {prod.price}
                            </span>
                          </div>
                          <span className="font-mono text-[9px] text-[#A11217] tracking-wider uppercase block">
                            EXPLORE PIECE →
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>

            </div>

            {/* MOBILE STICKY BOTTOM BAR */}
            <div className="block lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0B0B0B]/95 backdrop-blur-md border-t border-[#1A1A1A] p-4 flex items-center justify-between shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
              <div>
                <span className="font-display-condensed text-xs text-[#8D8D8D] tracking-wide uppercase block">
                  {selectedProduct.name}
                </span>
                <span className="font-sans text-lg font-black text-[#F2F2F2]">
                  {selectedProduct.price}
                </span>
              </div>
              <a
                href={waLink(selectedProduct.name, selectedProduct.code, selectedProduct.price, selectedSize)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-3 px-6 text-sm font-bold tracking-widest border-[#A11217] flex items-center justify-center"
              >
                <span>ORDER ON WHATSAPP</span>
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* FULLSCREEN LIGHTBOX MODE */}
      <AnimatePresence>
        {selectedProduct && lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#050505] flex flex-col justify-between p-6 select-none"
          >
            {/* Top Lightbox controls */}
            <div className="flex justify-between items-center border-b border-[#1A1A1A] pb-4 z-10">
              <span className="font-display-wide text-[9px] text-[#A11217] tracking-[0.25em] font-extrabold">
                {selectedProduct.name} // FULLSCREEN
              </span>
              <button
                onClick={() => {
                  setLightboxOpen(false);
                  setLightboxZoomed(false);
                }}
                className="font-display-condensed text-2xl text-[#8D8D8D] hover:text-[#A11217] transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                CLOSE LIGHTBOX [X]
              </button>
            </div>

            {/* Main Lightbox Viewport */}
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() => handleTouchEnd(productImages.length, setCurrentImgIndex)}
              onClick={() => setLightboxZoomed(!lightboxZoomed)}
              className="flex-1 relative w-full flex items-center justify-center overflow-hidden cursor-zoom-in my-6"
            >
              <div 
                className={`relative w-full h-full max-w-4xl max-h-[80vh] transition-transform duration-300 ${
                  lightboxZoomed ? "scale-[1.8] cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
              >
                <Image
                  src={productImages[currentImgIndex]}
                  alt=""
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              {/* Navigation overlays */}
              {productImages.length > 1 && !lightboxZoomed && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImgIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#050505]/90 hover:bg-[#A11217] border border-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center font-display-condensed text-3xl transition-colors duration-200 cursor-pointer"
                    aria-label="Previous Image"
                  >
                    ←
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImgIndex((prev) => (prev + 1) % productImages.length);
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#050505]/90 hover:bg-[#A11217] border border-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center font-display-condensed text-3xl transition-colors duration-200 cursor-pointer"
                    aria-label="Next Image"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {/* Bottom Lightbox Controls (Thumbnails & Counters) */}
            <div className="border-t border-[#1A1A1A] pt-4 flex flex-col md:flex-row items-center justify-between gap-4 z-10 bg-[#050505]">
              {productImages.length > 1 ? (
                <div className="flex gap-2.5 overflow-x-auto max-w-full">
                  {productImages.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImgIndex(i)}
                      className={`relative w-12 h-16 bg-[#0B0B0B] border transition-all shrink-0 cursor-pointer ${
                        currentImgIndex === i ? "border-[#A11217]" : "border-[#1A1A1A] opacity-50 hover:opacity-100"
                      }`}
                    >
                      <Image src={src} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              ) : (
                <div />
              )}

              {/* Bottom Image counter */}
              <div className="font-display-condensed text-xl text-[#8D8D8D] tracking-widest">
                IMAGE {currentImgIndex + 1} / {productImages.length}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
