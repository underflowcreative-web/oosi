import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OOSI — Kerala Inspired Apparel",
  description:
    "Premium Kerala-inspired clothing. Original designs, small-batch releases. Made for Malayalis everywhere. Shop the Theyyam Tee, KeraLITE collection & more.",
  keywords: ["OOSI clothing", "Kerala fashion", "Kerala streetwear", "Theyyam tee", "Malayalam apparel"],
  authors: [{ name: "OOSI" }],
  openGraph: {
    title: "OOSI — Kerala Inspired Apparel",
    description: "Premium Kerala-inspired clothing. Built from the needle up.",
    siteName: "OOSI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OOSI — Kerala Inspired Apparel",
    description: "Premium Kerala-inspired clothing. Built from the needle up.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
