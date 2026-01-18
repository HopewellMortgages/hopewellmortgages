"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight, Phone } from "lucide-react";
import Link from "next/link";

export default function InactivityPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    // Stop if already shown in this session
    if (sessionStorage.getItem("inactivity-popup-shown")) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setIsVisible(true);
      sessionStorage.setItem("inactivity-popup-shown", "true");
    }, 10000); // 10 seconds of inactivity
  };

  useEffect(() => {
    // Initial start
    startTimer();

    const handleActivity = () => {
      if (!isVisible) {
        startTimer();
      }
    };

    // Track activity
    const events = ["mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isVisible]);

  const closePopup = () => {
    setIsVisible(false);
    // Ensure it doesn't come back in the same session
    sessionStorage.setItem("inactivity-popup-shown", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-[150] w-[calc(100%-3rem)] md:w-[400px]"
        >
          <div className="bg-white rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.2)] border border-gray-100 p-8 relative overflow-hidden group">
            {/* Background Aesthetic */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -mr-16 -mt-16 group-hover:bg-gold/10 transition-colors duration-700" />
            
            <button 
              onClick={closePopup}
              className="absolute top-6 right-6 text-black/20 hover:text-black transition-colors"
            >
              <X size={20} />
            </button>

            <div className="relative z-10">
              <div className="h-14 w-14 rounded-2xl bg-gold-gradient flex items-center justify-center text-white mb-6 shadow-xl shadow-gold/20">
                <Sparkles size={28} />
              </div>

              <h3 className="text-2xl font-black text-black mb-3 leading-tight">
                Not sure where <br />
                <span className="text-gold italic text-3xl">to start?</span>
              </h3>
              
              <p className="text-black/50 text-sm font-medium leading-relaxed mb-8">
                The mortgage world can be overwhelming. Let's simplify it together. Our experts are ready to guide you to the best rates in Ontario.
              </p>

              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  onClick={closePopup}
                  className="gold-btn w-full py-4 rounded-xl text-center font-black text-white flex items-center justify-center gap-3 shadow-lg shadow-gold/20 hover:scale-[1.02] transition-all"
                >
                  GET A FREE QUOTE <ArrowRight size={18} />
                </Link>
                
                <a
                  href="tel:+16474056468"
                  className="w-full py-4 rounded-xl text-center font-black text-black/40 border border-gray-100 hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
                >
                  <Phone size={18} />
                  TALK TO AN EXPERT
                </a>
              </div>
            </div>

            {/* Psychological Nudge Footer */}
            <div className="mt-6 pt-6 border-t border-gray-50 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-6 w-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img 
                      src={`https://i.pravatar.cc/100?u=${i + 10}`} 
                      alt="User" 
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black text-black/30 uppercase tracking-widest">
                Trusted by 1,000+ families
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
