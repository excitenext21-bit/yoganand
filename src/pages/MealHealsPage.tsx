import React, { useState } from 'react';
import {
  Utensils,
  Sparkles,
  HeartHandshake,
  Wind,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { initialPrograms } from '../data/mockCmsData';

interface MealHealsPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

const MEAL_STATS = [
  {
    number: '26,250+',
    label: 'Meals Served at AIIMS',
    desc: 'Warm, nutritious plates delivered to patients and caregivers since launch.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '650+',
    label: 'Needy Served Daily',
    desc: 'Patients and family caregivers fed outside AIIMS, New Delhi every day.',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '3,200+',
    label: 'Daily Plates Across Seva',
    desc: 'Freshly cooked Sattvic meals across our Vrindavan & Delhi initiatives.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
  {
    number: '₹0',
    label: 'Cost to Families',
    desc: '100% free meals, healing prayers, and emotional support for every family.',
    figureColor: 'text-[#002878]',
    dotColor: 'bg-[#002878]',
  },
];

const MEAL_PILLARS = [
  {
    icon: Sparkles,
    color: 'text-[#003896]',
    label: 'Spiritual Comfort',
    title: 'Paramhansa Yogananda’s Healing Prayers',
    desc: 'Gentle healing prayers offered alongside every meal—bringing comfort, hope, and inner strength to patients and anxious families.',
  },
  {
    icon: HeartHandshake,
    color: 'text-[#e65100]',
    label: 'Companionship',
    title: 'Emotional Support & Friendship',
    desc: 'When away from home among strangers with no one to share worries with, our Sevaks offer a listening ear and warm presence.',
  },
  {
    icon: Wind,
    color: 'text-[#c89317]',
    label: 'Inner Calm',
    title: 'Breathing & Energization Techniques',
    desc: 'Simple, gentle breathing techniques shared with caregivers and patients to ease anxiety and bring peace during overwhelming moments.',
  },
  {
    icon: Utensils,
    color: 'text-[#002878]',
    label: 'Pure Nutrition',
    title: 'Hygienic Sattvic Meal Delivery',
    desc: 'Prepared fresh daily with pure ghee, pulses, grains, and seasonal vegetables—served in sanitized containers with soft diets for elders.',
  },
];

const FIELD_VOICES = [
  {
    author: 'Rajkumar Sharma',
    quote:
      'A mother outside AIIMS had sold her two gold bangles to bring her son for heart surgery. She told us: “Everyone else leaves after distributing food, but when you all talk to us with love, our mind becomes light.”',
  },
  {
    author: 'Radha Chauhan',
    quote:
      'Many caregivers stay outside AIIMS for 1 to 2 months or a year. Along with food, families gather around us asking us to include their loved ones’ names in Paramhansa Yogananda’s healing prayers.',
  },
  {
    author: 'Gyanu Sharma',
    quote:
      'Families traveling from Bihar, Assam, and Kolkata told us: “Talking to your team makes us feel half of our stress is over and everything will be fine.” Hope was clearly visible on every face.',
  },
];

const SPONSORSHIP_TIERS = [
  {
    title: 'Feed 25 Patients & Caregivers',
    amount: 1000,
    currency: '₹',
    desc: 'Sponsors 25 hot, nutritious Sattvic meals for families waiting outside AIIMS & in Vrindavan.',
  },
  {
    title: 'Feed 50 Mothers & Patients',
    amount: 2000,
    currency: '₹',
    desc: 'Provides wholesome meals, pure ghee rotis, dal, and seasonal vegetables for 50 people.',
  },
  {
    title: '1-Day Mobile Meal Van Seva',
    amount: 5000,
    currency: '₹',
    desc: 'Powers an entire day of Meal Heals van distribution across AIIMS New Delhi & Vrindavan.',
  },
  {
    title: 'Grand Annadan Feast',
    amount: 11000,
    currency: '₹',
    desc: 'Sponsors a full celebratory Sattvic meal service for hundreds of patients and elderly mothers.',
  },
];

const FAQS = [
  {
    q: 'Why was Meal Heals launched at AIIMS, New Delhi?',
    a: 'Launched on April 30, 2025 (Akshay Tritiya) with CSR support from ONGC, Meal Heals serves hundreds of patients and family caregivers who travel from remote villages to AIIMS for life-threatening conditions and often face hunger alongside illness.',
  },
  {
    q: 'What makes Meal Heals more than just a food distribution program?',
    a: 'Alongside freshly cooked, nutritious vegetarian meals, our Sevaks offer Paramhansa Yogananda’s healing prayers, emotional companionship, and gentle breathing techniques—so families facing illness feel cared for and never alone.',
  },
  {
    q: 'How is food quality and hygiene maintained?',
    a: 'All meals are prepared fresh daily using pure ghee, grains, pulses, and seasonal vegetables, transported in hygienic stainless-steel containers, with soft, low-spice options for elderly mothers and recovering patients.',
  },
  {
    q: 'Are donations to Meal Heals eligible for 80G tax exemption?',
    a: 'Yes, all Indian contributions to the Meal Heals program receive official 80G tax-exemption receipts from Paramhansa Yogananda Public Charitable Trust.',
  },
];

export const MealHealsPage: React.FC<MealHealsPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const program =
    initialPrograms.find((p) => p.slug === 'meal-heals') || initialPrograms[4];

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Dual-Wave Warm Bright Tangerine Editorial Banner */}
      <section className="relative w-full bg-[#fdba74] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Right-Side Photo with Layered Dual-Wave Divider */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/meal-heals-hero.jpg"
            alt="Paramhansa Yogananda Trust Meal Heals distribution van and team"
            className="w-full h-full object-cover object-[center_20%] pl-20 xl:pl-24"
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
              fill="#fb923c"
            />
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#fdba74"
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
                  One Meal
                  <br />
                  Infinite Healing
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Nourishment is more than food—it is love, dignity, and hope served on every plate. Serving 650+ patients and caregivers daily outside AIIMS, New Delhi alongside 3,200+ hot Sattvic meals in Vrindavan.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Meal Heals (Daily Sattvic Food)')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Sponsor Daily Meals (80G)</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Visual Fallback */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#fb923c]">
                <img
                  src="/images/meal-heals-hero.jpg"
                  alt="Paramhansa Yogananda Trust Meal Heals distribution van and team"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Joined Metric Strip */}
      <section className="bg-white py-10 sm:py-12 px-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#fff7ed]/60">
            {MEAL_STATS.map((stat) => (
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

      {/* 3. Why Meal Heals? + Launched in Grace Overview */}
      <section className="py-10 sm:py-14 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Why Meal Heals?
                <span className="block text-[#64748b] font-light">
                  nourishment, dignity &amp; hope on every plate
                </span>
              </h2>
              <div className="space-y-4 text-[#475569] text-sm sm:text-[15px] leading-relaxed font-sans">
                <p className="m-0">
                  Launched on April 30, 2025 (Akshay Tritiya) in front of AIIMS, New Delhi with CSR support from ONGC, “Meal Heals” serves hundreds of families who journey from remote villages for life-threatening treatments—easing the burden of hunger with free, freshly cooked nutritious meals.
                </p>
                <p className="m-0">
                  In Vrindavan too, our ashram kitchen cooks pure Sattvic meals every morning for elderly mothers, disabled sadhus, and pilgrimage seekers who cannot cook for themselves.
                </p>
              </div>
              <ul className="space-y-2.5 m-0 pt-3 p-0 list-none">
                {program.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-[#334155] font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#003896] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-200">
                <img
                  src="/images/meal-heals.jpg"
                  alt="Freshly cooked Sattvic meals served under Meal Heals"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
                  <p
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-white text-sm sm:text-base italic m-0"
                  >
                    “For those facing illness, stress, or financial hardship, Meal Heals offers more than food—it offers care and connection.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Food for the Body. Healing for the Soul. — 4-Column Joined Architectural Grid */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Food for the body,
                <span className="block text-[#64748b] font-light">
                  healing for the soul
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Beyond nourishment, each meal is served with healing prayers, emotional companionship, and gentle breathing techniques.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#fbfaf8]/80">
            {MEAL_PILLARS.map((pillar) => {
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

      {/* 5. Voices from AIIMS & Sevaks */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-t border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Stories from the field
                <span className="block text-[#64748b] font-light">
                  compassion shared every day
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Inaugurated on Akshay Tritiya with Chief Guest Dr. Kaarthikeyanji, DLF Foundation, ONGC CSR, PMC Channel, and KP Singh Foundation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIELD_VOICES.map((voice) => (
              <div
                key={voice.author}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 space-y-4 flex flex-col justify-between"
              >
                <blockquote
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  className="text-sm text-[#0f172a] italic leading-relaxed m-0"
                >
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#003896] font-heading">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{voice.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Boxless Sponsor Meal Heals Tiers */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sponsor Meal Heals
                <span className="block text-[#64748b] font-light">
                  share warm prasad today
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Every contribution directly funds fresh ingredients, kitchen cooking, and van distribution with instant 80G tax relief.
              </p>
            </div>
          </div>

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
                <div key={idx} className="group flex flex-col justify-between space-y-5 pt-2">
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
                        onOpenDonate('indian', 'Meal Heals (Daily Sattvic Food)', tier.amount)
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
        </div>
      </section>

      {/* 7. FAQ Section */}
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
                Everything you need to know about our daily Meal Heals nutrition seva.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 bg-[#003896] border border-[#002878]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/meal-heals.jpg"
                  alt="Sattvic daily meal distribution at Yogananda Trust"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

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
