import React from "react";
import { Home, Building2, Landmark, ShieldCheck, Zap, UserCheck } from "lucide-react";

const services = [
  {
    title: "Residential Mortgages",
    desc: "Buying your first home or upgrading? We find the best rates for your primary residence.",
    icon: Home,
  },
  {
    title: "Commercial Financing",
    desc: "Custom lending solutions for office buildings, retail spaces, and industrial properties.",
    icon: Building2,
  },
  {
    title: "Private Mortgages",
    desc: "Flexible, equity-based lending for unique situations and fast approvals.",
    icon: Landmark,
  },
  {
    title: "Equity Takeouts",
    desc: "Unlock the value in your property to consolidate debt or invest in new opportunities.",
    icon: Zap,
  },
  {
    title: "Refinancing",
    desc: "Lower your monthly payments or change your mortgage terms to fit your life.",
    icon: ShieldCheck,
  },
  {
    title: "Self-Employed",
    desc: "Specialized programs for business owners who may not fit traditional bank criteria.",
    icon: UserCheck,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-20 text-center md:text-left items-center md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-xs sm:text-sm font-black tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase mb-4 sm:mb-6">Our Expertise</h2>
            <h3 className="text-5xl md:text-6xl font-merriweather font-extrabold text-black leading-tight">
              Comprehensive <span className="text-gold italic">Mortgage</span> Solutions
            </h3>
          </div>
          <p className="text-base sm:text-lg text-black/50 max-w-sm leading-relaxed">
            We provide a wide range of financing options tailored to your specific financial goals and situation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div 
              key={service.title}
              className="group p-10 rounded-[2.5rem] bg-[#F9FAFB] border border-transparent hover:border-gold/20 hover:bg-white hover:shadow-[0_30px_70px_rgba(0,0,0,0.05)] transition-all duration-500"
            >
              <div className="relative mb-8">
                {/* Gold Glow Background */}
                <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative h-16 w-16 rounded-2xl bg-gold-gradient flex items-center justify-center text-white shadow-[0_10px_25px_rgba(189,145,15,0.25)] group-hover:scale-110 group-hover:shadow-[0_15px_35px_rgba(189,145,15,0.4)] transition-all duration-500">
                  <service.icon size={30} strokeWidth={1.5} className="drop-shadow-sm" />
                </div>
              </div>
              
              <h4 className="text-2xl font-black text-black mb-4">{service.title}</h4>
              <p className="text-black/50 leading-relaxed mb-8">
                {service.desc}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-sm font-black tracking-widest uppercase text-black group-hover:text-gold transition-colors">
                Learn More
                <div className="h-[2px] w-4 bg-black group-hover:bg-gold transition-all group-hover:w-8" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
