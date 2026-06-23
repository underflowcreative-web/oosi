"use client";

import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import Collections from "@/components/Collections";
import BrandStory from "@/components/BrandStory";
import Lookbook from "@/components/Lookbook";
import InstagramSection from "@/components/InstagramSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />          {/* Full-screen Kerala image, editorial headline, WhatsApp CTA */}
        <MarqueeStrip />  {/* Subtle off-white ticker */}
        <Collections />   {/* 3-col product grid, Unsplash images, hover WA order */}
        <BrandStory />    {/* Black editorial section, pull quote + image */}
        <Lookbook />      {/* Magazine grid, lifestyle photography */}
        <InstagramSection /> {/* @oosi.in gallery */}
        <Contact />       {/* WhatsApp / Email / Instagram */}
      </main>
      <Footer />
    </SmoothScroll>
  );
}
