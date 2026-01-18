import React from "react";
import { ShieldCheck, Zap, Heart, Award, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PrivateWhyUs({ onApplyNow }: { onApplyNow?: () => void }) {
  return (
    <section className="bg-white py-32 overflow-hidden relative">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[100px] rounded-full -ml-48 -mb-48" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Image Side - Blended Look */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Soft Glow Backgrounds */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold/10 blur-[120px] rounded-full" />
            
            <div className="relative w-full max-w-[500px] group">
              {/* Image Container with Soft Blending */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src="/assets/images/family_image.png" 
                  alt="Happy Family" 
                  className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105 [mask-image:linear-gradient(to_bottom,black_75%,transparent_98%),linear-gradient(to_left,black_75%,transparent_98%),linear-gradient(to_right,black_75%,transparent_98%),linear-gradient(to_top,black_75%,transparent_98%)] [mask-composite:intersect]"
                  style={{ objectPosition: 'center right' }}
                />
                
                {/* Surface Blending Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-transparent opacity-20" />
              </div>
              
              {/* Floating Floating Elements with Glassmorphism */}
              <div className="absolute -bottom-10 -left-10 bg-white/60 backdrop-blur-xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/40 max-w-[280px] group-hover:translate-x-2 transition-transform duration-700">
                <p className="text-black/80 text-xs font-semibold leading-relaxed italic">
                  "They understood our unique situation when the big banks didn't even listen."
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-0.5 w-6 bg-gold/40" />
                  <span className="text-[10px] font-black text-gold uppercase tracking-wider">Verified Homeowner</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <div className="lg:col-span-6 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-3 bg-gold/10 px-4 py-2 rounded-full border border-gold/20">
                <span className="text-xs font-black text-gold uppercase tracking-[0.2em]">Why Choose Us</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-merriweather font-extrabold text-black leading-tight tracking-tight">
                Securing Your Future, <span className="text-gold italic underline decoration-gold/20 underline-offset-8">One Step At A Time</span>
              </h2>
              
              <p className="text-lg text-black/50 leading-relaxed font-medium">
                Standard banks look at credit scores; we look at your property's potential. Our private solutions bridge the gap when traditional financing falls short.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                className="group p-5 rounded-2xl bg-[#F9FAFB] border border-gray-100 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_15px_30px_rgba(189,145,15,0.05)]"
              >
                <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-gold-gradient group-hover:text-white transition-all duration-500">
                  <Zap size={20} />
                </div>
                <h3 className="text-lg font-black text-black mb-2">Instant Liquidity</h3>
                <p className="text-[11px] text-black/40 font-bold leading-relaxed">
                  Access your home equity in days, not weeks. Perfect for urgent needs.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                className="group p-5 rounded-2xl bg-[#F9FAFB] border border-gray-100 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_15px_30px_rgba(189,145,15,0.05)]"
              >
                <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-gold-gradient group-hover:text-white transition-all duration-500">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="text-lg font-black text-black mb-2">Equity-First</h3>
                <p className="text-[11px] text-black/40 font-bold leading-relaxed">
                  Bad credit? No income proof? No problem. We lend based on property value.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
                className="group p-5 rounded-2xl bg-[#F9FAFB] border border-gray-100 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_15px_30px_rgba(189,145,15,0.05)]"
              >
                <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-gold-gradient group-hover:text-white transition-all duration-500">
                  <Heart size={20} />
                </div>
                <h3 className="text-lg font-black text-black mb-2">Exit Strategies</h3>
                <p className="text-[11px] text-black/40 font-bold leading-relaxed">
                  We don't just lend; we help you transition back to traditional banks.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
                className="group p-5 rounded-2xl bg-[#F9FAFB] border border-gray-100 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_15px_30px_rgba(189,145,15,0.05)] flex flex-col justify-center items-center text-center bg-gold/5 border-dashed border-gold/30"
              >
                <div className="space-y-3">
                  <h4 className="text-sm font-black text-black uppercase tracking-widest leading-none">Ready to Start?</h4>
                  <button 
                    onClick={onApplyNow}
                    className="gold-btn px-5 py-2.5 rounded-lg text-[10px] font-black text-white flex items-center gap-2 mx-auto"
                  >
                    APPLY NOW <ArrowUpRight size={12} />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
