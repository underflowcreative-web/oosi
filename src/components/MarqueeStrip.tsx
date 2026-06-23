"use client";

const TEXT = "ORIGINAL STREETWEAR FROM KERALA • LIMITED DROPS ONLY • NOT FAST FASHION • ";

export default function Ticker() {
  return (
    <div className="bg-[#0B0B0B] border-y border-[#1A1A1A] py-6 overflow-hidden select-none marquee-wrapper">
      <div className="marquee-track-seamless">
        {/* Render 3 copies of the text string to ensure seamless infinite overflow on all viewports */}
        {[0, 1, 2].map((idx) => (
          <span
            key={idx}
            className="font-display-condensed text-3xl md:text-4xl tracking-[0.08em] whitespace-nowrap px-4 text-[#F2F2F2]"
          >
            {TEXT.split("•").map((part, i, arr) => (
              <span key={i}>
                {part.trim()}
                {i < arr.length - 1 && (
                  <span className="text-[#A11217] mx-6">•</span>
                )}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
