"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <main className="min-h-screen bg-white font-roboto">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-black pt-32 sm:pt-48 pb-20 sm:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop" 
            alt="Global Communication" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[150px] -mr-80 -mt-80" />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="max-w-4xl text-center sm:text-left">
            <h2 className="text-xs sm:text-sm font-black tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-4">Get In Touch</h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-merriweather text-white leading-[1.1] mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 font-extrabold shadow-sm">
              Let's Start a <br className="hidden sm:block" /><span className="text-gold italic">Conversation</span>
            </h1>
            <p className="text-lg sm:text-2xl text-white/60 leading-relaxed max-w-2xl mx-auto sm:mx-0 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Have questions about your mortgage options? Our expert team is ready to provide 
              the clarity and guidance you need to move forward with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Grid */}
      <section className="py-12 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-20">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F9FAFB] rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-16 border border-gray-100 shadow-sm">
                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 mb-10 sm:mb-12 text-center sm:text-left">
                  <div className="h-12 w-12 bg-black rounded-2xl flex items-center justify-center text-white shrink-0">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-black tracking-tight">Send a Message</h3>
                    <p className="text-[10px] sm:text-sm text-black/40 font-bold uppercase tracking-wider">Expect a response within 2 hours</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm"
                        required
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="+1 (647) 000-0000"
                        className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Preferred Contact</label>
                      <select className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm appearance-none">
                        <option>Email</option>
                        <option>Phone Call</option>
                        <option>Text Message</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Inquiry Type</label>
                    <select className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm appearance-none">
                      <option>Residential Mortgage</option>
                      <option>Commercial Financing</option>
                      <option>Private Mortgage</option>
                      <option>Equity Takeout</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40 ml-4 italic">Your Message</label>
                    <textarea 
                      rows={5} 
                      placeholder="How can we help you?"
                      className="w-full bg-white border-2 border-gray-100 rounded-2xl p-5 text-sm font-bold focus:outline-none focus:border-gold transition-all shadow-sm resize-none"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="gold-btn w-full py-6 rounded-2xl text-white font-black tracking-[0.2em] uppercase text-sm shadow-xl shadow-gold/20 flex items-center justify-center gap-4 group"
                  >
                    SEND MESSAGE
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Contact Info */}
            <div className="lg:col-span-5 space-y-10 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-8">
                {[
                  { 
                    icon: Phone, 
                    title: "Call Us Directly", 
                    sub: "Immediate Assistance", 
                    value: "+1 (647) 405-6468", 
                    href: "tel:+16474056468" 
                  },
                  { 
                    icon: Mail, 
                    title: "Email Inquiries", 
                    sub: "Document Submission", 
                    value: "wraith.paras@gmail.com", 
                    href: "mailto:wraith.paras@gmail.com" 
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-6 group p-6 rounded-[2rem] bg-[#F9FAFB] border border-gray-100 hover:border-gold/20 hover:shadow-xl transition-all duration-300">
                    <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center text-gold shrink-0 shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black text-black mb-1">{item.title}</h4>
                      <p className="text-black/30 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-3">{item.sub}</p>
                      <a href={item.href} className="text-base sm:text-lg font-bold text-black hover:text-gold transition-colors block break-all">{item.value}</a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social or Extra Info */}
              <div className="p-8 sm:p-10 bg-black rounded-[2.5rem] sm:rounded-[3rem] text-white relative overflow-hidden shadow-2xl group text-center sm:text-left items-center sm:items-start flex flex-col sm:block">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                <h4 className="text-xl font-black mb-4">Follow Our Updates</h4>
                <p className="text-white/40 text-[10px] sm:text-xs leading-relaxed mb-8 uppercase tracking-[0.2em] font-bold">
                  Stay informed about market trends and interest rate changes.
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4 justify-center sm:justify-start">
                  {["Instagram", "Facebook", "LinkedIn"].map((social) => (
                    <a key={social} href="#" className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest hover:bg-gold transition-all">
                      {social}
                    </a>
                  ))}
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
