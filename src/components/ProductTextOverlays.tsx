"use client";

import React from "react";
import { motion } from "framer-motion";
import { Product } from "@/app/data/products";
import { ShieldAlert, Activity, CheckSquare, Layers } from "lucide-react";

interface ProductTextOverlaysProps {
  product: Product;
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* SECTION 1: Hero Statement (Scroll range ~5% to ~20%) */}
      <div className="h-screen w-full flex items-center justify-start px-4 sm:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative pointer-events-auto"
        >
          {/* Cyan Glow Element */}
          <div className="absolute -top-10 -left-10 w-40 h-40 radial-glow-cyan pointer-events-none"></div>

          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-brand-cyan" />
            <span className="text-xs font-bold font-mono tracking-widest text-brand-cyan uppercase">
              01 // PHASE ASSEMBLY
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
            {product.section1.title}
          </h2>
          <p className="text-sm sm:text-base text-titanium-400 leading-relaxed font-light">
            {product.section1.subtitle}
          </p>
        </motion.div>
      </div>

      {/* SECTION 2: Engineering Innovation (Scroll range ~25% to ~40%) */}
      <div className="h-screen w-full flex items-center justify-end px-4 sm:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative pointer-events-auto"
        >
          {/* Orange Glow Element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 radial-glow-orange pointer-events-none"></div>

          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-brand-orange animate-pulse" />
            <span className="text-xs font-bold font-mono tracking-widest text-brand-orange uppercase">
              02 // METROLOGY & DYNAMICS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
            {product.section2.title}
          </h2>
          <p className="text-sm sm:text-base text-titanium-400 leading-relaxed font-light">
            {product.section2.subtitle}
          </p>
        </motion.div>
      </div>

      {/* SECTION 3: Performance Metrics (Scroll range ~45% to ~60%) */}
      <div className="h-screen w-full flex items-center justify-start px-4 sm:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative pointer-events-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-brand-cyan" />
            <span className="text-xs font-bold font-mono tracking-widest text-brand-cyan uppercase">
              03 // LOAD COEFFICIENTS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
            {product.section3.title}
          </h2>
          <p className="text-sm sm:text-base text-titanium-400 leading-relaxed font-light">
            {product.section3.subtitle}
          </p>

          {/* Mini-Stats Grid in Section 3 */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5 font-mono">
            {product.stats.slice(0, 2).map((st, i) => (
              <div key={i}>
                <div className="text-[10px] text-slate-500 uppercase">{st.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">{st.val}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* SECTION 4: Manufacturing Excellence (Scroll range ~65% to ~80%) */}
      <div className="h-screen w-full flex items-center justify-end px-4 sm:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-2xl relative pointer-events-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare className="w-5 h-5 text-brand-orange" />
            <span className="text-xs font-bold font-mono tracking-widest text-brand-orange uppercase">
              04 // FINISHING & INSPECT
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
            {product.section4.title}
          </h2>
          <p className="text-sm sm:text-base text-titanium-400 leading-relaxed font-light">
            {product.section4.subtitle}
          </p>

          {/* Mini-Stats Grid in Section 4 */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5 font-mono">
            {product.stats.slice(2, 4).map((st, i) => (
              <div key={i}>
                <div className="text-[10px] text-slate-500 uppercase">{st.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">{st.val}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
