import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  ShieldAlert,
  Stethoscope,
  FileWarning,
  Users,
  BarChart3,
} from 'lucide-react';

interface NeedAndUrgencyPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const HEALTHCARE_GAPS = [
  {
    icon: Stethoscope,
    title: 'Overwhelmed Local Infrastructure',
    text: 'The government medical infrastructure in Vrindavan is unable to cope with the scale of urgent geriatric and chronic care required.',
  },
  {
    icon: ShieldAlert,
    title: 'No Social Security Safety Net',
    text: 'Grossly inadequate public healthcare access leaves abandoned elderly women without social security or dependable governmental support.',
  },
  {
    icon: FileWarning,
    title: 'Missing Identity Documents',
    text: 'Many destitute mothers lack the paperwork required for government aid, charitable relief, or even basic hospital admissions.',
  },
  {
    icon: HeartPulse,
    title: 'Preventable Loss of Life',
    text: 'Without timely intervention, frail mothers die from treatable illnesses, untreated cataracts, TB, asthma, and everyday injuries.',
  },
];

export const NeedAndUrgencyPage: React.FC<NeedAndUrgencyPageProps> = ({ onOpenDonate }) => {
  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Framed Editorial Rounded Card (Matching Reference Layout) */}
      <section className="bg-[#FAF7F0] pt-[72px] sm:pt-[76px] lg:pt-[80px] pb-4 sm:pb-6 px-3 sm:px-6 lg:px-8 select-none border-b border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] overflow-hidden min-h-[540px] sm:min-h-[580px] lg:h-[76vh] lg:min-h-[550px] lg:max-h-[670px] flex flex-col justify-between shadow-[0_20px_50px_-15px_rgba(33,58,82,0.25)] bg-[#213a52]">
            
            {/* Background Photograph (Right Side) */}
            <img
              src="/images/threat-of-begging.jpg"
              alt="Destitute elderly mothers in Vrindavan needing urgent medical care and shelter"
              className="absolute right-0 top-0 bottom-0 w-full md:w-[68%] lg:w-[60%] h-full object-cover object-[75%_25%] pointer-events-none select-none"
            />

            {/* Seamless Atmospheric Gradient Overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#213a52] via-[#213a52]/95 sm:via-[#213a52]/85 md:via-[#213a52]/65 to-transparent pointer-events-none z-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#213a52] via-transparent to-[#213a52]/35 pointer-events-none z-0"
            />

            {/* Distinct Inner Hairline Border Frame (Signature Reference Detail) */}
            <div
              aria-hidden="true"
              className="absolute inset-3 sm:inset-4 lg:inset-5 rounded-[20px] sm:rounded-[26px] lg:rounded-[30px] border border-white/25 pointer-events-none z-10"
            />

            {/* Top-Right 2x2 Diagonal Arrow Cluster (Signature Reference Iconography) */}
            <div
              aria-hidden="true"
              className="absolute top-6 right-6 sm:top-8 sm:right-8 lg:top-10 lg:right-10 z-20 grid grid-cols-2 gap-2 sm:gap-2.5 text-[#E4FA75] pointer-events-none select-none opacity-90"
            >
              <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.8]" />
              <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.8]" />
              <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.8]" />
              <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.8]" />
            </div>

            {/* Main Editorial Content (Left Aligned) */}
            <div className="relative z-20 p-6 sm:p-8 lg:p-11 xl:p-12 flex-1 flex flex-col justify-center max-w-2xl">
              {/* Eyebrow Tag */}
              <div className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-white/85 mb-4 sm:mb-5">
                // URGENT VRINDAVAN GERIATRIC RELIEF
              </div>

              {/* Display Headline in Radiant Lime/Yellow */}
              <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[52px] font-bold text-[#E4FA75] tracking-tight leading-[1.12] mb-4 sm:mb-5">
                Why Vrindavan’s Abandoned Elderly Matas Need Urgent Care Today
              </h1>

              {/* Description Subtext */}
              <p className="font-sans text-sm sm:text-base lg:text-[16.5px] text-white/90 leading-relaxed max-w-lg mb-6 sm:mb-8 font-normal">
                Across India, millions of elderly citizens and widows live without income, healthcare, or shelter. In Vrindavan and Radhakund, thousands survive on meager alms—your compassion is their only lifeline.
              </p>

              {/* Action Button */}
              <div>
                <button
                  type="button"
                  onClick={() => onOpenDonate('indian', 'Urgent Matri Seva Relief')}
                  className="bg-[#E4FA75] hover:bg-[#d5ee58] text-[#182a3a] font-sans font-semibold text-sm sm:text-[15px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full inline-flex items-center gap-2.5 transition-all duration-300 shadow-lg hover:scale-105 cursor-pointer"
                >
                  <span>Donate Now (80G)</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Bottom Docked Pills (Along Inner Frame Line) */}
            <div className="relative z-20 px-6 sm:px-10 lg:px-14 pb-5 sm:pb-7 lg:pb-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="rounded-full border border-white/35 bg-[#213a52]/60 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/90 font-medium">
                +SAVE ELDERLY LIVES
              </span>
              <span className="rounded-full border border-white/35 bg-[#213a52]/60 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/90 font-medium">
                +PROVIDE HEALTHCARE
              </span>
              <span className="rounded-full border border-white/35 bg-[#213a52]/60 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-white/90 font-medium">
                +DIGNIFIED SHELTER
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Why Elderly & Why Widow Welfare Is A Serious Problem — 3-Column Bento Layout */}
      <section className="py-16 sm:py-20 px-4 bg-white">
        <div className="site-container space-y-10 sm:space-y-12">
          
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="!text-[28px] sm:!text-[36px] font-bold tracking-[-0.025em] text-[#111827] font-sans leading-tight m-0">
                A silent national crisis hidden in plain sight
              </h2>
            </div>
            <p className="lg:col-span-5 text-[#444444] text-sm sm:text-[15.5px] leading-relaxed m-0 font-sans">
              Rapidly rising senior populations combined with social ostracization leave destitute widows without family, savings, or meaningful state protection.
            </p>
          </div>

          {/* 3-Column Layout: [2 Left Cards] [Center Portrait] [2 Right Cards] */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column (2 Stacked Colorful Cards) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Card 1: Soft Blue (177M Elderly) */}
              <div className="bg-[#dbeafe] rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-xs border border-[#bfdbfe]/70 min-h-[220px] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center">
                  <BarChart3 className="w-8 h-8 text-[#1e3a8a] stroke-[2]" />
                </div>
                <div className="space-y-2 pt-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#1e3a8a] tracking-tight leading-none font-sans">
                    177M
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#1e3a8a]/90 leading-relaxed font-sans m-0">
                    <strong className="font-bold text-[#1e3a8a]">Elderly Population by 2025:</strong> As per UN reports, India’s aging senior population is rising rapidly without adequate geriatric care systems.
                  </p>
                </div>
              </div>

              {/* Card 2: Soft Mint (1 in 6 Facing Abuse) */}
              <div className="bg-[#dcfce7] rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-xs border border-[#bbf7d0]/70 min-h-[220px] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center">
                  <ShieldAlert className="w-8 h-8 text-[#14532d] stroke-[2]" />
                </div>
                <div className="space-y-2 pt-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#14532d] tracking-tight leading-none font-sans">
                    1 in 6
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#14532d]/90 leading-relaxed font-sans m-0">
                    <strong className="font-bold text-[#14532d]">Elderly Persons Face Abuse:</strong> WHO estimates 1 in 6 seniors above 60 face physical, emotional, or economic abandonment in India.
                  </p>
                </div>
              </div>
            </div>

            {/* Center Column: Portrait Photo */}
            <div className="md:col-span-2 lg:col-span-4 min-h-[380px] lg:min-h-full rounded-3xl overflow-hidden shadow-xl bg-slate-100">
              <img
                src="/images/Anupama-Maa.webp"
                alt="Elderly Mata in Vrindavan living with sacred dignity"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Right Column (2 Stacked Colorful Cards) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Card 3: Soft Lavender (55M Widows) */}
              <div className="bg-[#f3e8ff] rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-xs border border-[#e9d5ff]/70 min-h-[220px] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-[#581c87] stroke-[2]" />
                </div>
                <div className="space-y-2 pt-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#581c87] tracking-tight leading-none font-sans">
                    55M
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#581c87]/90 leading-relaxed font-sans m-0">
                    <strong className="font-bold text-[#581c87]">Widows in Dire Conditions:</strong> Over 55 million widows across India endure severe social isolation, lack of pensions, and family disownment.
                  </p>
                </div>
              </div>

              {/* Card 4: Soft Warm Amber (0.0001% Government Aid) */}
              <div className="bg-[#fef9c3] rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-xs border border-[#fef08a]/70 min-h-[220px] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center">
                  <HeartPulse className="w-8 h-8 text-[#713f12] stroke-[2]" />
                </div>
                <div className="space-y-2 pt-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#713f12] tracking-tight leading-none font-sans">
                    0.0001%
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-[#713f12]/90 leading-relaxed font-sans m-0">
                    <strong className="font-bold text-[#713f12]">Reached by Direct State Aid:</strong> Less than 0.0001% of destitute widows receive meaningful governmental pensions or medical relief.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Destitute Widows in Vrindavan & The Matri Seva Response */}
      <section id="destitute-widows" className="py-16 sm:py-20 px-4 bg-[#f6f4f0] scroll-mt-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Detailed Ground Reality */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="!text-[26px] sm:!text-[32px] font-medium tracking-[-0.02em] text-[#18181b] font-heading leading-snug m-0">
                  Surviving on ₹18 a day in Vrindavan’s bhajan ashrams
                </h2>
              </div>

              <div className="space-y-4 text-slate-700 text-sm sm:text-[15.5px] leading-relaxed font-sans">
                <p className="m-0">
                  A National Commission for Women (NCW) report on Vrindavan widows reveals that elderly mothers migrating primarily from <strong>Bengal, Bangladesh, and Nepal</strong> often lack employable skills and are forced to rely on bhajan ashrams and begging for survival. Those who attend bhajan ashrams earn a maximum of <strong>₹18 per day</strong>—and only if they complete two full shifts.
                </p>
                <p className="m-0">
                  Robbed of their inheritance and homes by family members, most cannot afford rent and live in cramped, unhygienic quarters. The national pension scheme of <strong>₹1,000 per month</strong> is grossly insufficient, and state or civil society assistance falls far short of their basic needs.
                </p>
                <p className="m-0">
                  Many suffer silently from tuberculosis, asthma, cataracts, blindness, severe joint pain, cancer, organ failure, dementia, and Parkinson’s disease—unable to access or afford the medical care they desperately need.
                </p>
              </div>

              {/* Key Ground Facts Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="text-xl font-bold text-[#e65100] font-sans">₹18 / day</div>
                  <p className="text-xs text-[#444444] mt-1 m-0 font-sans">
                    Max earned for 2 bhajan ashram shifts
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="text-xl font-bold text-[#003896] font-sans">₹1,000 / mo</div>
                  <p className="text-xs text-[#444444] mt-1 m-0 font-sans">
                    Insufficient national pension support
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="text-xl font-bold text-[#18181b] font-sans">7.5+ Years</div>
                  <p className="text-xs text-[#444444] mt-1 m-0 font-sans">
                    Rehabilitating mothers off the streets
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Matri Seva Program Solution Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src="/images/volunteer2.jpg"
                  alt="Matri Seva Program serving hot meals and love to elderly Matas in Vrindavan"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="text-xl font-semibold text-[#18181b] font-heading m-0">
                  Bridging the gap with food, shelter &amp; spiritual upliftment
                </h3>
                <p className="text-xs sm:text-sm text-[#444444] leading-relaxed m-0 font-sans">
                  Paramhansa Yogananda Public Charitable Trust began operating in Vrindavan to urgently uplift deprived elderly women. Over the last 7.5+ years, we have rehabilitated thousands of mothers from abject poverty and street begging—now providing <strong>3,200+ abandoned Mothers</strong> with complete daily care, dignity, and self-respect.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/work/matri-seva-community"
                    className="btn-donate text-xs sm:text-sm font-semibold no-underline"
                  >
                    <span>Read more about Matri Seva</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Context Cards: Why Vrindavan & The Fear of Neglected Passing */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#003896] font-sans block">
                WHY VRINDAVAN?
              </span>
              <h3 className="text-xl font-medium text-[#18181b] font-heading m-0">
                Seeking spiritual refuge under Lord Krishna’s feet
              </h3>
              <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                For centuries, Matas from across rural India—including Odisha and Uttar Pradesh—have migrated to the sacred city of Vrindavan after being ostracized by their families. Without land rights or savings, they arrive seeking spiritual solace in their final years.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e65100] font-sans block">
                EMOTIONAL &amp; SPIRITUAL TRAUMA
              </span>
              <h3 className="text-xl font-medium text-[#18181b] font-heading m-0">
                The fear of neglected passing
              </h3>
              <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                Beyond physical hunger, the deepest emotional trauma is acute loneliness and the terrifying fear of dying alone with no one to perform sacred final Vedic rites—a dignity our Trust guarantees to every mother.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Medical Care? — Feature Section */}
      <section className="bg-[#facc15] text-[#18181b] py-16 sm:py-20 px-4">
        <div className="site-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="!text-[28px] sm:!text-[36px] font-medium tracking-[-0.02em] text-[#18181b] font-heading leading-tight m-0">
                Why should you care about access to medical care for the needy?
              </h2>
              <p className="text-sm sm:text-base text-[#18181b]/85 leading-relaxed max-w-2xl m-0 font-sans">
                <strong>The Aarogyavardhan program</strong> aims to address Vrindavan’s severe healthcare gap by providing 100% free medical, surgical, and bedside care for all elderly Matas.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white/95 rounded-3xl p-6 sm:p-8 border border-white shadow-sm flex items-center gap-5">
              <div className="text-[42px] sm:text-[50px] font-bold tracking-tight text-[#003896] leading-none font-sans shrink-0">
                69%
              </div>
              <p className="text-xs sm:text-sm text-[#334155] font-medium leading-snug m-0 font-sans">
                of Vrindavan’s population is estimated to be unemployed or marginal workers with no income to afford basic healthcare.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HEALTHCARE_GAPS.map((gap) => {
              const Icon = gap.icon;
              return (
                <div
                  key={gap.title}
                  className="bg-white/95 rounded-2xl p-6 border border-white shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#facc15]/30 text-[#18181b] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#18181b] font-heading m-0">
                    {gap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#444444] leading-relaxed m-0 font-sans">
                    {gap.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#18181b]/15">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#18181b]" />
              <span className="text-sm font-semibold text-[#18181b] font-sans">
                Aarogyavardhan delivers free OPD clinics, medicines, and cataract surgeries.
              </span>
            </div>
            <Link
              to="/work/aarogyavardhan"
              className="inline-flex items-center gap-2 bg-[#18181b] hover:bg-[#003896] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors no-underline"
            >
              <span>Read more about Aarogyavardhan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
