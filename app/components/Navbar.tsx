"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Landmark, Phone, Home, Building2, Zap, ShieldCheck, UserCheck } from "lucide-react";

export default function Navbar({ onCalcClick }: { onCalcClick?: () => void }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  // Determine if the current page has a light background in its hero section
  const isLightHero = pathname?.includes("/landing");

  // Hide mobile menu toggle on landing page since we have bottom nav
  const isLandingPage = pathname?.includes("/landing");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { 
      name: "Services", 
      href: "/services", 
      hasSub: true,
      subServices: [
        { name: "Residential Mortgage", icon: Home, desc: "Home Ownership", href: "/services" },
        { name: "Commercial Financing", icon: Building2, desc: "Business Growth", href: "/services" },
        { name: "Private Mortgage", icon: Landmark, desc: "Equity Solutions", href: "/services/private-mortgage" },
        { name: "Equity Takeout", icon: Zap, desc: "Unlock Wealth", href: "/services" },
        { name: "Refinancing", icon: ShieldCheck, desc: "Better Terms", href: "/services" },
        { name: "Self-Employed", icon: UserCheck, desc: "Specialized Loans", href: "/services" },
      ]
    },
    { name: "Calculators", href: "/calculators" },
    { name: "About", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const landingLinks = [
    { name: "Home", href: "#home", hasSub: false, subServices: [] },
    { name: "Calculators", href: "#calculators", hasSub: false, subServices: [] },
    { name: "About", href: "#about", hasSub: false, subServices: [] },
    { name: "Contact Us", href: "#contact", hasSub: false, subServices: [] },
  ];

  const currentLinks = isLandingPage ? landingLinks : navLinks;

  const handleLinkClick = (e: React.MouseEvent, link: any) => {
    if (link.name === "Calculators" && onCalcClick && isLandingPage) {
      e.preventDefault();
      onCalcClick();
    }
    if (!link.hasSub) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex items-center ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md h-24 shadow-sm"
          : "bg-transparent h-32"
      }`}
    >
      <div className="mx-auto max-w-7xl w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-1 flex justify-start">
          <Link 
            href={isLandingPage ? "#home" : "/"} 
            onClick={(e) => {
              if (isLandingPage) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center relative z-10 -ml-8 sm:ml-0"
          >
            <img 
              src="/assets/images/hopewellmortgages_logo_white.png" 
              alt="Hopewell Mortgages Logo" 
              className="h-18 sm:h-24 lg:h-32 w-auto transition-all duration-300 object-contain scale-[2.1] sm:scale-125 origin-left translate-y-1 sm:translate-y-2"
            />
          </Link>
        </div>

        {/* Desktop Nav - Menu Items Centered */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {currentLinks.map((link) => (
            <div key={link.name} className="relative group py-2">
              <Link
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-sm font-bold uppercase tracking-widest hover:text-gold transition-colors flex items-center gap-1 ${
                  isScrolled || isLightHero ? "text-black/70" : "text-white/80"
                }`}
              >
                {link.name}
                {link.hasSub && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
              </Link>
              
              {link.hasSub && (
                <div className="absolute top-full left-0 w-80 bg-white shadow-2xl rounded-3xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-gray-100 grid grid-cols-1 gap-2">
                  {link.subServices?.map((sub) => (
                    <Link 
                      key={sub.name}
                      href={sub.href} 
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-colors group/item"
                    >
                      <div className="h-10 w-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold group-hover/item:bg-gold group-hover/item:text-white transition-colors">
                        <sub.icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-black uppercase tracking-wider">{sub.name}</p>
                        <p className="text-[10px] text-black/40 font-bold uppercase tracking-widest">{sub.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call Button - Pushed to the Right */}
        <div className="flex-1 hidden lg:flex justify-end items-center">
          <a
            href="tel:+16474056468"
            className="flex items-center gap-3 px-6 py-3 rounded-full text-sm font-black transition-all bg-gold-gradient text-white hover:scale-105 shadow-lg shadow-gold/20"
          >
            <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center animate-pulse" style={{ animationDuration: '3s' }}>
              <Phone size={16} fill="white" className="text-white" />
            </div>
            <span className="whitespace-nowrap">+1 (647) 405-6468</span>
          </a>
        </div>

        {/* Mobile Toggle & Call Button for Landing */}
        <div className="lg:hidden flex items-center gap-4">
          {isLandingPage ? (
            <a
              href="tel:+16474056468"
              className="h-16 w-16 bg-gold-gradient rounded-full flex items-center justify-center shadow-lg shadow-gold/30 animate-pulse"
              style={{ animationDuration: '3s' }}
            >
              <Phone size={32} fill="white" className="text-white" />
            </a>
          ) : (
            <button
              className="transition-all duration-500 hover:scale-110"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={28} className={isScrolled || isLightHero ? "text-black" : "text-white"} />
              ) : (
                <Menu size={28} className={isScrolled || isLightHero ? "text-black" : "text-white"} />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl p-6 border-t border-gray-100 animate-in fade-in slide-in-from-top-4 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-6">
            {currentLinks.map((link) => (
              <div key={link.name} className="flex flex-col gap-4">
                {link.hasSub ? (
                  <>
                    <button 
                      onClick={() => setServicesExpanded(!servicesExpanded)}
                      className="text-lg font-bold text-black border-b border-gray-50 pb-2 flex items-center justify-between"
                    >
                      {link.name}
                      <ChevronDown size={20} className={`transition-transform duration-300 ${servicesExpanded ? "rotate-180" : ""}`} />
                    </button>
                    {servicesExpanded && (
                      <div className="grid grid-cols-1 gap-4 pl-4 animate-in fade-in slide-in-from-top-2">
                        {link.subServices?.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="flex items-center gap-4 group"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <div className="h-10 w-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                              <sub.icon size={18} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-black uppercase tracking-wider">{sub.name}</p>
                              <p className="text-[9px] text-black/40 font-bold uppercase tracking-widest">{sub.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="text-lg font-bold text-black border-b border-gray-50 pb-2"
                    onClick={(e) => handleLinkClick(e, link)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <a
              href="tel:+16474056468"
              className="gold-btn w-full py-4 rounded-xl text-center font-black text-white flex items-center justify-center gap-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone size={20} />
              CALL +1 (647) 405-6468
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
