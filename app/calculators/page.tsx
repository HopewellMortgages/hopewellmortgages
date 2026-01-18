import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mortgage Payment Calculator Canada",
  description: "Use our professional mortgage calculator to estimate your monthly payments, interest, and affordability in Ontario.",
  openGraph: {
    title: "Mortgage Payment Calculator Canada | Hopewell Mortgages",
    description: "Estimate your monthly payments and affordability instantly.",
    url: "https://hopewellmortgages.ca/calculators",
  }
};
import Footer from "../components/Footer";
import MortgageCalculator from "../components/MortgageCalculator";
import { Phone } from "lucide-react";

export default function CalculatorsPage() {
  return (
    <main className="min-h-screen bg-[#F9FAFB] font-roboto">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-black pt-32 sm:pt-48 pb-20 sm:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop" 
            alt="Financial Analysis" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[150px] -mr-80 -mt-80" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="max-w-4xl text-center sm:text-left">
            <h2 className="text-xs sm:text-sm font-black tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-4">Financial Analysis & Professional Tools</h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-merriweather text-white leading-[1.1] mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 font-extrabold shadow-sm">
              Mortgage <span className="text-gold italic">Precision</span>
            </h1>
            <p className="text-lg sm:text-2xl text-white/60 leading-relaxed max-w-2xl mx-auto sm:mx-0 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Planning your next move is easier with the right numbers. Use our professional mortgage tools 
              to estimate payments and secure your financial future.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section with Glass Effect */}
      <section className="py-12 sm:py-24 relative">
        <div className="absolute top-0 left-0 right-0 h-48 sm:h-96 bg-gradient-to-b from-black to-transparent z-0" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] sm:rounded-[3rem] p-4 sm:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-white/20">
            <MortgageCalculator />
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="pb-20 sm:pb-32 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-20 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-24 items-center">
              <div className="space-y-8 sm:space-y-10">
                <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
                  <h3 className="text-3xl sm:text-5xl font-black text-black leading-tight">Navigating Your <span className="text-gold">Mortgage Numbers</span></h3>
                  <p className="text-black/50 text-base sm:text-lg leading-relaxed font-medium">
                    Calculating your payment is the first step. Understanding the variables helps you make a smarter financial commitment.
                  </p>
                </div>
                
                <div className="space-y-6 sm:space-y-8">
                  {[
                    { title: "Strategic Down Payment", desc: "In Canada, 5% is the minimum for the first $500k. Increasing this reduces your loan amount and interest paid over time." },
                    { title: "Amortization Impact", desc: "Standard is 25 years. A shorter amortization increases monthly payments but saves thousands in interest costs." },
                    { title: "CMHC Insurance", desc: "Required for down payments under 20%. This protects the lender and allows you to secure lower interest rates." },
                  ].map((item, idx) => (
                    <div key={item.title} className="flex flex-col sm:flex-row gap-4 sm:gap-6 group text-center sm:text-left items-center sm:items-start">
                      <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl sm:rounded-2xl bg-gold/10 flex items-center justify-center text-gold font-black group-hover:bg-gold group-hover:text-white transition-all duration-300">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-black text-black mb-1 sm:mb-2">{item.title}</h4>
                        <p className="text-black/50 leading-relaxed text-sm font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative mt-8 sm:mt-0">
                <div className="absolute -inset-10 bg-gold/5 blur-3xl rounded-full" />
                <div className="relative aspect-square rounded-[2rem] sm:rounded-[3rem] bg-gray-900 overflow-hidden shadow-2xl group">
                   <img 
                     src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop" 
                     alt="Expert Advice" 
                     className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                   <div className="absolute bottom-8 sm:bottom-12 left-8 sm:left-12 right-8 sm:left-12 text-center">
                     <p className="text-gold text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] mb-2 sm:mb-4">Personalized Advice</p>
                     <h4 className="text-2xl sm:text-3xl font-merriweather text-white font-black leading-tight">Need a professional affordability audit?</h4>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Approval CTA */}
      <section className="py-20 sm:py-32 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 mb-6 sm:mb-8">
            <span className="text-gold text-[10px] sm:text-xs font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase">Take the Next Step</span>
          </div>
          <h2 className="text-3xl sm:text-6xl font-merriweather text-black font-extrabold mb-6 sm:mb-8 leading-tight">
            Found Your Numbers? <span className="text-gold italic">Get Pre-Approved.</span>
          </h2>
          <p className="text-lg sm:text-xl text-black/50 mb-10 sm:mb-12 max-w-2xl mx-auto font-medium leading-relaxed px-4">
            A pre-approval gives you the confidence to house-hunt with certainty. 
            Our team handles the heavy lifting so you get the best market rates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link 
              href="/contact"
              className="gold-btn w-full sm:w-auto px-8 sm:px-12 py-5 sm:py-6 rounded-2xl text-lg sm:text-xl font-black text-white shadow-[0_20px_50px_rgba(189,145,15,0.3)] hover:scale-105 transition-all"
            >
              GET PRE-APPROVED
            </Link>
            <a 
              href="tel:+16474056468"
              className="w-full sm:w-auto px-8 sm:px-12 py-5 sm:py-6 rounded-2xl text-lg sm:text-xl font-black text-black border-2 border-black/10 hover:bg-black hover:text-white transition-all flex items-center justify-center gap-3"
            >
              <Phone size={20} />
              TALK TO AN EXPERT
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
