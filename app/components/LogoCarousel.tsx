"use client";

import React from "react";

const logos = [
  "BMO", "Scotiabank", "First National", "TD Canada Trust", "RBC", "CIBC", 
  "Meridian", "MCAP", "CMLS Financial", "Home Trust", "Equitable Bank"
];

export default function LogoCarousel() {
  return (
    <div className="bg-white py-16 border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 mb-10 text-center">
        <p className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase">
          Trusted by 100+ Lending Partners
        </p>
      </div>
      <div className="relative flex overflow-hidden">
        {/* Infinite Scroll Wrapper */}
        <div className="flex animate-scroll whitespace-nowrap py-4">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="mx-16 flex items-center justify-center text-3xl font-black text-gray-300/60 hover:text-gold transition-colors duration-500 cursor-default uppercase italic"
            >
              {logo}
            </div>
          ))}
        </div>
        
        {/* Gradient Overlays for smooth edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>
    </div>
  );
}
