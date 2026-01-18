"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle2, ArrowLeft, Phone, Mail, Calendar } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white font-roboto">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gold/10 text-gold mb-8"
          >
            <CheckCircle2 size={48} />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-roboto font-black text-black mb-6"
          >
            Thank You for <span className="text-gold">Applying!</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-black/60 font-medium mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Your application has been successfully received. Our team of expert mortgage brokers is now reviewing your details and will contact you within <span className="text-black font-bold">24 hours</span>.
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8 rounded-3xl border-2 border-gold/10 bg-white shadow-xl shadow-gold/5"
            >
              <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center text-white mb-6">
                <Calendar size={24} />
              </div>
              <h3 className="font-black text-xl mb-2">Next Steps</h3>
              <p className="text-black/50 text-sm leading-relaxed">A specialist will reach out via phone or email to discuss your options and required documents.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 rounded-3xl border-2 border-gold/10 bg-white shadow-xl shadow-gold/5"
            >
              <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center text-white mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-black text-xl mb-2">Call Us Now</h3>
              <p className="text-black/50 text-sm leading-relaxed">Don't want to wait? Call us directly at <span className="text-gold font-bold">647-405-6468</span> for immediate assistance.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="p-8 rounded-3xl border-2 border-gold/10 bg-white shadow-xl shadow-gold/5"
            >
              <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center text-white mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-black text-xl mb-2">Check Email</h3>
              <p className="text-black/50 text-sm leading-relaxed">Keep an eye on your inbox. We'll send helpful mortgage tips while you wait for your approval.</p>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-black/40 hover:text-gold font-bold uppercase tracking-widest text-sm transition-colors"
            >
              <ArrowLeft size={18} /> Back to Homepage
            </Link>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
