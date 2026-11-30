import React, { useState } from 'react';
import {
  AlertCircle,
  Phone,
  Utensils,
  Ambulance,
  Sun,
  Home,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';

interface PashuSevaPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

const PASHU_STATS = [
  {
    number: '250+',
    label: 'Monkeys Fed Daily',
    desc: 'Provided two nutritious meals every day across Vrindavan.',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '163+',
    label: 'Stray Dogs Cared For',
    desc: 'Daily twice-a-day meals and emergency street medical aid.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '108+',
    label: 'Sacred Cows & Bulls',
    desc: '72 cows and 36 bulls receiving fresh green fodder & shelter.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
  {
    number: '480+',
    label: 'Animals Protected Daily',
    desc: 'Lifelong sanctuary, veterinary rescue, and 2 daily meal rounds.',
    figureColor: 'text-[#002878]',
    dotColor: 'bg-[#002878]',
  },
];

const PROTECTION_PILLARS = [
  {
    icon: Utensils,
    color: 'text-[#003896]',
    label: 'Nutrition',
    title: 'Daily Fresh Green Grass & Two Meals',
    desc: 'Every morning and evening, fresh green fodder, jowar, wheat bran, and mineral blocks are served alongside two daily roadside meal rounds for monkeys and stray dogs.',
  },
  {
    icon: Ambulance,
    color: 'text-[#e65100]',
    label: '24/7 Rescue',
    title: 'Mobile Veterinary Unit',
    desc: 'Equipped with a hydraulic lift, surgical tools, and emergency medications to reach injured street animals reported across Vrindavan and Mathura.',
  },
  {
    icon: Sun,
    color: 'text-[#c89317]',
    label: 'Seasonal Care',
    title: 'Winter Warmth Protocol',
    desc: 'During freezing North Indian winters, we install windproof PVC curtains, thick straw bedding, and custom jute coats for calves and aged cows alongside warm jaggery water.',
  },
  {
    icon: Home,
    color: 'text-[#002878]',
    label: 'Protection',
    title: 'Lifelong Gaushala Sanctuary',
    desc: 'Once an animal enters our Gaushala, it is protected for life. We never sell, trade, or abandon any animal—letting them spend their days peacefully.',
  },
];

const SPONSORSHIP_TIERS = [
  {
    title: 'Green Fodder Feast',
    amount: 500,
    currency: '₹',
    desc: 'Provides fresh green grass, jaggery (gur), and nutritious husk for 10 gaushala cows for a day.',
    popular: false,
  },
  {
    title: 'Emergency Medical Kit',
    amount: 1500,
    currency: '₹',
    desc: 'Funds antiseptic dressings, pain relief injections, antibiotics, and surgical sutures for an injured street calf.',
    popular: false,
  },
  {
    title: 'Feed 1 Cow for a Month',
    amount: 3000,
    currency: '₹',
    desc: 'Complete nutrition, fresh green grass, medical deworming, and clean shelter for one sacred cow for 30 full days.',
    popular: true,
  },
  {
    title: '1-Day Full Gaushala Feast',
    amount: 5000,
    currency: '₹',
    desc: 'Sponsors nutritious green fodder, feed, and grains for all 480+ residential cows and street animals in our care for an entire day.',
    popular: false,
  },
];

const FAQS = [
  {
    q: 'What is the Pashu Seva Program?',
    a: 'The Pashu Seva Program was established to serve animals in Vrindavan that need help. Our staff provides two nutritious meals daily to stray monkeys, dogs, and cows wandering the streets alongside lifelong Gaushala shelter and veterinary care.',
  },
  {
    q: 'Why was the Pashu Seva Program initiated?',
    a: 'During the pandemic lockdown, when Vrindavan had no visiting pilgrims and feeders could not leave home, stray animals were starving on roadsides. The Yogananda Trust obtained special government permission to take charge of their welfare—going out in ambulances twice daily. Seeing the pure bond formed with the animals, we continued this daily seva permanently.',
  },
  {
    q: 'What kind of animals are serviced by the Pashu Seva Program?',
    a: 'While the Yogananda Trust believes in serving every life form, our street feeding and sanctuary rounds directly care for 163 stray dogs, 72 cows, 36 bulls, and 250 monkeys—totalling 480+ animals fed and protected daily.',
  },
  {
    q: 'How can you contribute towards the Pashu Seva Program?',
    a: 'You can sponsor daily green fodder, emergency veterinary kits, or monthly cow care with 80G tax-exemption benefits to keep Vrindavan’s street and sanctuary animals nourished and protected.',
  },
];

export const PashuSevaPage: React.FC<PashuSevaPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Dual-Wave Fresh Meadow Lime Editorial Banner */}
      <section className="relative w-full bg-[#d9f99d] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Right-Side Photo with Layered Dual-Wave Divider (starts from top) */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/pashu-seva-hero.jpg"
            alt="Veterinarian caring for an injured cow at Paramhansa Yogananda Trust Gaushala"
            className="w-full h-full object-cover object-[center_30%] pl-20 xl:pl-24"
          />

          {/* Layered Dual-Wave SVG Masking the Left Edge of the Photo */}
          <svg
            viewBox="0 0 320 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 left-0 h-full w-[220px] xl:w-[270px] block"
          >
            <path
              d="M 0,0 L 175,0 C 235,95 95,180 120,285 C 145,390 215,495 145,600 L 0,600 Z"
              fill="#bef264"
            />
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#d9f99d"
            />
          </svg>
        </div>

        {/* Content Container Aligned to Navigation */}
        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Bold Headline, Copy & CTA Button */}
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Pashu Seva &amp;
                  <br />
                  Sacred Cow Care
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Animal welfare is a human responsibility. In the sacred land of Lord Krishna, we provide two daily meals, lifelong sanctuary, fresh green fodder, and veterinary medicine to 480+ sacred cows, bulls, stray dogs, and monkeys.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Pashu Seva (Cow & Animal Welfare)')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Sponsor Cow &amp; Animal Care (80G)</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Visual Fallback */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#bef264]">
                <img
                  src="/images/pashu-seva-hero.jpg"
                  alt="Veterinarian caring for an injured cow at Paramhansa Yogananda Trust Gaushala"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Joined Metric Strip */}
      <section className="bg-white py-10 sm:py-12 px-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#e65100]/15 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#e65100]/15 bg-[#fff7ed]/60">
            {PASHU_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 sm:p-7 space-y-2.5 hover:bg-white transition-colors duration-200"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stat.dotColor}`} />
                  <span className="text-sm font-bold text-[#0f172a] font-heading">
                    {stat.label}
                  </span>
                </div>
                <div
                  className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}
                >
                  {stat.number}
                </div>
                <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sanctuary Overview + Origin Story */}
      <section className="py-10 sm:py-14 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sanctuary for the voiceless
                <span className="block text-[#64748b] font-light">
                  in the sacred land of Braj
                </span>
              </h2>
              <div className="space-y-4 text-[#475569] text-sm sm:text-[15px] leading-relaxed font-sans">
                <p className="m-0">
                  Vrindavan is spiritually synonymous with <em>Gau Seva</em> (cow service), yet stray cows, aged bulls, dogs, and monkeys often face starvation and highway injuries. During the pandemic lockdown, when visiting pilgrims were absent, our staff obtained special government permission to drive ambulances twice daily across Vrindavan feeding starving animals.
                </p>
                <p className="m-0">
                  The bond formed was so pure—with animals lining up and greeting our Sevaks enthusiastically—that we made this twice-daily feeding and Gaushala care permanent. Our sanctuary gives old, blind, and abandoned cows a loving home until their natural passing, while our mobile veterinary unit rescues injured street animals across Braj.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDonate('indian', 'Pashu Seva (Cow & Animal Care)')}
                  className="btn-donate text-sm font-semibold cursor-pointer shadow-md"
                >
                  <span>Sponsor Cow Fodder (80G Tax Relief)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-200">
                <img
                  src="/images/pashu-seva.jpg"
                  alt="Sacred Gaushala Cow Care at Yogananda Trust Vrindavan"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
                  <p
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-white text-sm sm:text-base italic m-0"
                  >
                    “He who feeds a hungry cow in Vrindavan pleases the Lord of Braj.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Protect Vrindavan's Animals — 4-Column Joined Architectural Grid */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                How we protect
                <span className="block text-[#64748b] font-light">
                  Vrindavan’s animals
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                A daily, 365-day mission combining traditional devotion with modern veterinary science.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#fbfaf8]/80">
            {PROTECTION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200"
                >
                  <Icon className={`w-7 h-7 ${pillar.color}`} strokeWidth={1.5} />
                  <span className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] font-sans ${pillar.color}`}>
                    {pillar.label}
                  </span>
                  <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Sponsor Pashu Seva Today + Emergency Helpline */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sponsor Pashu Seva
                <span className="block text-[#64748b] font-light">
                  nourish &amp; heal a life today
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Choose a sponsorship tier to provide immediate nutrition or medical care. All contributions receive instant 80G tax certificates.
              </p>
            </div>
          </div>

          {/* Boxless 4-Column Editorial Sponsorship Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {SPONSORSHIP_TIERS.map((tier, idx) => {
              const accents = [
                { text: 'text-[#003896]', border: 'border-[#003896]', bar: 'from-[#003896] to-[#38bdf8]' },
                { text: 'text-[#e65100]', border: 'border-[#e65100]', bar: 'from-[#e65100] to-[#facc15]' },
                { text: 'text-[#c89317]', border: 'border-[#c89317]', bar: 'from-[#c89317] to-[#facc15]' },
                { text: 'text-[#002878]', border: 'border-[#002878]', bar: 'from-[#002878] to-[#0d4cb5]' },
              ];
              const accent = accents[idx % accents.length];
              return (
                <div
                  key={idx}
                  className="group flex flex-col justify-between space-y-5 pt-2"
                >
                  <div className="space-y-3">
                    <div
                      className={`h-[1.5px] w-16 rounded-full bg-gradient-to-r ${accent.bar} transition-all duration-300 group-hover:w-full`}
                    />
                    <div
                      className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${accent.text}`}
                    >
                      {tier.currency}
                      {tier.amount.toLocaleString()}
                    </div>
                    <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                      {tier.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                      {tier.desc}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDonate('indian', 'Pashu Seva (Cow & Animal Welfare)', tier.amount)
                      }
                      className={`inline-flex items-center gap-1.5 text-sm font-bold ${accent.text} border ${accent.border} px-4 py-2 rounded-lg bg-transparent hover:bg-white transition-all cursor-pointer group/btn`}
                    >
                      <span>
                        Sponsor {tier.currency}
                        {tier.amount.toLocaleString()}
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Boxless Helpline Strip for Animal Emergencies in Vrindavan */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#003896] shrink-0" />
              <span className="text-slate-800 font-sans">
                <strong>Witnessed an injured or sick animal in Vrindavan?</strong> Contact our on-call rescue van immediately.
              </span>
            </div>
            <a
              href="tel:+918433147393"
              className="shrink-0 font-bold text-[#003896] flex items-center gap-1.5 hover:underline no-underline"
            >
              <Phone className="w-4 h-4" /> +91 8433147393 (Helpline)
            </a>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section — Matching Matri Seva Ashram Editorial Arch + Border-Only Accordion */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                FAQs
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Everything you need to know about our Pashu Seva &amp; Gaushala animal care program.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Anchored Portrait */}
            <div className="lg:col-span-5 bg-[#e65100] border border-[#cf4500]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/pashu-seva.jpg"
                  alt="Sacred cows and animals cared for at Yogananda Trust Vrindavan"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Right Column: Interactive Accordion */}
            <div className="lg:col-span-7 divide-y divide-slate-200/80 border-b border-slate-200/80">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0f172a] font-heading">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#334155] leading-relaxed font-sans">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
