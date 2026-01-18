import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import { Phone, ArrowRight, Calculator } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hopewell Mortgages | Expert Solutions in Ontario",
  description: "Secure the most competitive mortgage rates in Ontario with professional guidance. Expert solutions for residential, commercial, and private financing.",
};
import LogoCarousel from "./components/LogoCarousel";
import WhyUsSection from "./components/WhyUsSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen font-roboto">
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
        
        {/* Animated Shapes */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/10 blur-[120px] rounded-full animate-pulse delay-700" />

        <div className="relative z-10 text-center px-6 max-w-5xl -mt-16 sm:-mt-20 lg:mt-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="text-gold text-xs font-black tracking-[0.3em] uppercase">
              Premier Mortgage Specialists
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-merriweather text-white mb-8 tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 font-extrabold">
            Expert Financing <br />
            <span className="text-transparent bg-clip-text bg-gold-gradient italic pr-4">
              Tailored To You
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            Secure the most competitive rates with professional guidance for residential, 
            commercial, and private lending solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
            <Link 
              href="/contact"
              className="gold-btn group relative px-10 py-5 rounded-2xl text-lg font-black text-white shadow-[0_20px_50px_rgba(189,145,15,0.3)] flex items-center gap-3"
            >
              GET APPROVED NOW
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="tel:+16474056468"
              className="px-10 py-5 rounded-2xl text-lg font-black text-white border-2 border-white/20 hover:bg-white hover:text-black hover:border-white/40 transition-all backdrop-blur-md flex items-center gap-3"
            >
              <Phone size={20} />
              TALK TO AN EXPERT
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30">
          <span className="text-[10px] font-black tracking-[0.5em] uppercase">Scroll</span>
          <div className="h-12 w-[2px] bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* SECTION 2: LOGO CAROUSEL */}
      <LogoCarousel />

      <ServicesSection />

      {/* SECTION 3: WHY US */}
      <WhyUsSection />

      {/* SECTION: CALCULATOR CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[120px] rounded-full" />
        </div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="bg-[#F9FAFB] border border-gray-100 rounded-[3rem] p-10 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 mb-8">
                <Calculator size={16} className="text-gold" />
                <span className="text-gold text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase">Planning Tools</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-merriweather font-extrabold text-black mb-6 leading-tight">
                Found Your Home? <br />
                <span className="text-gold italic">Calculate Your Payment.</span>
              </h2>
              
              <p className="text-lg md:text-xl text-black/50 leading-relaxed font-medium mb-10 max-w-xl mx-auto lg:mx-0">
                Use our professional mortgage calculator to estimate your monthly payments, interest, and affordability instantly.
              </p>

              <Link 
                href="/calculators"
                className="gold-btn group inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-lg font-black text-white shadow-[0_20px_50px_rgba(189,145,15,0.3)] transition-transform hover:scale-105"
              >
                USE CALCULATOR NOW
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="relative group hidden lg:block">
              <div className="absolute -inset-4 bg-gold/10 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative h-80 w-80 bg-white border-2 border-gray-100 rounded-[3rem] flex flex-col items-center justify-center p-10 text-center rotate-3 group-hover:rotate-0 transition-transform duration-700 shadow-xl">
                <div className="h-20 w-20 rounded-2xl bg-gold-gradient flex items-center justify-center text-white mb-8 shadow-2xl">
                  <Calculator size={40} />
                </div>
                <div className="space-y-3 w-full">
                  <div className="h-2 w-full bg-gray-100 rounded-full" />
                  <div className="h-2 w-3/4 bg-gray-100 rounded-full" />
                  <div className="h-2 w-1/2 bg-gold/20 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
