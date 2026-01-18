import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Mortgage Services Ontario",
  description: "Explore our comprehensive mortgage solutions in Ontario. From first-time home buyers to commercial financing and private lending.",
  openGraph: {
    title: "Mortgage Services Ontario | Hopewell Mortgages",
    description: "Residential, Commercial & Private Mortgage Solutions.",
    url: "https://hopewellmortgages.ca/services",
  }
};
import Footer from "../components/Footer";
import ServicesSection from "../components/ServicesSection";
import { ArrowRight, CheckCircle2, Shield, Zap, Users, Landmark } from "lucide-react";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white font-roboto">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-black pt-48 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/75 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Commercial Buildings" 
            className="w-full h-full object-cover grayscale opacity-40"
          />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[150px] -mr-80 -mt-80" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-sm font-black tracking-[0.4em] text-gold uppercase mb-6 animate-in fade-in slide-in-from-bottom-4">Our Services</h2>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-merriweather text-white leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 font-extrabold shadow-sm">
              Expert <span className="text-gold italic">Financing</span> <br />
              for Every Need
            </h1>
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              From first-time home buyers to seasoned commercial investors, we provide 
              tailored mortgage solutions with access to over 117+ lending partners.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid (Reusing the component but with extra context) */}
      <ServicesSection />

      {/* Process Section */}
      <section className="py-32 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-black tracking-[0.4em] text-gold uppercase mb-6">Our Process</h2>
            <h3 className="text-4xl md:text-5xl font-merriweather font-extrabold text-black mb-8">Four Simple Steps to <br />Your <span className="text-gold italic">Mortgage</span></h3>
            <p className="text-black/50 text-lg leading-relaxed font-medium">We've streamlined the mortgage journey to ensure every milestone is met with clarity, speed, and precision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "A deep dive into your goals and financial situation to build your profile.", icon: Users },
              { step: "02", title: "Strategy", desc: "Accessing 117+ lenders to find the specific product that fits your needs.", icon: Shield },
              { step: "03", title: "Approval", desc: "Expert handling of documentation to secure your lender commitment fast.", icon: Zap },
              { step: "04", title: "Funding", desc: "Finalizing the legal details and moving you closer to your property goals.", icon: Landmark },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="bg-white p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 h-full transition-all hover:-translate-y-3 hover:shadow-2xl duration-500">
                  <div className="text-7xl font-black text-gold/5 absolute top-6 right-10 group-hover:text-gold/10 transition-colors">
                    {item.step}
                  </div>
                  <div className="h-16 w-16 bg-black rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg group-hover:bg-gold transition-colors duration-500">
                    <item.icon size={28} />
                  </div>
                  <h4 className="text-2xl font-black text-black mb-4">{item.title}</h4>
                  <p className="text-black/50 text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="text-gold/20" size={32} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Private Mortgage Section */}
      <section className="py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="bg-black rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-2xl">
             <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gold/5 blur-[150px] -mr-96 -mb-96" />
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
                <div className="space-y-10">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30">
                    <span className="text-gold text-xs font-black tracking-[0.3em] uppercase">Featured Specialization</span>
                  </div>
                  <h3 className="text-5xl md:text-7xl font-merriweather font-extrabold mb-8 leading-tight">
                    Private <br /><span className="text-gold italic">Mortgage</span> Solutions
                  </h3>
                  <p className="text-white/50 text-xl leading-relaxed font-medium">
                    When traditional banks say no, we say yes. Our private lending network 
                    specializes in equity-based approvals with minimal documentation and 
                    ultra-fast funding turnarounds.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      "Fast 24-48 Hour Approvals",
                      "Interest-Only Payments",
                      "Poor Credit Support",
                      "Flexible Exit Strategies"
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-4 group">
                        <div className="h-8 w-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                          <CheckCircle2 className="text-gold group-hover:text-white" size={16} />
                        </div>
                        <span className="font-bold text-white/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-8">
                    <a 
                      href="/services/private-mortgage" 
                      className="gold-btn inline-flex items-center gap-4 px-12 py-6 rounded-2xl text-lg font-black text-white hover:scale-105 transition-all shadow-[0_20px_50px_rgba(189,145,15,0.3)]"
                    >
                      LEARN MORE ABOUT PRIVATE LENDING
                      <ArrowRight size={22} />
                    </a>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gold/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative aspect-[4/5] rounded-[3rem] bg-gray-900 overflow-hidden shadow-2xl border border-white/10">
                    <img 
                      src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop" 
                      alt="Premium Real Estate" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute bottom-12 left-12 right-12 text-center">
                       <Landmark size={64} className="text-gold mx-auto mb-6 opacity-80" />
                       <p className="text-gold text-xs font-black uppercase tracking-[0.4em]">Fast Equity Access</p>
                    </div>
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
