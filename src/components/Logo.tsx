// OOSI Logo SVG Component
// Faithful replica of the OOSI brand logo
// Swap: when user provides actual logo file, replace with <Image src="/oosi-logo.png" ... />

interface OosiLogoProps {
  /** 'light' = on dark/black bg → white letters + red needle
   *  'dark'  = on cream/white bg → black letters + black needle  */
  variant?: "light" | "dark";
  width?: number;
  className?: string;
}

export default function OosiLogo({
  variant = "dark",
  width = 200,
  className = "",
}: OosiLogoProps) {
  const isLight = variant === "light";

  const letterColor = isLight ? "#FFFFFF" : "#0C0C0C";
  const letterOpacity = isLight ? 0.12 : 1; // dark bg: ghost letters, light bg: full
  const needleColor = isLight ? "#D4000F" : "#0C0C0C";
  const taglineColor = isLight ? "rgba(255,255,255,0.35)" : "rgba(12,12,12,0.4)";
  const ruleColor = isLight ? "rgba(255,255,255,0.2)" : "rgba(12,12,12,0.2)";

  // viewBox: 560 × 140
  const vbW = 560;
  const vbH = 140;
  const ratio = vbH / vbW;
  const height = Math.round(width * ratio);

  // Needle sits at y=58 (mid cap-height for 96px Outfit Black)
  const needleY = 58;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${vbW} ${vbH}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="OOSI — Built From The Needle Up"
    >
      {/* ── OOSI LETTERS ── */}
      <text
        x="100"
        y="106"
        fontFamily="Outfit, 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="96"
        fill={letterColor}
        fillOpacity={letterOpacity}
        letterSpacing="2"
      >
        OOSI
      </text>

      {/* ── NEEDLE EYE (left side) ── */}
      {/* Outer oval */}
      <ellipse
        cx="26"
        cy={needleY}
        rx="22"
        ry="11"
        fill="none"
        stroke={needleColor}
        strokeWidth="3"
      />
      {/* Inner slot of the needle eye */}
      <line
        x1="10"
        y1={needleY}
        x2="42"
        y2={needleY}
        stroke={needleColor}
        strokeWidth="1.8"
      />

      {/* ── NEEDLE SHAFT ── */}
      <line
        x1="48"
        y1={needleY}
        x2="530"
        y2={needleY}
        stroke={needleColor}
        strokeWidth="3"
      />

      {/* ── NEEDLE TIP (arrowhead right side) ── */}
      <polygon
        points={`530,${needleY} 556,${needleY - 7} 556,${needleY + 7}`}
        fill={needleColor}
      />

      {/* ── SEPARATOR RULE ── */}
      <line
        x1="100"
        y1="118"
        x2="460"
        y2="118"
        stroke={ruleColor}
        strokeWidth="1"
      />

      {/* ── TAGLINE ── */}
      <text
        x="100"
        y="133"
        fontFamily="'IBM Plex Mono', 'Courier New', monospace"
        fontWeight="400"
        fontSize="9.5"
        letterSpacing="4.5"
        fill={taglineColor}
        textAnchor="start"
      >
        BUILT FROM THE NEEDLE UP
      </text>
    </svg>
  );
}
