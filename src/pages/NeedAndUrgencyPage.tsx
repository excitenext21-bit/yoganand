import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  FileWarning,
  HeartPulse,
  ShieldAlert,
  Users,
} from 'lucide-react';

interface NeedAndUrgencyPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const CRISIS_CARDS = [
  {
    icon: BarChart3,
    stat: '177M',
    title: 'Elderly by 2025',
    description:
      "India's elderly population is expected to reach 177 million by 2025 (UN).",
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
    iconColor: 'text-[#003896]',
  },
  {
    icon: ShieldAlert,
    stat: '1 in 6',
    title: 'Seniors face abuse',
    description:
      "1 in 6 people over 60 face abuse (WHO). The elderly are 8.6% of India's population and one of its most neglected communities.",
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
    iconColor: 'text-[#e65100]',
  },
  {
    icon: Users,
    stat: '55M',
    title: 'Widows in dire need',
    description:
      '55 million widows in India live in dire conditions.',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
    iconColor: 'text-[#0d4cb5]',
  },
  {
    icon: FileWarning,
    stat: '0.0001%',
    title: 'State aid reach',
    description:
      "Government aid supports only 0.0001% of India's widows.",
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
    iconColor: 'text-[#c89317]',
  },
];

const GROUND_RESPONSE_STEPS = [
  {
    step: '01',
    title: 'Migration & ostracisation',
    description:
      'Vrindavan has a high concentration of widows, who come mostly from Bengal, Bangladesh and Nepal. Many have been robbed of their homes and inheritance by family members.',
    image: '/images/migration-ostracization.jpg',
    alt: 'Elderly mothers arriving in Vrindavan seeking shelter and refuge',
  },
  {
    step: '02',
    title: 'Severe pension & medical gaps',
    description:
      "A National Commission for Women report found that they lack employable skills and survive by singing in bhajan ashrams, where two shifts earn at most ₹18 a day, or by begging. The national pension of ₹200–500 a month is not enough. Most cannot afford rent, live in small, unhygienic rooms, and suffer from TB, asthma, cataract, joint problems, blindness, cancer, organ failure, dementia and Parkinson's without proper care.",
    image: '/images/fb-medical-care.jpg',
    alt: 'Doctor providing free medical care and health checkups to elderly mothers',
  },
  {
    step: '03',
    title: 'Lifelong Matri Seva rehabilitation',
    description:
      'The Yogananda Trust began in Vrindavan in 2015 to bridge this gap. Through Matri Seva, thousands of elderly women who were begging and living on the streets now live with dignity and self-respect. Today 3,100+ mothers receive need-based care every day.',
    image: '/images/volunteer2.jpg',
    alt: 'Matri Seva Program serving hot meals and love to elderly mothers in Vrindavan',
  },
];

const URGENCY_FAQS = [
  {
    question: 'Why do so many elderly widows migrate to Vrindavan and Radhakund?',
    answer:
      'Most come from Bengal, Bangladesh and Nepal, often after family members have taken their homes and inheritance, with nowhere else to go.',
  },
  {
    question: 'Why is government assistance not enough for destitute mothers?',
    answer:
      'Government aid reaches only 0.0001% of widows, and the national pension of ₹200–500 a month does not cover rent, food or healthcare.',
  },
  {
    question: 'How does Aarogyavardhan bridge the medical care gap?',
    answer:
      'It gives free OPD, medicines, tests, surgeries and hospital care to every destitute person in and around Vrindavan, with bedside attendants and 2 ambulances.',
  },
  {
    question: 'Are donations eligible for tax exemption?',
    answer:
      'Yes. Donations are tax-exempt under Section 80G of the Income Tax Act. Foreign donors can give through the foreign donation option on our Donate page.',
  },
];

export const NeedAndUrgencyPage: React.FC<NeedAndUrgencyPageProps> = ({ onOpenDonate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <div className="bg-white min-h-screen text-[#0f172a] font-sans">
      {/* 1. Hero Section — Editorial Split Inspired by About Us with Creative Urgency Composition */}
      <section className="w-full bg-[#f4f8fe] text-[#0f172a] relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center border-b border-[#bfdbfe]/60">
        <h1 className="sr-only">Need and Urgency — Paramhansa Yogananda Public Charitable Trust</h1>

        {/* Low-opacity Facebook community photo background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/images/heart-of-seva-fb-source.jpg"
            alt=""
            className="w-full h-full object-cover object-[center_25%] opacity-[0.16]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#f4f8fe]/70 via-[#f4f8fe]/60 to-white/65" />
        </div>

        {/* Subtle Low-Opacity Sacred Geometry Accent in Royal Blue */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.045] text-[#003896]">
          <svg className="w-full h-full" viewBox="0 0 800 800" fill="none" stroke="currentColor">
            <circle cx="620" cy="220" r="280" strokeWidth="2" strokeDasharray="10 10" />
            <circle cx="620" cy="220" r="190" strokeWidth="2" />
            <circle cx="160" cy="600" r="210" strokeWidth="1.5" strokeDasharray="6 6" />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
              {/* Left Column (Content & Typography) */}
              <div className="lg:col-span-5 xl:col-span-5 space-y-6">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Every abandoned mother
                  <span className="block text-[#003896]">deserves urgent care</span>
                </h1>

                <p className="wonder-load-2 text-[#334155] text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans m-0 max-w-xl">
                  Across India, millions of elderly people and widows live without income, healthcare or family. Together, we can change that.
                </p>

                {/* Action CTA Button — Matching Home Page Button */}
                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Urgent Matri Seva Relief')}
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate Now (80G)</span>
                  </button>
                </div>
              </div>

              {/* Right Column (Creative Flipped Editorial Visual with Frosted Glass & Docked Urgency Cards) */}
              <div className="wonder-load-4 lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-end">
                <div className="w-full max-w-[620px] relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 flex flex-col">
                  {/* Upper Section: Photo + Bottom-Left Dual Docked Blocks */}
                  <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[400px]">
                    <img
                      src="/images/need-urgency-hero-care.jpg"
                      alt="Elderly mothers smiling warmly with caregiver in Vrindavan"
                      className="w-full h-full object-cover object-[center_22%]"
                    />

                    {/* Bottom-Left Overlaid Cards directly touching bottom of photo */}
                    <div className="absolute bottom-0 left-0 z-20 flex items-stretch">
                      {/* Royal Blue Block: 55M Widows */}
                      <div className="bg-[#003896] text-white p-4 sm:p-5 min-w-[140px] sm:min-w-[165px] flex flex-col justify-center">
                        <div className="flex items-center gap-2">
                          <Users style={{ strokeWidth: 2.5 }} className="w-6 h-6 text-[#FACC15] shrink-0" />
                          <div className="text-2xl sm:text-3xl font-black leading-none font-sans">
                            55M
                          </div>
                        </div>
                        <div className="text-xs sm:text-[13px] text-white/95 font-semibold mt-1.5 leading-tight font-sans">
                          Widows in Dire Need
                        </div>
                      </div>

                      {/* Golden Yellow Block: ₹18/Day */}
                      <div className="bg-[#facc15] text-[#18181b] p-4 sm:p-5 min-w-[140px] sm:min-w-[165px] flex flex-col justify-center">
                        <div className="text-2xl sm:text-3xl font-black leading-none font-sans">
                          ₹18/Day
                        </div>
                        <div className="text-xs sm:text-[13px] text-[#18181b] font-bold mt-1.5 leading-tight font-sans">
                          Bhajan Ashram Survival
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lower Section: Saffron Accent Stat + White CTA Card */}
                  <div className="grid grid-cols-12 w-full z-20 shadow-md">
                    <div className="col-span-5 sm:col-span-4 bg-[#e65100] text-white p-4 sm:p-5 flex flex-col justify-center">
                      <div className="flex items-center gap-2">
                        <HeartPulse style={{ strokeWidth: 2.5 }} className="w-6 h-6 text-white shrink-0" />
                        <div className="text-2xl sm:text-3xl font-extrabold leading-none font-sans">
                          69%
                        </div>
                      </div>
                      <div className="text-xs sm:text-[13px] text-white/95 mt-1.5 font-medium leading-tight font-sans">
                        Uninsured in Vrindavan
                      </div>
                    </div>

                    <div className="col-span-7 sm:col-span-8 bg-white text-slate-800 p-4 sm:p-5 flex items-center justify-between gap-3 border-t sm:border-t-0 sm:border-l border-slate-100">
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-snug m-0 font-medium font-sans">
                        Immediate free meals, shelter, and surgeries—zero cost to any Mother.
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenDonate('indian', 'Urgent Matri Seva Relief')}
                        className="w-10 h-10 rounded-full border border-[#bfdbfe] hover:border-[#003896] hover:bg-[#003896] hover:text-white text-[#003896] flex items-center justify-center shrink-0 transition-all cursor-pointer group shadow-xs"
                        aria-label="Donate for Urgent Care"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Silent National Crisis — 6-Card (3x2) Bento Grid */}
      <section id="crisis-overview" className="py-10 sm:py-12 px-4 bg-white scroll-mt-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                A silent national crisis
                <span className="block text-[#64748b] font-light">
                  hidden in plain sight
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Rapidly rising senior populations combined with social ostracization leave destitute widows without family, savings, or meaningful state protection.
              </p>
            </div>
          </div>

          {/* Ultra-Modern Box-Free Editorial Stat Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {CRISIS_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.stat}
                  className="group relative flex flex-col justify-start space-y-4 pt-2"
                >
                  {/* Top Gradient Accent Bar */}
                  <div className={`h-[1.5px] w-16 rounded-full bg-gradient-to-r ${card.barGradient} transition-all duration-300 group-hover:w-full`} />

                  <div className="flex items-center justify-between pt-1">
                    <span className={`main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading ${card.figureColor}`}>
                      {card.stat}
                    </span>
                    <Icon className={`w-6 h-6 ${card.iconColor} opacity-80`} />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Website Theme Blue Banner Strip: ₹18/Day Survival & Direct Lifeline CTA */}
          <div className="mt-10 rounded-2xl bg-[#003896] border border-[#002878] p-6 sm:p-8 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex items-start gap-5 pl-4 border-l-4 border-[#FACC15]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-black text-[#FACC15] font-sans">
                    ₹18/Day
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wider text-white font-sans">
                    Bhajan Ashram Survival
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed m-0 font-sans">
                  Elderly mothers migrating from Bengal, Bangladesh, and Nepal earn at most ₹18/day for two bhajan shifts while battling untreated illness.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-white font-sans">
                <HeartPulse style={{ strokeWidth: 2.5 }} className="w-5 h-5 text-[#FACC15]" />
                <span>Be Their Lifeline Today</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenDonate('indian', 'Urgent Matri Seva Relief')}
                className="btn-donate text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Support a Mother (80G)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ground Reality & How Matri Seva Responds — Anchored Arch Portrait + Numbered Steps */}
      <section id="destitute-widows" className="py-10 sm:py-12 px-4 bg-[#f4f8fe] scroll-mt-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                From Street Abandonment
                <span className="block text-[#64748b] font-light">
                  to Lifelong Matri Seva
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                The Yogananda Trust began in Vrindavan in 2015, helping thousands of abandoned elderly women live with dignity—today supporting 3,100+ mothers every day.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Signature Anchored Arch Portrait (Switches smoothly on step hover) */}
            <div className="lg:col-span-6 bg-[#facc15] border border-[#eab308]/70 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-10 overflow-hidden flex items-end justify-center min-h-[340px] sm:min-h-[400px]">
              <div className="relative w-full max-w-[400px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                {GROUND_RESPONSE_STEPS.map((step, idx) => (
                  <img
                    key={step.step}
                    src={step.image}
                    alt={step.alt}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-out ${idx === activeStepIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: 3 Numbered Step Items with bottom border & hover image swap */}
            <div className="lg:col-span-6 space-y-6">
              <div className="divide-y divide-slate-200/80 border-b border-slate-200/80">
                {GROUND_RESPONSE_STEPS.map((item, idx) => {
                  const isActive = idx === activeStepIndex;
                  return (
                    <div
                      key={item.step}
                      onMouseEnter={() => setActiveStepIndex(idx)}
                      className="flex items-start gap-5 py-5 cursor-pointer group transition-colors"
                    >
                      <div
                        className={`w-11 h-11 rounded-full font-semibold text-sm flex items-center justify-center shrink-0 shadow-sm transition-colors duration-300 ${isActive
                          ? 'bg-[#facc15] text-[#18181b]'
                          : 'bg-[#003896] text-white group-hover:bg-[#facc15] group-hover:text-[#18181b]'
                          }`}
                      >
                        {item.step}
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="!text-[22px] !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.25] m-0">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed m-0 font-sans">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/work/matri-seva-community"
                  className="btn-wonder-primary text-sm"
                >
                  <span>Read about Matri Seva</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Medical Urgency & Aarogyavardhan — 3-Column Tiered Hierarchy Cards */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Why should you care
                <span className="block text-[#64748b] font-light">
                  about medical care for the needy?
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                An estimated 69% of Vrindavan&rsquo;s population is unemployed or in marginal work, with no income for basic healthcare.
              </p>
            </div>
          </div>

          {/* Boxless Modern 3-Column Editorial Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 items-start">
            {/* Column 1: Healthcare barriers */}
            <div className="group space-y-4 pt-2">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#003896]">
                  The Reality
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#003896] to-[#38bdf8] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#003896] leading-[1.2] font-heading">
                    69%
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    unemployed or marginal work
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Healthcare barriers
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed border-t border-slate-100 pt-4 m-0 font-sans">
                Government medical services in Vrindavan cannot meet the need. Many destitute people have no social security, and lack the documents needed for aid or even hospital admission. Too many die from illnesses and injuries that could have been treated.
              </p>
            </div>

            {/* Column 2: Aarogyavardhan Seva */}
            <div className="group space-y-4 pt-2 lg:border-x lg:border-slate-200/80 lg:px-8">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#c89317]">
                  Our Medical Lifeline
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#002878] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#002878] leading-[1.2] font-heading">
                    ₹0 Cost
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    for all destitute
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Aarogyavardhan Seva
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed border-t border-slate-100 pt-4 m-0 font-sans">
                Our Aarogyavardhan programme answers this with free healthcare for all the destitute.
              </p>
            </div>

            {/* Column 3: Why Vrindavan */}
            <div className="group space-y-4 pt-2">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#e65100]">
                  Urgent Focus
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#e65100] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#e65100] leading-[1.2] font-heading">
                    100%
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    urgent need
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Why Vrindavan
                </h3>
              </div>

              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed border-t border-slate-100 pt-4 m-0 font-sans">
                With so many widows and destitute people and so few services, the need here is urgent.
              </p>

              <div className="pt-2">
                <Link
                  to="/work/aarogyavardhan"
                  className="btn-wonder-primary text-sm"
                >
                  <span>Read about Aarogyavardhan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section — Anchored Arch Portrait + Expandable Accordion */}
      <section className="py-10 sm:py-12 px-4 bg-[#f4f8fe]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                FAQs
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Understand the ground reality in Vrindavan and how your support directly reaches elderly mothers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Anchored Portrait */}
            <div className="lg:col-span-5 bg-[#e65100] border border-[#cf4500]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/need-faq-mata.jpg"
                  alt="Elderly Maa in saffron saree cared for in Vrindavan"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>

            {/* Right Column: Interactive Accordion */}
            <div className="lg:col-span-7 divide-y divide-slate-200/80 border-b border-slate-200/80">
              {URGENCY_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0f172a] font-heading">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#334155] leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 lg:text-right space-y-1">
            <p className="text-sm text-[#475569] m-0 font-sans">
              Have another question?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#003896] hover:text-[#e65100] transition-colors no-underline"
            >
              <span>Contact our Vrindavan Sevaks.</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
