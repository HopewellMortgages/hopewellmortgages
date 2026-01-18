"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, DollarSign, Percent, Calendar, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function MortgageCalculator({ onApply }: { onApply?: () => void }) {
  const [homePrice, setHomePrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);
  const [interestRate, setInterestRate] = useState(5.49);
  const [amortization, setAmortization] = useState(25);
  const [frequency, setFrequency] = useState(12); // Monthly by default

  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPaid, setTotalPaid] = useState(0);

  useEffect(() => {
    calculateMortgage();
  }, [homePrice, downPayment, interestRate, amortization, frequency]);

  const calculateMortgage = () => {
    const loanAmount = homePrice - downPayment;
    if (loanAmount <= 0) {
      setMonthlyPayment(0);
      setTotalInterest(0);
      setTotalPaid(0);
      return;
    }

    const annualRate = interestRate / 100;
    
    // Canadian Specific: Semi-annual compounding for fixed rates
    // Formula: (1 + periodicRate)^frequency = (1 + annualRate/2)^2
    const periodicRate = Math.pow(1 + annualRate / 2, 2 / frequency) - 1;
    
    const numberOfPayments = amortization * frequency;

    const payment =
      (loanAmount * periodicRate) / (1 - Math.pow(1 + periodicRate, -numberOfPayments));

    if (isNaN(payment) || !isFinite(payment)) {
      setMonthlyPayment(0);
      return;
    }

    const totalCost = payment * numberOfPayments;
    setMonthlyPayment(payment);
    setTotalPaid(totalCost);
    setTotalInterest(totalCost - loanAmount);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-roboto">
      {/* Inputs */}
      <div className="lg:col-span-7 bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
        {/* Header with Golden Background */}
        <div className="bg-gold-gradient p-10 flex items-center gap-6 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16" />
          <div className="h-14 w-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white shadow-lg border border-white/30 shrink-0">
            <Calculator size={28} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
              Mortgage Payment Calculator
            </h3>
            <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] mt-2">Configure your mortgage</p>
          </div>
        </div>

        <div className="p-10 space-y-8">
          {/* Home Price */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-black text-black/70 uppercase tracking-widest flex items-center gap-2">
                <DollarSign size={14} className="text-gold" /> Home Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-black text-black">$</span>
                <input
                  type="number"
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                  className="w-32 bg-[#F9FAFB] border border-gray-100 rounded-xl p-2 pl-7 text-right font-black text-black focus:outline-none focus:ring-2 focus:ring-gold/20"
                />
              </div>
            </div>
            <input
              type="range"
              min="100000"
              max="2000000"
              step="1000"
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/80 transition-all duration-300"
            />
          </div>

          {/* Down Payment */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-black text-black/70 uppercase tracking-widest flex items-center gap-2">
                <DollarSign size={14} className="text-gold" /> Down Payment
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-black text-black">$</span>
                <input
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-32 bg-[#F9FAFB] border border-gray-100 rounded-xl p-2 pl-7 text-right font-black text-black focus:outline-none focus:ring-2 focus:ring-gold/20"
                />
              </div>
            </div>
            <input
              type="range"
              min="0"
              max={homePrice * 0.9}
              step="500"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-gold hover:accent-gold/80 transition-all duration-300"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {/* Interest Rate */}
            <div className="space-y-4">
              <label className="text-sm font-black text-black/70 uppercase tracking-widest flex items-center gap-2">
                <Percent size={14} className="text-gold" /> Interest Rate
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full bg-[#F9FAFB] border border-gray-100 rounded-2xl p-4 text-lg font-black focus:outline-none focus:ring-2 focus:ring-gold/20"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-black/30">%</span>
              </div>
            </div>

            {/* Amortization */}
            <div className="space-y-4">
              <label className="text-sm font-black text-black/70 uppercase tracking-widest flex items-center gap-2">
                <Calendar size={14} className="text-gold" /> Amortization
              </label>
              <select
                value={amortization}
                onChange={(e) => setAmortization(Number(e.target.value))}
                className="w-full bg-[#F9FAFB] border border-gray-100 rounded-2xl p-4 text-lg font-black focus:outline-none focus:ring-2 focus:ring-gold/20 appearance-none"
              >
                {[5, 10, 15, 20, 25, 30].map((year) => (
                  <option key={year} value={year}>{year} Years</option>
                ))}
              </select>
            </div>
          </div>

          {/* Payment Frequency */}
          <div className="space-y-4">
            <label className="text-sm font-black text-black/70 uppercase tracking-widest flex items-center gap-2">
              <RefreshCw size={14} className="text-gold" /> Payment Frequency
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Monthly", val: 12 },
                { label: "Bi-Weekly", val: 26 },
                { label: "Weekly", val: 52 },
                { label: "Accelerated", val: 26.1 }, // Simplified
              ].map((freq) => (
                <button
                  key={freq.label}
                  onClick={() => setFrequency(freq.val)}
                  className={`py-3 px-4 rounded-xl text-xs font-black tracking-widest uppercase transition-all ${
                    frequency === freq.val
                      ? "bg-gold text-white shadow-lg shadow-gold/20"
                      : "bg-[#F9FAFB] text-black/40 hover:bg-gray-100"
                  }`}
                >
                  {freq.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-5 space-y-8">
        <motion.div 
          layout
          className="bg-black rounded-[2.5rem] p-10 text-white shadow-[0_30px_70px_rgba(0,0,0,0.2)] relative overflow-hidden"
        >
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] -mr-32 -mt-32" />
          
          <p className="text-xs font-black tracking-[0.4em] text-gold uppercase mb-6">Estimated Payment</p>
          <motion.h2 
            key={monthlyPayment}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black mb-1"
          >
            {formatCurrency(monthlyPayment)}
          </motion.h2>
          <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Per month</p>

          <div className="mt-12 pt-12 border-t border-white/10 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-white/50 uppercase tracking-wider">Loan Amount</span>
              <span className="font-black">{formatCurrency(homePrice - downPayment)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-white/50 uppercase tracking-wider">Total Interest</span>
              <span className="font-black text-gold">{formatCurrency(totalInterest)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-white/50 uppercase tracking-wider">Total Payment</span>
              <span className="font-black">{formatCurrency(totalPaid)}</span>
            </div>
          </div>
        </motion.div>

        <div className="bg-gold-gradient rounded-[2.5rem] p-10 text-white shadow-[0_20px_50px_rgba(189,145,15,0.3)]">
          <h4 className="text-xl font-black mb-4">Ready to lock in this rate?</h4>
          <p className="text-white/80 text-sm leading-relaxed mb-8">
            Our specialists can help you navigate private lenders and traditional banks to ensure you get the best deal.
          </p>
          {onApply ? (
            <button 
              onClick={onApply}
              className="w-full bg-white text-gold py-4 rounded-2xl font-black tracking-widest uppercase text-sm hover:scale-[1.02] active:scale-[0.98] transition-all text-center block"
            >
              Get Approved
            </button>
          ) : (
            <Link 
              href="/contact"
              className="w-full bg-white text-gold py-4 rounded-2xl font-black tracking-widest uppercase text-sm hover:scale-[1.02] active:scale-[0.98] transition-all text-center block"
            >
              Get Approved
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
