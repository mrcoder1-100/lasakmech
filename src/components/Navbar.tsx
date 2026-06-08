"use client";

import React, { useState } from "react";
import { X, Send, CheckCircle2 } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "gear",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsOpen(false);
      setFormData({ name: "", email: "", company: "", product: "gear", message: "" });
    }, 2500);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full glass-panel border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Outer Gear Ring */}
              <svg className="w-10 h-10 text-brand-cyan animate-spin-[spin_10s_linear_infinite] group-hover:scale-105 transition-transform duration-300" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 15c-1.8 0-3.3 1.2-3.8 2.8l-1.5 5c-2.7.6-5.2 1.7-7.5 3.3l-4.1-3.3c-1.4-1.1-3.4-.9-4.5.4l-5.7 5.7c-1.2 1.2-1.5 3.1-.4 4.5l3.3 4.1c-1.6 2.3-2.7 4.9-3.3 7.5l-5 1.5C16.2 47 15 48.5 15 50.3v8c0 1.8 1.2 3.3 2.8 3.8l5 1.5c.6 2.7 1.7 5.2 3.3 7.5l-3.3 4.1c-1.1 1.4-.9 3.4.4 4.5l5.7 5.7c1.2 1.2 3.1 1.5 4.5.4l4.1-3.3c2.3 1.6 4.9 2.7 7.5 3.3l1.5 5c.5 1.6 2 2.8 3.8 2.8h8c1.8 0 3.3-1.2 3.8-2.8l1.5-5c2.7-.6 5.2-1.7 7.5-3.3l4.1 3.3c1.4 1.1 3.4.9 4.5-.4l5.7-5.7c1.2-1.2 1.5-3.1.4-4.5l-3.3-4.1c1.6-2.3 2.7-4.9 3.3-7.5l5-1.5c1.6-.5 2.8-2 2.8-3.8v-8c0-1.8-1.2-3.3-2.8-3.8l-5-1.5c-.6-2.7-1.7-5.2-3.3-7.5l3.3-4.1c1.1-1.4.9-3.4-.4-4.5l-5.7-5.7c-1.2-1.2-3.1-1.5-4.5-.4l-4.1 3.3c-2.3-1.6-4.9-2.7-7.5-3.3l-1.5-5c-.5-1.6-2-2.8-3.8-2.8h-8zM50 35a15 15 0 110 30 15 15 0 010-30z"/>
              </svg>
              {/* Inner Turbine Blades */}
              <svg className="absolute w-5 h-5 text-white animate-spin-[spin_5s_linear_infinite_reverse]" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 0c2.8 0 5 2.2 5 5v15c10.3 1.4 19 7.7 23.7 16.3l13-7.5c2.4-1.4 5.5-.6 6.9 1.8 1.4 2.4.6 5.5-1.8 6.9l-13 7.5c1.4 4.8 2.2 9.8 2.2 15s-.8 10.2-2.2 15l13 7.5c2.4 1.4 3.2 4.5 1.8 6.9-1.4 2.4-4.5 3.2-6.9 1.8l-13-7.5C74 82.3 65.3 88.6 55 90v15c0 2.8-2.2 5-5 5s-5-2.2-5-5V90C34.7 88.6 26 82.3 21.3 73.7l-13 7.5c-2.4 1.4-5.5.6-6.9-1.8-1.4-2.4-.6-5.5 1.8-6.9l13-7.5c-1.4-4.8-2.2-9.8-2.2-15s.8-10.2 2.2-15l-13-7.5C1.8 45.1 1 42 2.4 39.6c1.4-2.4 4.5-3.2 6.9-1.8l13 7.5C26 31.7 34.7 25.4 45 24V5c0-2.8 2.2-5 5-5z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-wider uppercase bg-gradient-to-r from-white via-titanium-200 to-brand-cyan bg-clip-text text-transparent group-hover:text-brand-cyan transition-colors duration-300">
                Nano Mechanics
              </span>
              <span className="text-[9px] text-titanium-400 tracking-[0.25em] uppercase font-semibold">
                Aerospace & Robotics
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-titanium-200">
            <a href="#about" className="hover:text-white transition-colors duration-200 relative group py-2">
              Blueprint
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#rotation" className="hover:text-white transition-colors duration-200 relative group py-2">
              Visualization
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#details" className="hover:text-white transition-colors duration-200 relative group py-2">
              Engineering
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#manufacturing" className="hover:text-white transition-colors duration-200 relative group py-2">
              CNC Process
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#specs" className="hover:text-white transition-colors duration-200 relative group py-2">
              Specifications
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          {/* CTA Trigger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsOpen(true)}
              className="relative px-6 py-2.5 rounded-full font-semibold text-xs tracking-wider uppercase transition-all duration-300 bg-gradient-to-r from-brand-cyan/20 to-brand-blue/20 hover:from-brand-cyan/40 hover:to-brand-blue/40 border border-brand-cyan/50 hover:border-brand-cyan text-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)]"
            >
              Request Quote
            </button>
          </div>
        </div>
      </header>

      {/* Quote Request Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Modal Card */}
          <div className="relative w-full max-w-lg glass-panel p-8 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.1)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Tech grid decoration */}
            <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none"></div>

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-titanium-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center relative z-10">
                <CheckCircle2 className="w-16 h-16 text-brand-cyan mb-4 animate-bounce" />
                <h3 className="text-xl font-bold mb-2">Quote Request Submitted</h3>
                <p className="text-sm text-titanium-400 max-w-sm">
                  Our lead engineering team will analyze your application specifications and respond with a formal proposal within 4 hours.
                </p>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="mb-6">
                  <span className="text-[10px] font-bold text-brand-cyan tracking-widest uppercase">
                    Metrology & CAD Verification
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-1">
                    Request Engineering Quote
                  </h3>
                  <p className="text-xs text-titanium-400 mt-2">
                    Submit your application parameters below. We provide custom modifications to specifications, tolerances, and geometries.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-titanium-400 uppercase mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-brand-cyan focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-titanium-400 uppercase mb-1">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-brand-cyan focus:outline-none transition-colors"
                        placeholder="j.doe@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-titanium-400 uppercase mb-1">
                      Company / Research Lab
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-brand-cyan focus:outline-none transition-colors"
                      placeholder="Aerospace Industries Inc."
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-titanium-400 uppercase mb-1">
                      Target Mechanical Assembly
                    </label>
                    <select
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-brand-cyan focus:outline-none transition-colors text-white"
                    >
                      <option value="gear">Precision Gear Assembly ($2,450+)</option>
                      <option value="turbine">Aerospace Turbine Component ($8,900+)</option>
                      <option value="robotics">Robotic Joint Module ($4,120+)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-titanium-400 uppercase mb-1">
                      Specifications & Dimensional Requirements
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:border-brand-cyan focus:outline-none transition-colors resize-none"
                      placeholder="Please specify operating speed, thermal constraints, load torques, or backlash requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-brand-cyan to-brand-blue hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-lg border border-brand-cyan/20 transition-all duration-300 shadow-[0_4px_20px_rgba(6,182,212,0.25)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.4)]"
                  >
                    <Send className="w-4 h-4" />
                    Submit Assembly Specifications
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
