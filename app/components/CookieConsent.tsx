"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Delay showing the banner for better UX
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-[200]"
        >
          <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 p-6 md:p-8 overflow-hidden relative group">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -mr-16 -mt-16 group-hover:bg-gold/10 transition-colors" />
            
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-black/20 hover:text-black transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-start gap-4 relative z-10">
              <div className="h-12 w-12 rounded-2xl bg-gold-gradient flex items-center justify-center text-white shadow-lg shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div className="space-y-3">
                <h4 className="text-lg font-black text-black">Cookie Settings</h4>
                <p className="text-sm text-black/50 leading-relaxed font-medium">
                  We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies. Read our <Link href="/privacy-policy" className="text-gold hover:underline">Privacy Policy</Link> for more details.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleAccept}
                    className="gold-btn px-6 py-3 rounded-xl text-xs font-black text-white shadow-lg shadow-gold/20 hover:scale-105 transition-all flex-1 text-center"
                  >
                    ACCEPT ALL
                  </button>
                  <button
                    onClick={handleDecline}
                    className="px-6 py-3 rounded-xl text-xs font-black text-black/40 border border-gray-100 hover:bg-gray-50 transition-all flex-1 text-center"
                  >
                    DECLINE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
