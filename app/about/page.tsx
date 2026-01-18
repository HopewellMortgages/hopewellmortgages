import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Hopewell Mortgages | Expert Brokerage in Ontario",
  description: "Learn about Hopewell Mortgages, our mission, values, and our commitment to providing transparent and expert financial guidance. Led by Principal Broker Parasdeep Singh.",
  openGraph: {
    title: "About Hopewell Mortgages | Trusted Experts",
    description: "Our mission, values, and commitment to you. Led by Parasdeep Singh, Principal Broker.",
    url: "https://hopewellmortgages.ca/about",
    images: ["/assets/images/hopewellmortgages_logo_white.png"]
  }
};
import Footer from "../components/Footer";
import { Shield, Target, Award, Users, CheckCircle2, Phone } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-black pt-32 sm:pt-48 pb-20 sm:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
            alt="Hopewell Mortgages Background" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[150px] -mr-80 -mt-80" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="max-w-4xl text-center sm:text-left">
            <h2 className="text-xs sm:text-sm font-black tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-4">Our Legacy</h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-merriweather text-white leading-[1.1] mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 font-extrabold shadow-sm">
              Experience Meets <br className="hidden sm:block" />
              <span className="text-gold italic">Integrity</span>
            </h1>
            <p className="text-lg sm:text-2xl text-white/60 leading-relaxed max-w-2xl mx-auto sm:mx-0 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              At Hopewell Mortgages, we don't just secure loans; we build financial futures. 
              Our mission is to simplify the complex world of Canadian financing with 
              unwavering transparency and expert precision.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="pt-16 sm:pt-32 pb-0 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-24 items-end">
            <div className="relative w-full lg:-mb-1">
               <img 
                 src="/assets/images/whyus_3.png" 
                 alt="Parasdeep Singh - Principal Broker" 
                 className="w-full h-auto block lg:scale-150 lg:origin-bottom"
               />
            </div>
            
            <div className="space-y-8 sm:space-y-10 text-center sm:text-left pb-16 sm:pb-32">
              <div className="space-y-4 sm:space-y-6">
                <h3 className="text-3xl sm:text-5xl font-roboto font-black text-black leading-tight">Expertise Built Over <br className="sm:hidden" /><span className="text-gold">7+ Years</span></h3>
                <p className="text-black/60 text-base sm:text-lg leading-relaxed font-medium">
                  Led by Parasdeep Singh, a veteran Principal Broker, our team specializes in bridging 
                  the gap between traditional bank limitations and your financial goals.
                </p>
                <p className="text-black/40 text-sm sm:text-base leading-relaxed">
                  We understand that every client’s story is unique. Whether you’re a first-time homebuyer, 
                  an investor looking for commercial growth, or someone needing the flexibility of 
                  private lending, we provide the strategic insight necessary to navigate Ontario's 
                  fast-paced market.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                {[
                  { title: "Residential", value: "Expert" },
                  { title: "Commercial", value: "Specialist" },
                  { title: "Private", value: "Leader" },
                  { title: "Equity", value: "Expert" }
                ].map((skill) => (
                  <div key={skill.title} className="p-4 sm:p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-gold/30 transition-colors">
                    <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-black/30 mb-1 sm:mb-2">{skill.title}</p>
                    <p className="text-base sm:text-lg font-black text-black">{skill.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-5xl font-roboto font-black text-black mb-4 sm:mb-6">Our Core Values</h2>
            <p className="text-black/50 text-base sm:text-lg font-medium">The pillars of our commitment to you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              { icon: Shield, title: "Unwavering Integrity", desc: "No hidden fees, no jargon. We operate with radical transparency at every step of your application." },
              { icon: Target, title: "Precision Strategy", desc: "We don't just find rates; we engineer financial solutions that optimize your long-term wealth." },
              { icon: Award, title: "Top-Tier Expertise", desc: "Access the same elite insights as institutional investors through our licensed mortgage experts." },
            ].map((item) => (
              <div key={item.title} className="p-8 sm:p-12 bg-white rounded-[2rem] sm:rounded-[3rem] border border-gray-100 hover:shadow-2xl transition-all duration-500 group text-center sm:text-left items-center sm:items-start flex flex-col sm:block">
                <div className="h-16 w-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                  <item.icon size={32} />
                </div>
                <h4 className="text-xl sm:text-2xl font-roboto font-black text-black mb-4">{item.title}</h4>
                <p className="text-black/50 text-sm sm:text-base leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(189,145,15,0.05),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
            {[
              { label: "Lending Partners", value: "117+" },
              { label: "Years Experience", value: "7+" },
              { label: "Happy Clients", value: "1k+" },
              { label: "Funding Volume", value: "$500M+" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl sm:text-6xl font-black text-gold mb-1 sm:mb-2">{stat.value}</div>
                <div className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing Info */}
      <section className="py-20 sm:py-32 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-16 w-16 bg-gold/10 rounded-3xl flex items-center justify-center text-gold mx-auto mb-8 sm:mb-10">
            <Shield size={32} />
          </div>
          <h3 className="text-3xl sm:text-4xl font-roboto font-black text-black mb-6 sm:mb-8 leading-tight">Regulated, Licensed & Trusted</h3>
          <p className="text-black/50 text-base sm:text-lg leading-relaxed mb-10 sm:mb-12 font-medium px-4 sm:px-0">
            Hopewell Mortgages (Lic no. 13783) is fully licensed and 
            regulated by the relevant provincial financial authorities. We adhere to the 
            highest standards of professional conduct and ethical lending practices 
            as an independently owned and operated brokerage.
          </p>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-6 sm:gap-12">
            {[
              "Licensed Brokerage",
              "Compliant Lending",
              "Industry Certified",
              "Ontario Verified"
            ].map((text) => (
              <div key={text} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-[10px] sm:text-sm font-black uppercase tracking-widest text-black/30">
                <CheckCircle2 size={18} className="text-gold" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 sm:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 top-0 left-0" />
        <div className="mx-auto max-w-7xl px-6 relative z-10 text-center">
          <h2 className="text-3xl sm:text-6xl font-merriweather text-white font-extrabold mb-8 sm:mb-12 leading-tight">
            Experience the <br className="sm:hidden" /><span className="text-gold italic">Hopewell Advantage</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <Link 
              href="/contact"
              className="gold-btn w-full sm:w-auto px-10 sm:px-12 py-5 sm:py-6 rounded-2xl text-lg sm:text-xl font-black text-white flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(189,145,15,0.3)] hover:scale-105 transition-all"
            >
              GET STARTED NOW
            </Link>
            <a 
              href="tel:+16474056468"
              className="w-full sm:w-auto px-10 sm:px-12 py-5 sm:py-6 rounded-2xl text-lg sm:text-xl font-black text-white border-2 border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-3"
            >
              <Phone size={24} />
              TALK TO AN EXPERT
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
