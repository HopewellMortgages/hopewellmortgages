"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isLandingPage = pathname?.includes("/landing") || pathname === "/services/private-mortgage";
  return (
    <footer className="bg-black text-white py-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <Link 
              href={isLandingPage ? "#home" : "/"} 
              onClick={(e) => {
                if (isLandingPage) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center -mt-10"
            >
              <img 
                src="/assets/images/hopewellmortgages_logo_white.png" 
                alt="Hopewell Mortgages Logo" 
                className="h-32 sm:h-40 w-auto scale-125 origin-left -ml-8"
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Parasdeep Singh <br />
              <span className="text-white/40 text-xs font-medium uppercase tracking-wider">Principal Broker</span> <br />
              <span className="text-gold font-bold">Hopewell Mortgages</span> <br />
              Lic no. 13783 <br />
              Independently owned and operated
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-gold font-black uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                { name: "Calculators", href: "/calculators" },
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/50 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gold font-black uppercase tracking-widest text-xs mb-8">Services</h4>
            <ul className="space-y-4">
              {["Residential Mortgages", "Commercial Financing", "Private Mortgages", "First Time Buyers", "Refinancing"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white/50 hover:text-white transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-gold font-black uppercase tracking-widest text-xs mb-8">Contact Us</h4>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <Phone className="text-gold shrink-0" size={18} />
              <span>647-405-6468</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <Mail className="text-gold shrink-0" size={18} />
              <span>wraith.paras@gmail.com</span>
            </div>
            <div className="pt-4">
              <h4 className="text-gold font-black uppercase tracking-widest text-[10px] mb-4">Service Areas</h4>
              <p className="text-white/30 text-[10px] leading-relaxed">
                Toronto, Brampton, Mississauga, Markham, Vaughan, Oakville, Richmond Hill, & the GTA.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">
              © 2026 Hopewell Mortgages. All rights reserved.
            </p>
            <p className="text-white/20 text-[9px] uppercase tracking-[0.2em] font-medium">
              Designed by <span className="text-gold/50">growfymedia</span>
            </p>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-white/30">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
