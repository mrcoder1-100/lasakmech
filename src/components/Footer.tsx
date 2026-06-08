"use client";

import React, { useState } from "react";
import { ArrowRight, ShieldCheck, Cpu, Database } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 2000);
  };

  return (
    <footer className="relative bg-black border-t border-white/5 overflow-hidden">
      {/* Blueprint background grid decoration */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/5">
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-brand-cyan" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 15c-1.8 0-3.3 1.2-3.8 2.8l-1.5 5c-2.7.6-5.2 1.7-7.5 3.3l-4.1-3.3c-1.4-1.1-3.4-.9-4.5.4l-5.7 5.7c-1.2 1.2-1.5 3.1-.4 4.5l3.3 4.1c-1.6 2.3-2.7 4.9-3.3 7.5l-5 1.5C16.2 47 15 48.5 15 50.3v8c0 1.8 1.2 3.3 2.8 3.8l5 1.5c.6 2.7 1.7 5.2 3.3 7.5l-3.3 4.1c-1.1 1.4-.9 3.4.4 4.5l5.7 5.7c1.2 1.2 3.1 1.5 4.5.4l4.1-3.3c2.3 1.6 4.9 2.7 7.5 3.3l1.5 5c.5 1.6 2 2.8 3.8 2.8h8c1.8 0 3.3-1.2 3.8-2.8l1.5-5c2.7-.6 5.2-1.7 7.5-3.3l4.1 3.3c1.4 1.1 3.4 9 4.5-.4l5.7-5.7c1.2-1.2 1.5-3.1.4-4.5l-3.3-4.1c1.6-2.3 2.7-4.9 3.3-7.5l5-1.5c1.6-.5 2.8-2 2.8-3.8v-8c0-1.8-1.2-3.3-2.8-3.8l-5-1.5c-.6-2.7-1.7-5.2-3.3-7.5l3.3-4.1c1.1-1.4.9-3.4-.4-4.5l-5.7-5.7c-1.2-1.2-3.1-1.5-4.5-.4l-4.1 3.3c-2.3-1.6-4.9-2.7-7.5-3.3l-1.5-5c-.5-1.6-2-2.8-3.8-2.8h-8z"/>
              </svg>
              <span className="font-bold text-lg tracking-wider uppercase text-white">
                NANO MECHANICS
              </span>
            </div>
            <p className="text-sm text-titanium-400 max-w-sm leading-relaxed">
              Pioneering sub-micron engineering solutions for aerospace, robotic kinematics, and advanced industrial automation. We manufacture components that power next-generation breakthroughs.
            </p>
            <div className="flex gap-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-brand-cyan uppercase bg-brand-cyan/10 border border-brand-cyan/20 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5" /> ISO 9001:2015
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-brand-orange uppercase bg-brand-orange/10 border border-brand-orange/20 px-2.5 py-1 rounded">
                <Cpu className="w-3.5 h-3.5" /> AS9100D Aerospace
              </span>
            </div>
          </div>

          {/* Product Assemblies */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">
              Assemblies
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#gear" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  Precision Gear Assembly
                </a>
              </li>
              <li>
                <a href="#turbine" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  Aerospace Turbine Component
                </a>
              </li>
              <li>
                <a href="#robotics" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  Robotic Joint Actuators
                </a>
              </li>
              <li>
                <a href="#custom" className="text-titanium-400 hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  Custom Kinematics <span className="text-[9px] px-1 py-0.2 bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan rounded">CAD</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Resources */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">
              Engineering Hub
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#metrology" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  CMM Calibration Reports
                </a>
              </li>
              <li>
                <a href="#downloads" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  STEP / IGES CAD Files
                </a>
              </li>
              <li>
                <a href="#material" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  Material Safety Data Sheets
                </a>
              </li>
              <li>
                <a href="#compliance" className="text-titanium-400 hover:text-brand-cyan transition-colors">
                  ITAR Compliance Registry
                </a>
              </li>
            </ul>
          </div>

          {/* Engineering Newsletter */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-2">
                Technical Bulletins
              </h4>
              <p className="text-xs text-titanium-400 leading-relaxed">
                Receive quarterly deep-dives into micro-tolerances, material creep simulations, and tribology analyses.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                required
                placeholder="engineering@firm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-graphite-950 border border-white/10 rounded-lg pl-4 pr-12 py-3 text-sm focus:border-brand-cyan focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 w-9 h-9 rounded-md bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan flex items-center justify-center hover:bg-brand-cyan hover:text-white transition-all"
              >
                {subscribed ? (
                  <span className="text-xs font-bold font-sans">✓</span>
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-titanium-400">
          <div className="flex flex-wrap items-center gap-6">
            <span>© 2026 Nano Mechanics Inc. All Rights Reserved.</span>
            <a href="#privacy" className="hover:text-white transition-colors">ITAR Classification: EAR99</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Quality</a>
          </div>

          {/* Simulated Calibration telemetry */}
          <div className="flex items-center gap-4 font-mono bg-graphite-900 border border-white/5 px-3 py-1.5 rounded-lg text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              METROLOGY OK
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-brand-cyan" /> CMM: 0.0008mm
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
