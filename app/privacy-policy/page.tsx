import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Hopewell Mortgages",
  description: "Learn how Hopewell Mortgages collects, uses, and protects your personal information in compliance with PIPEDA.",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white font-roboto">
      <Navbar />
      
      <div className="pt-48 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-merriweather font-black text-black mb-6">
              Privacy <span className="text-gold italic">Policy</span>
            </h1>
            <p className="text-black/40 font-bold uppercase tracking-widest text-sm">Last updated: January 16, 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-black/70 space-y-8 leading-relaxed">
            <p>
              Hopewell Mortgages (“<strong>Hopewell</strong>”, “**we**”, “**us**”, “**our**”) respects your privacy. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you visit our website, use our online forms/tools, or communicate with us.
            </p>

            <p>
              This Privacy Policy is intended to reflect the principles of Canada’s <strong>Personal Information Protection and Electronic Documents Act (PIPEDA)</strong> and applicable provincial privacy laws.
            </p>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">1) Scope</h3>
              <p>This Privacy Policy applies to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>visitors to our website and anyone who interacts with us online;</li>
                <li>people who inquire about, apply for, or obtain mortgage-related services through us; and</li>
                <li>any other individuals whose information we may receive in connection with providing services (e.g., co-applicants, guarantors).</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">2) What is “personal information”?</h3>
              <p>“Personal information” generally means information about an identifiable individual (e.g., name, contact details, financial details, employment information, identification details). Aggregated or de-identified information that cannot identify you is not personal information.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">3) Information we collect</h3>
              <p>We collect information in three main ways: (a) from you, (b) from third parties with your consent/authorization, and (c) automatically through your device/browser.</p>
              
              <div className="mt-4 space-y-4">
                <p><strong>A. Information you provide</strong></p>
                <p>Depending on your interaction, we may collect:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact: name, email, phone, address</li>
                  <li>Identity verification: date of birth; and where appropriate, government-issued ID details (e.g., driver’s licence/passport). In some cases, <strong>SIN</strong> may be provided where required/authorized and where you choose to provide it.</li>
                  <li>Mortgage application details: employment, income, assets, liabilities, property details, down payment, credit-related details</li>
                  <li>Communications: messages, emails, call notes, and supporting documents you provide</li>
                </ul>

                <p><strong>B. Information from third parties (with consent/authorization)</strong></p>
                <p>For mortgage qualification and placement, we may obtain information from:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>credit reporting agencies (credit checks)</li>
                  <li>employers, financial institutions, or account statements you provide/authorize</li>
                  <li>insurers, appraisers, real estate professionals, fraud-prevention services</li>
                  <li>lenders and lender partners</li>
                </ul>

                <p><strong>C. Technical/website information</strong></p>
                <p>We may collect:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>IP address, device type, browser, OS, approximate location, language</li>
                  <li>pages viewed, time spent, referral sources, clicks, and cookie identifiers</li>
                </ul>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">4) How we use your information</h3>
              <p>We use personal information to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>respond to inquiries and provide requested information</li>
                <li>assess eligibility and help you find mortgage products/services</li>
                <li>verify identity and help prevent fraud</li>
                <li>process applications, submit to lenders/insurers (as needed), and communicate decisions/requirements</li>
                <li>provide customer service, manage our relationship, and maintain records</li>
                <li>improve our website, tools, and service quality</li>
                <li>comply with legal/regulatory obligations</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">5) Consent</h3>
              <p>We obtain consent in appropriate ways (e.g., application consent, written/electronic consent, and consent implied by your voluntary submissions).</p>
              <p>In some cases, personal information may be collected/used/disclosed without consent when permitted by law (e.g., fraud prevention, legal compliance, court orders). PIPEDA recognizes this framework of consent and legal exceptions.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">6) Marketing and communications (CASL)</h3>
              <p>If we send commercial electronic messages (marketing emails/SMS), we will follow Canada’s Anti-Spam Legislation (<strong>CASL</strong>) requirements, including an unsubscribe method.</p>
              <p><strong>You can opt out</strong> of marketing at any time by:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>clicking “unsubscribe” in the email, or</li>
                <li>contacting us using the details in Section 13.</li>
              </ul>
              <p>Even if you opt out of marketing, we may still contact you about important service/transactional matters (e.g., your application).</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">7) How we share your information</h3>
              <p>We <strong>do not sell</strong> your personal information.</p>
              <p>We may share personal information with:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Lenders, insurers, and related parties</strong> involved in evaluating or completing your application</li>
                <li><strong>Service providers</strong> who help us operate (e.g., IT hosting, email providers, CRM, analytics), under confidentiality/limited-use obligations</li>
                <li><strong>Professional advisors</strong> (lawyers, accountants, auditors) as necessary</li>
                <li><strong>Government/regulators/law enforcement</strong> when required or permitted by law</li>
                <li><strong>Business transactions</strong> (e.g., merger/acquisition) subject to legal protections and appropriate safeguards</li>
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">8) Cookies, analytics, and advertising</h3>
              <p>We use cookies and similar technologies to operate and improve the website.</p>
              <div className="mt-4 space-y-4">
                <p><strong>A. Analytics</strong></p>
                <p>We may use analytics tools (e.g., Google Analytics) to understand usage patterns in an aggregated way.</p>
                <p><strong>B. Advertising / remarketing</strong></p>
                <p>We may use advertising services (e.g., Google Ads remarketing) to show you relevant ads after you visit our site.</p>
                <p><strong>Your choices</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You can adjust cookie settings in your browser.</li>
                  <li>You can opt out of certain ad personalization through applicable ad settings/industry opt-out tools.</li>
                </ul>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">9) Online tools / calculators</h3>
              <p>If we offer calculators, pre-qualification forms, or simulators, the information you enter is used to provide results and/or to help you explore suitable options. These tools may not reflect actual approval terms and do not guarantee financing.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">10) Data accuracy and access requests</h3>
              <p>We try to keep your personal information accurate and up to date. You may request access to your personal information and ask for corrections, subject to legal limits. PIPEDA includes individual access and correction principles.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">11) Data retention</h3>
              <p>We retain personal information only as long as necessary for the purposes described above, and as required by law/regulation, after which we securely dispose of or de-identify it.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">12) Security</h3>
              <p>We use reasonable administrative, technical, and physical safeguards to protect personal information. No method of transmission or storage is 100% secure, but we work to reduce risk and respond appropriately to incidents.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">13) Contact us</h3>
              <p>For questions, access/correction requests, or complaints:</p>
              <div className="mt-4 p-8 bg-[#F9FAFB] rounded-3xl border border-gray-100">
                <p className="font-black text-black">Hopewell Mortgages</p>
                <p>Phone: 647-405-6468</p>
                <p>Email: <a href="mailto:wraith.paras@gmail.com" className="text-gold hover:underline">wraith.paras@gmail.com</a></p>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">14) International processing</h3>
              <p>Some service providers may store/process data outside Canada. If so, your information may be subject to the laws of that jurisdiction.</p>
            </section>

            <section>
              <h3 className="text-2xl font-black text-black mb-4">15) Updates to this Privacy Policy</h3>
              <p>We may update this Privacy Policy from time to time. We will post the updated version on our website and update the “Last updated” date.</p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
