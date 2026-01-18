"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import LogoCarousel from "../../components/LogoCarousel";
import PrivateWhyUs from "../../components/PrivateWhyUs";
import MortgageCalculator from "../../components/MortgageCalculator";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Landmark, 
  ArrowRight, 
  FileText, 
  AlertCircle,
  Star,
  CreditCard,
  ChevronDown,
  Phone,
  Calculator,
  DollarSign,
  ClipboardCheck,
  MessageCircle,
  CheckSquare,
  TrendingUp,
  X,
  Home,
  Briefcase
} from "lucide-react";

const TrustindexLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 5L12 22V50C12 73 50 92 50 92C50 92 88 73 88 50V22L50 5Z" fill="url(#gold-gradient-trust)" />
    <path d="M50 28L56.5 41L71 43L60.5 53L63 67L50 60L37 67L39.5 53L29 43L43.5 41L50 28Z" fill="white" />
    <defs>
      <linearGradient id="gold-gradient-trust" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BD910F" />
        <stop offset="50%" stopColor="#F9D976" />
        <stop offset="100%" stopColor="#BD910F" />
      </linearGradient>
    </defs>
  </svg>
);

export default function LandingPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCalcModalOpen, setIsCalcModalOpen] = useState(false);

  React.useEffect(() => {
    if (isModalOpen || isCalcModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen, isCalcModalOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ApplicationForm = ({ isModal = false }: { isModal?: boolean }) => {
    const router = useRouter();
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'duplicate'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      const formData = new FormData(e.currentTarget);
      
      // 1. Honeypot check (Anti-bot)
      if (formData.get('website')) {
        console.log('Bot detected');
        return;
      }

      // 2. Duplicate Check (Anti-spam)
      const email = formData.get('email') as string;
      const phone = formData.get('phone') as string;
      const lastSub = localStorage.getItem('last_mortgage_sub');
      const now = Date.now();

      if (lastSub) {
        const { timestamp, lastEmail, lastPhone } = JSON.parse(lastSub);
        // Block if same email/phone within 1 hour
        if ((lastEmail === email || lastPhone === phone) && (now - timestamp < 3600000)) {
          setStatus('duplicate');
          return;
        }
      }

      // 3. Phone Validation
      const phoneClean = phone.replace(/\D/g, '');
      if (phoneClean.length < 10) {
        alert("Please enter a valid 10-digit phone number.");
        return;
      }

      setStatus('submitting');
      const googleFormUrl = "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdo0kFTNk9PFsfQZPaWMR3QOaWKvRdNSs5JxYWGIukYl8RN6g/formResponse";

      const data = new URLSearchParams();
      data.append('entry.651578204', formData.get('full_name') as string);
      data.append('entry.1054334643', email);
      data.append('entry.1734341471', phone);
      data.append('entry.597591016', formData.get('address') as string);

      try {
        await fetch(googleFormUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: data,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        });

        // Save to localStorage to prevent duplicates
        localStorage.setItem('last_mortgage_sub', JSON.stringify({
          timestamp: now,
          lastEmail: email,
          lastPhone: phone
        }));

        router.push('/thank-you');
      } catch (error) {
        console.error('Submission error:', error);
        setStatus('error');
      }
    };

    return (
      <div className={`${isModal ? "" : "relative"} bg-white rounded-3xl overflow-hidden ${isModal ? "" : "shadow-[0_20px_80px_rgba(189,145,15,0.15)] border-2 border-gold/10"}`}>
        {/* Form Header */}
        <div className="bg-gold-gradient p-7 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 blur-3xl -ml-20 -mb-20" />
          <h3 className="text-2xl font-black text-white tracking-tight relative z-10 mb-1">Get Approved Today</h3>
          <p className="text-white/80 text-[10px] font-black uppercase tracking-[0.25em] relative z-10">Fast & Secure Process</p>
          {isModal && (
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors z-20"
            >
              <X size={24} />
            </button>
          )}
        </div>
        
        <div className="p-8 space-y-5">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Honeypot field - hidden from users */}
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-black ml-1">Full Name <span className="text-gold">*</span></label>
              <input 
                name="full_name"
                type="text" 
                required
                placeholder="Enter your Full Name" 
                className="w-full bg-white border-2 border-gray-300 rounded-lg p-3.5 text-sm font-medium focus:outline-none focus:border-gold transition-all text-black placeholder:text-gray-400"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-black ml-1">Email <span className="text-gold">*</span></label>
              <input 
                name="email"
                type="email" 
                required
                placeholder="Email" 
                className="w-full bg-white border-2 border-gray-300 rounded-lg p-3.5 text-sm font-medium focus:outline-none focus:border-gold transition-all text-black placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-black ml-1">Your Phone Number <span className="text-gold">*</span></label>
              <div className="flex gap-2">
                <select className="bg-white border-2 border-gray-300 rounded-lg px-3 py-3.5 text-sm font-medium focus:outline-none focus:border-gold transition-all text-black">
                  <option>CA +1</option>
                </select>
                <input 
                  name="phone"
                  type="tel" 
                  required
                  placeholder="Valid Canadian Phone Number" 
                  className="flex-1 bg-white border-2 border-gray-300 rounded-lg p-3.5 text-sm font-medium focus:outline-none focus:border-gold transition-all text-black placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-black ml-1">Property Address</label>
              <input 
                name="address"
                type="text" 
                placeholder="" 
                className="w-full bg-white border-2 border-gray-300 rounded-lg p-3.5 text-sm font-medium focus:outline-none focus:border-gold transition-all text-black placeholder:text-gray-400"
              />
            </div>
            
            <button 
              type="submit"
              disabled={status === 'submitting'}
              className="gold-btn w-full text-white py-4 rounded-lg font-bold text-sm hover:shadow-2xl hover:shadow-gold/40 transition-all mt-6 disabled:opacity-50"
            >
              {status === 'submitting' ? 'Processing...' : 'Apply Now - Get Approved!'}
            </button>

            {status === 'duplicate' && (
              <p className="text-amber-600 text-[10px] text-center font-bold bg-amber-50 p-2 rounded-lg">
                An application with this email/phone was recently submitted. Please wait a while before applying again.
              </p>
            )}

            {status === 'error' && (
              <p className="text-red-500 text-[10px] text-center font-bold">
                Something went wrong. Please try again or call us.
              </p>
            )}

            <p className="text-[9px] text-center text-black/30 font-bold uppercase tracking-wide leading-relaxed pt-2">
              * By clicking you agree to be contacted regarding your inquiry.
            </p>
          </form>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-white pb-24 lg:pb-0 font-roboto">
      <Navbar onCalcClick={() => setIsCalcModalOpen(true)} />

      {/* Hero Header */}
      <section id="home" className="relative pt-32 md:pt-32 lg:pt-48 pb-16 md:pb-32 overflow-hidden bg-white">
        {/* Background Image with Light Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.1]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-white" />
        
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-between">
            {/* Left Content */}
            <div className="flex-1 space-y-8 md:space-y-12 text-left animate-in fade-in fill-mode-both duration-700">
              <div>
                <h1 className="text-[2.6rem] sm:text-5xl lg:text-5xl xl:text-6xl font-merriweather text-gold font-extrabold leading-tight tracking-tighter mb-6 text-center lg:text-left">
                  <span className="block sm:inline lg:whitespace-nowrap">Private Mortgage </span>
                  <span className="block sm:inline">Lenders <br className="hidden sm:block" /> Ontario</span>
                  <span className="block sm:inline"> Fast Approvals</span>
                </h1>
                <h2 className="font-roboto text-xl sm:text-2xl md:text-3xl font-bold text-black text-center lg:text-left">
                  Access Up to 80% of Your Home's Equity with a Private Mortgage
                </h2>
              </div>
              
              <div className="grid grid-cols-2 gap-2 sm:gap-4 text-left max-w-2xl lg:mx-0">
                <div className="flex items-center gap-2 sm:gap-3 group p-2 sm:p-3 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gold-gradient rounded-lg flex items-center justify-center text-white font-black shrink-0 text-[10px] sm:text-sm shadow-sm">
                    %
                  </div>
                  <span className="font-bold text-black/80 text-[10px] sm:text-xs md:text-sm leading-tight line-clamp-2">Low Interest Rates & <br className="hidden sm:block"/>Flexible Terms</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 group p-2 sm:p-3 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gold-gradient rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
                    <ShieldCheck className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="font-bold text-black/80 text-[10px] sm:text-xs md:text-sm leading-tight line-clamp-2">No GDS/TDS <br className="hidden sm:block"/>Requirements</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 group p-2 sm:p-3 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gold-gradient rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
                    <CreditCard className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="font-bold text-black/80 text-[10px] sm:text-xs md:text-sm leading-tight line-clamp-2">Flexible Credit <br className="hidden sm:block"/>Types Accepted</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 group p-2 sm:p-3 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 bg-gold-gradient rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="font-bold text-black/80 text-[10px] sm:text-xs md:text-sm leading-tight line-clamp-2">Fast Approvals <br className="hidden sm:block"/>Within 24 Hours</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start lg:items-start gap-6 md:gap-8 pt-2">
                {/* Trust Index Card with Apply Now Button below it on Desktop and Mobile */}
                <div className="flex flex-col items-start gap-8 w-full sm:w-auto">
                  <div className="flex items-center gap-6 w-full sm:w-auto scale-110 origin-left">
                    <div className="h-12 w-12 md:h-14 md:w-14 shrink-0">
                       <TrustindexLogo className="w-full h-full drop-shadow-lg" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex gap-1.5 items-center mb-1.5">
                        {[1,2,3,4,5].map((i) => <Star key={i} size={14} className="text-gold fill-gold md:w-[16px] md:h-[16px]" />)}
                        <span className="ml-2 text-black text-sm md:text-base font-roboto font-bold">5.0</span>
                      </div>
                      <p className="text-black text-xs md:text-sm leading-none mb-1.5 tracking-tight font-roboto font-bold">Top Rated Service</p>
                      <p className="text-[9px] md:text-[10px] text-black/40 font-bold uppercase tracking-widest leading-none">Trustindex Verified</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="gold-btn w-full sm:w-auto px-10 py-5 rounded-2xl text-base md:text-lg font-black text-white flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300 animate-slow-pulse"
                    >
                      Apply Now - Get Approved! <ArrowRight size={20} />
                    </button>

                    <a 
                      href="tel:+16474056468"
                      className="hidden gold-btn w-full sm:w-auto px-10 py-5 rounded-2xl text-base md:text-lg font-black text-white flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300"
                    >
                      <Phone size={20} fill="white" />
                      Call Now to Get Approved!
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="hidden lg:block w-full lg:w-[420px] shrink-0 relative mt-8 lg:mt-0">
              <div className="absolute -inset-4 bg-gold/5 blur-3xl rounded-[3rem]" />
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>

      <LogoCarousel />

      <div id="about">
        <PrivateWhyUs onApplyNow={() => setIsModalOpen(true)} />
      </div>

      {/* Get Approved Section */}
      <section id="calculators" className="py-24 bg-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-merriweather font-extrabold text-black mb-6 leading-tight"
          >
            Expert <span className="text-gold italic">Private Lenders</span> in Ontario
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="text-lg md:text-xl text-black/50 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We connect you with the most reliable private mortgage lenders in Ontario. Get the funding you need with flexible terms and competitive rates.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
          >
            <a 
              href="tel:+16474056468"
              className="gold-btn px-10 py-5 rounded-2xl text-base md:text-lg font-black text-white flex items-center gap-3 shadow-xl shadow-gold/20 hover:scale-105 transition-transform"
            >
              <Phone size={20} fill="white" />
              Call Now to Get Approved!
            </a>
            <button 
              onClick={() => setIsCalcModalOpen(true)}
              className="px-10 py-5 rounded-2xl text-base md:text-lg font-black text-black border-2 border-gold hover:bg-gold hover:text-white transition-all flex items-center gap-3"
            >
              <Calculator size={20} />
              Mortgage Calculator
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          >
            <div className="group p-8 rounded-2xl bg-[#F9FAFB] border border-transparent hover:border-gold/20 hover:shadow-lg transition-all">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-14 w-14 mx-auto rounded-xl bg-gold-gradient flex items-center justify-center text-white shadow-[0_10px_25px_rgba(189,145,15,0.25)] group-hover:scale-110 transition-all duration-500">
                  <Clock size={24} strokeWidth={1.5} className="drop-shadow-sm" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-3">Fast Approval</h3>
              <p className="text-black/50 text-sm leading-relaxed">24-48 hours approval</p>
            </div>

            <div className="group p-8 rounded-2xl bg-[#F9FAFB] border border-transparent hover:border-gold/20 hover:shadow-lg transition-all">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-14 w-14 mx-auto rounded-xl bg-gold-gradient flex items-center justify-center text-white shadow-[0_10px_25px_rgba(189,145,15,0.25)] group-hover:scale-110 transition-all duration-500">
                  <DollarSign size={24} strokeWidth={1.5} className="drop-shadow-sm" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-3">Flexible Terms</h3>
              <p className="text-black/50 text-sm leading-relaxed">Customized solutions</p>
            </div>

            <div className="group p-8 rounded-2xl bg-[#F9FAFB] border border-transparent hover:border-gold/20 hover:shadow-lg transition-all">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-14 w-14 mx-auto rounded-xl bg-gold-gradient flex items-center justify-center text-white shadow-[0_10px_25px_rgba(189,145,15,0.25)] group-hover:scale-110 transition-all duration-500">
                  <ShieldCheck size={24} strokeWidth={1.5} className="drop-shadow-sm" />
                </div>
              </div>
              <h3 className="text-xl font-black text-black mb-3">Trusted Service</h3>
              <p className="text-black/50 text-sm leading-relaxed">7+ years experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="py-32 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-merriweather font-extrabold text-black mb-6 leading-tight"
            >
              Our Simple <span className="text-gold italic">4-Step</span> Process
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-black/50 max-w-3xl mx-auto leading-relaxed"
            >
              Get your private mortgage approved quickly with our easy process
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-gold/20 hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-gold-gradient flex items-center justify-center text-white text-2xl font-black shadow-lg">
                    1
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <ClipboardCheck size={24} className="text-gold" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-black mb-4">Submit Application</h3>
                <p className="text-sm text-black/50 mb-6 leading-relaxed">
                  Complete our simple online form or call us directly
                </p>
                <ul className="space-y-3">
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Fill out our secure online application form</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Provide basic property and financial information</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Upload required documents</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Get instant confirmation of submission</span>
                  </motion.li>
                </ul>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-gold/20 hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-gold-gradient flex items-center justify-center text-white text-2xl font-black shadow-lg">
                    2
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <MessageCircle size={24} className="text-gold" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-black mb-4">Initial Discussion</h3>
                <p className="text-sm text-black/50 mb-6 leading-relaxed">
                  We discuss your needs and review your situation
                </p>
                <ul className="space-y-3">
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>One-on-one consultation with mortgage specialist</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Review your financial goals and requirements</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Discuss property details and loan options</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Explain available mortgage solutions</span>
                  </motion.li>
                </ul>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-gold/20 hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-gold-gradient flex items-center justify-center text-white text-2xl font-black shadow-lg">
                    3
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <CheckSquare size={24} className="text-gold" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-black mb-4">Approval & Terms</h3>
                <p className="text-sm text-black/50 mb-6 leading-relaxed">
                  Receive approval and review mortgage terms
                </p>
                <ul className="space-y-3">
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Fast approval decision (24-48 hours)</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Customized mortgage terms presentation</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Interest rate and payment schedule</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Legal documentation review</span>
                  </motion.li>
                </ul>
              </div>
            </motion.div>

            {/* Step 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gold/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-gold/20 hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-gold-gradient flex items-center justify-center text-white text-2xl font-black shadow-lg">
                    4
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <TrendingUp size={24} className="text-gold" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-black mb-4">Funding & Closing</h3>
                <p className="text-sm text-black/50 mb-6 leading-relaxed">
                  Complete the process and receive your funds
                </p>
                <ul className="space-y-3">
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Legal documentation signing</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Final property appraisal if required</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Fund transfer coordination</span>
                  </motion.li>
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.3 }}
                    className="flex items-start gap-3 text-xs text-black/60"
                  >
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Ongoing support and service</span>
                  </motion.li>
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Why Us Section */}


      {/* Quick Stats / Benefits */}
      <section className="py-20 bg-gold">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-black"
          >
            <div className="flex items-center gap-6">
              <Clock size={48} className="shrink-0" />
              <div>
                <h4 className="text-2xl font-black">24-48 Hours</h4>
                <p className="text-black/70 font-bold uppercase tracking-tighter text-sm">Typical Approval Time</p>
              </div>
            </div>
            <div className="flex items-center gap-6 border-y md:border-y-0 md:border-x border-black/10 py-8 md:py-0 md:px-12">
              <ShieldCheck size={48} className="shrink-0" />
              <div>
                <h4 className="text-2xl font-black">Equity Based</h4>
                <p className="text-black/70 font-bold uppercase tracking-tighter text-sm">Focus on Property Value</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Landmark size={48} className="shrink-0" />
              <div>
                <h4 className="text-2xl font-black">117+ Lenders</h4>
                <p className="text-black/70 font-bold uppercase tracking-tighter text-sm">Extensive Private Network</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deep Dive Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <h2 className="text-sm font-black tracking-[0.4em] text-gold uppercase">Flexible Criteria</h2>
                <h3 className="text-4xl md:text-5xl font-black text-black leading-tight">Why Choose a Private Mortgage?</h3>
              </div>
              <p className="text-black/50 text-lg leading-relaxed">
                Private mortgages are short-term solutions (typically 1-3 years) designed to bridge 
                the gap until you can qualify for traditional financing. They are ideal for:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Credit Recovery", desc: "Borrow while you improve your credit score." },
                  { title: "Self-Employed", desc: "No traditional income verification required." },
                  { title: "Tax Arrears", desc: "Stop CRA collections and secure your assets." },
                  { title: "Debt Consolidation", desc: "Pay off high-interest debt with home equity." },
                  { title: "Foreclosure Defense", desc: "Stop Power of Sale proceedings immediately." },
                  { title: "Unique Properties", desc: "Lending for non-standard real estate." },
                ].map((item) => (
                  <div key={item.title} className="p-6 rounded-2xl bg-[#F9FAFB] border border-gray-100">
                    <h5 className="font-black text-black mb-2">{item.title}</h5>
                    <p className="text-black/40 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
               <div className="absolute -inset-10 bg-gold/5 blur-3xl rounded-full" />
               <div className="relative bg-black rounded-[3rem] p-12 text-white shadow-2xl">
                  <h4 className="text-2xl font-black mb-8">Minimal Documentation</h4>
                  <p className="text-white/50 mb-10">Unlike banks, we don't need a mountain of paperwork. Our primary focus is the security in the property.</p>
                  <ul className="space-y-6">
                    {[
                      "Recent Appraisal Report",
                      "Current Mortgage Statement",
                      "Property Tax Statement",
                      "Home Insurance Policy"
                    ].map((doc) => (
                      <li key={doc} className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center">
                          <FileText size={20} className="text-gold" />
                        </div>
                        <span className="font-bold text-sm uppercase tracking-widest">{doc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-12 p-6 rounded-2xl bg-gold/10 border border-gold/20 flex gap-4 items-start">
                    <AlertCircle className="text-gold shrink-0" />
                    <p className="text-xs text-white/70 italic leading-relaxed">
                      *Additional documentation may be required depending on the specific lender and complexity of the file.
                    </p>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="pb-32 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-[#F9FAFB] rounded-[4rem] p-12 md:p-24 text-center border border-gray-100 relative overflow-hidden"
          >
             <div className="relative z-10 max-w-3xl mx-auto">
               <h3 className="text-4xl md:text-5xl font-black text-black mb-8 leading-tight">Need Funding Fast?</h3>
               <p className="text-black/50 text-xl mb-12">
                 Our team can often provide a commitment letter within the same day. 
                 Don't let rigid bank rules stand in your way.
               </p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="gold-btn px-12 py-5 rounded-2xl text-lg font-black text-white shadow-2xl shadow-gold/30"
                  >
                    Apply Now - Get Approved!
                  </button>
                  <a 
                    href="tel:+16474056468"
                    className="px-12 py-5 rounded-2xl text-lg font-black text-black border-2 border-black/10 hover:bg-black hover:text-white transition-all flex items-center justify-center gap-3"
                  >
                    <Phone size={20} />
                    TALK TO AN EXPERT
                  </a>
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-[90] px-6 py-3 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <button 
            onClick={scrollToTop}
            className="flex flex-col items-center gap-1 group"
          >
            <Home size={24} className="text-gold" />
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider">Home</span>
          </button>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center gap-1 group"
          >
            <Briefcase size={24} className="text-gold" />
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider">Apply</span>
          </button>

          <a 
            href="tel:+16474056468"
            className="flex flex-col items-center gap-1 group"
          >
            <Phone size={24} className="text-black/40" />
            <span className="text-[10px] font-bold text-black/40 uppercase tracking-wider">Call</span>
          </a>

          <button 
            onClick={() => setIsCalcModalOpen(true)}
            className="flex flex-col items-center gap-1 group"
          >
            <Calculator size={24} className="text-black/40" />
            <span className="text-[10px] font-bold text-black/40 uppercase tracking-wider">Calculator</span>
          </button>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-[500px] z-10"
            >
              <ApplicationForm isModal={true} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Calculator Modal */}
      <AnimatePresence>
        {isCalcModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsCalcModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-[1000px] z-10 max-h-[90vh] overflow-y-auto bg-white rounded-[3rem] p-4 md:p-8"
            >
              <button 
                onClick={() => setIsCalcModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-black hover:bg-gray-200 transition-all z-20"
              >
                <X size={20} />
              </button>
              <div className="mt-8">
                <MortgageCalculator onApply={() => {
                  setIsCalcModalOpen(false);
                  setIsModalOpen(true);
                }} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
