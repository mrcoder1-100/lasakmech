"use client";

import React, { useState, useEffect } from "react";
import { products } from "@/app/data/products";
import ProductRotationEngine from "@/components/ProductRotationEngine";
import DecryptedText from "@/components/DecryptedText";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 3D Product Rotation Engine (runs/pre-caches behind overlay, plays once intro completes) */}
      <ProductRotationEngine product={products[0]} isIntroActive={showIntro} />

      {/* Intro Screen Overlay */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              scale: 1.05,
              filter: "blur(10px)"
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090b] blueprint-grid select-none"
          >
            {/* Fine blueprint grid details */}
            <div className="absolute inset-0 blueprint-grid-fine pointer-events-none" />

            {/* Glowing radial backdrops */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow-cyan opacity-80 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] radial-glow-blue opacity-50 pointer-events-none" />

            {/* Content Container */}
            <div className="z-10 flex flex-col items-center text-center px-6 max-w-xl">
              {/* Engineering Corner Accents */}
              <div className="absolute top-8 left-8 border-t-2 border-l-2 border-brand-cyan/30 w-6 h-6" />
              <div className="absolute top-8 right-8 border-t-2 border-r-2 border-brand-cyan/30 w-6 h-6" />
              <div className="absolute bottom-8 left-8 border-b-2 border-l-2 border-brand-cyan/30 w-6 h-6" />
              <div className="absolute bottom-8 right-8 border-b-2 border-r-2 border-brand-cyan/30 w-6 h-6" />

              {/* Tag / Metrology Status */}
              <div className="mb-6 flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 font-mono text-[10px] tracking-[0.25em] text-brand-cyan uppercase animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
                System Initializing
              </div>

              {/* Title: LASAK EDU */}
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.2em] text-white leading-none mb-4 uppercase">
                <DecryptedText
                  text="LASAK EDU"
                  animateOn="view"
                  revealDirection="center"
                  speed={50}
                  maxIterations={15}
                  className="text-white drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]"
                  encryptedClassName="text-brand-cyan/40 font-mono"
                />
              </h1>

              {/* Subtitle: OPEN FOR ALL LEARNING NEEDS */}
              <p className="text-xs sm:text-sm md:text-base font-mono tracking-[0.35em] text-titanium-400 font-medium uppercase mt-2">
                <DecryptedText
                  text="OPEN FOR ALL LEARNING NEEDS"
                  animateOn="view"
                  revealDirection="start"
                  sequential={true}
                  speed={15}
                  maxIterations={4}
                  className="text-brand-cyan font-semibold"
                  encryptedClassName="text-white/10 font-mono"
                />
              </p>

              {/* Animated Progress Bar */}
              <div className="w-64 h-[2px] bg-white/5 mt-10 relative overflow-hidden rounded-full">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.2, ease: "easeInOut" }}
                  className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-orange shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

