import React from "react";

const GRADIENT = "linear-gradient(135deg, rgb(189, 145, 15), rgb(223, 169, 32))";

const items = [
  {
    title: "Licensed Mortgage Broker",
    desc: "Fully licensed and regulated — so you get guidance you can trust, from start to finish.",
    image: "/assets/images/whyus_1.png",
    bullets: [
      "Clear, compliant process",
      "Straight answers, no confusion",
      "Supported through every step",
    ],
    proof: "Regulated • Professional • Trusted",
    cta: "Get Approved Today",
    imageFocus: "top",
    isVertical: true,
  },
  {
    title: "Extensive Lender Network",
    desc: "Access to 117+ private lenders — more options means better approval chances and flexible terms.",
    image: "/assets/images/whyus_2.png",
    bullets: [
      "Multiple lender options",
      "Faster matching to the right program",
      "Flexible structures beyond bank rules",
    ],
    proof: "117+ Private Lenders",
    cta: "Check My Eligibility",
    imageFocus: "top",
    isVertical: true,
  },
  {
    title: "Personalized Service",
    desc: "This isn’t a one-size-fits-all approval. You get one-on-one consultation built around your goals.",
    image: "/assets/images/whyus_1.png",
    bullets: [
      "Review of needs & exit strategy",
      "Simple steps, clear expectations",
      "Guidance tailored to your situation",
    ],
    proof: "One-on-One Consultation",
    cta: "Speak to a Specialist",
    imageFocus: "top",
  },
];

function SpeechBubble({ side, item }: { side: "left" | "right"; item: (typeof items)[number] }) {
  return (
    <div className="relative rounded-[2rem] bg-white p-10 shadow-[0_20px_60px_rgba(17,24,39,0.06)] ring-1 ring-black/5">
      <span className="inline-block rounded-full bg-gold/10 px-4 py-1.5 text-xs font-bold tracking-widest text-gold uppercase">
        WHY US
      </span>
      <h3 className="mt-6 text-3xl font-black text-black leading-tight">{item.title}</h3>
      <p className="mt-4 text-base leading-relaxed text-black/60">{item.desc}</p>
      
      <div className="mt-8 space-y-4">
        {item.bullets.map((b) => (
          <div key={b} className="flex items-center gap-4 group">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
              <div className="h-1.5 w-1.5 rounded-full bg-gold" />
            </div>
            <span className="text-sm font-medium text-black/80">{b}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <div className="rounded-full bg-black/5 px-5 py-2.5 text-xs font-bold text-black/50">
          Proof: {item.proof}
        </div>
        <a
          href="/contact"
          className="rounded-2xl px-8 py-4 text-sm font-black text-white shadow-[0_15px_35px_rgba(189,145,15,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          style={{ background: GRADIENT }}
        >
          {item.cta}
        </a>
      </div>

      <div
        className={`pointer-events-none absolute top-1/2 h-10 w-10 -translate-y-1/2 rotate-45 bg-white ring-1 ring-black/5
        ${side === "left" ? "-right-5" : "-left-5"} hidden lg:block`}
      />
    </div>
  );
}

function PersonImage({ image, focus, isVertical }: { image: string; focus: string; isVertical?: boolean }) {
  return (
    <div className="relative group">
      {/* Aesthetic Accents */}
      <div className="absolute -inset-10 rounded-full bg-gold/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className={`relative w-full overflow-hidden ${isVertical ? 'h-[800px]' : 'h-[600px]'}`}>
        <img 
          src={image} 
          alt="Mortgage Specialist" 
          className={`h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110 [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%),linear-gradient(to_left,black_95%,transparent_100%),linear-gradient(to_right,black_95%,transparent_100%)] [mask-composite:intersect] ${isVertical ? 'rotate-0' : ''}`} 
          style={{ objectPosition: focus }} 
        />
        
        {/* Bottom Blend Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F9FAFB] to-transparent" />
      </div>
    </div>
  );
}

export default function WhyUsSection() {
  return (
    <section className="bg-[#F9FAFB] py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-5xl md:text-6xl font-merriweather font-extrabold tracking-tight text-black mb-8 leading-tight">
            Why Choose <span className="text-gold italic">Paras</span> Mortgages?
          </h2>
          <div className="h-1.5 w-24 bg-gold mx-auto mb-8 rounded-full" />
          <p className="text-lg md:text-xl text-black/50 leading-relaxed max-w-2xl mx-auto">
            With over <span className="font-bold text-black">7+ years</span> of specialized experience, 
            we bridge the gap between complex financial needs and the perfect lending solution.
          </p>
        </div>

        <div className="mt-24 space-y-24">
          {items.map((item, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={item.title}
                className={`flex flex-col gap-12 lg:items-center lg:flex-row ${
                  !isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full lg:w-1/2">
                  <SpeechBubble side={isEven ? "left" : "right"} item={item} />
                </div>
                <div className="w-full lg:w-1/2">
                  <PersonImage image={item.image} focus={item.imageFocus} isVertical={item.isVertical} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
