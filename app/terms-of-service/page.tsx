import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms and Conditions | Hopewell Mortgages",
  description: "Read the website terms of use for Hopewell Mortgages. Understand our policies, disclaimers, and your responsibilities.",
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white font-roboto">
      <Navbar />
      
      <div className="pt-48 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-merriweather font-black text-black mb-6">
              Terms and <span className="text-gold italic">Conditions</span>
            </h1>
            <p className="text-black/40 font-bold uppercase tracking-widest text-sm">Last updated: January 16, 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-black/70 space-y-8 leading-relaxed">
            <p>
              By accessing or using this website, you agree to the following Terms & Conditions.
            </p>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">1) About Us</h3>
              <p>Hopewell Mortgages is an independently owned and operated mortgage brokerage, licensed in Ontario (Licence No. 13783).</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">2) No Financial Advice</h3>
              <p>Content on this website is provided for general informational purposes only and does not constitute financial, legal, or mortgage advice.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">3) No Guarantee</h3>
              <p>Rates, approvals, and mortgage terms depend on lender criteria and individual circumstances. Use of this website does not guarantee approval.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">4) User Responsibilities</h3>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>misuse or disrupt the website;</li>
                <li>submit false or misleading information;</li>
                <li>attempt unauthorized access;</li>
                <li>violate any applicable laws.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">5) Intellectual Property</h3>
              <p>All website content is owned or licensed by Hopewell Mortgages. Unauthorized reproduction or distribution is prohibited.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">6) Third-Party Links</h3>
              <p>We are not responsible for third-party websites or services linked from this site.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">7) Disclaimer</h3>
              <p>The website is provided “as is” without warranties of any kind, express or implied.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">8) Limitation of Liability</h3>
              <p>Hopewell Mortgages shall not be liable for indirect, incidental, or consequential damages arising from website use.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">9) Changes to Terms</h3>
              <p>We may update these Terms at any time. Continued use of the website constitutes acceptance of changes.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">10) Governing Law</h3>
              <p>These Terms are governed by the laws of Ontario and Canada.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">11) Contact</h3>
              <div className="mt-4 p-8 bg-[#F9FAFB] rounded-3xl border border-gray-100">
                <p className="font-black text-black uppercase tracking-widest text-xs mb-1">Hopewell Mortgages</p>
                <p className="text-[10px] font-bold text-black/40 uppercase tracking-wider mb-4">Ontario Mortgage Brokerage – Licence No. 13783</p>
                <p>Email: <a href="mailto:wraith.paras@gmail.com" className="text-gold hover:underline">wraith.paras@gmail.com</a></p>
                <p>Phone: 647-405-6468</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
