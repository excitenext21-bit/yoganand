import React, { useState } from 'react';
import { Calculator, ArrowRight, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface ImpactCalculatorPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

interface RealSevaTier {
  id: string;
  amount: number;
  label: string;
  provides: string;
  programName: string;
}

const REAL_SEVA_TIERS: RealSevaTier[] = [
  {
    id: 'vrat-seva',
    amount: 1100,
    label: 'Vrat Seva',
    provides: 'Fruit, snacks, sweets and milk on fasting days for ashram mothers (Vrat Seva)',
    programName: 'Vrat Seva (Service To Mothers)',
  },
  {
    id: 'winter-vastra-seva',
    amount: 1500,
    label: 'Winter Vastra Seva',
    provides: 'Warm winter clothes for an ashram mother (Winter Vastra Seva)',
    programName: "Winter Vastra Seva (Mother's Winter Clothes)",
  },
  {
    id: 'paduka-seva',
    amount: 1500,
    label: 'Paduka Seva',
    provides: 'Footwear for ashram mothers (Paduka Seva)',
    programName: "Paduka Seva (Mother's Footwear)",
  },
  {
    id: 'shayan-seva',
    amount: 2000,
    label: 'Shayan Seva',
    provides: 'Bedding for an ashram mother (Shayan Seva)',
    programName: "Shayan Seva (Mother's Bedding)",
  },
  {
    id: 'nitya-aahar-seva',
    amount: 5000,
    label: 'Nitya Aahar Seva',
    provides: 'Daily milk and vegetables for mothers (Nitya Aahar Seva)',
    programName: 'Nitya Ahar Seva (Daily Milk & Vegetables)',
  },
  {
    id: 'vastra-seva',
    amount: 5000,
    label: 'Vastra Seva',
    provides: 'Clothing for a mother (Vastra Seva)',
    programName: "Vastra Seva (Mother's Clothing)",
  },
  {
    id: 'anna-seva',
    amount: 7500,
    label: 'Anna Seva',
    provides: 'Monthly ration for mothers (Anna Seva)',
    programName: 'Anna Seva (Monthly Ration)',
  },
  {
    id: 'adopt-a-mother',
    amount: 10000,
    label: 'Adopt a Mother',
    provides: 'Everything one ashram mother needs for a month (Adopt a Mother)',
    programName: 'Matri Seva (Adopt a Mother)',
  },
  {
    id: 'aarogyavardhan',
    amount: 12000,
    label: 'Aarogyavardhan',
    provides: 'Medicines, tests, a hospital stay or a surgery (Aarogyavardhan)',
    programName: 'Aarogyavardhan (Medical Care)',
  },
];

export const ImpactCalculatorPage: React.FC<ImpactCalculatorPageProps> = ({ onOpenDonate }) => {
  const [selectedTierId, setSelectedTierId] = useState<string>(REAL_SEVA_TIERS[7].id);

  const selectedTier =
    REAL_SEVA_TIERS.find((tier) => tier.id === selectedTierId) || REAL_SEVA_TIERS[7];

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Modern Luminous Sunlit Radial Glow Background */}
      <section className="relative w-full bg-[#F4F6FA] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 88% 20%, rgba(250, 204, 21, 0.25), transparent 65%), radial-gradient(ellipse 55% 65% at 62% 85%, rgba(0, 56, 150, 0.10), transparent 60%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[56%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, black 0%, black 50%, rgba(0,0,0,0.72) 72%, rgba(0,0,0,0.22) 88%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, black 0%, black 50%, rgba(0,0,0,0.72) 72%, rgba(0,0,0,0.22) 88%, transparent 100%)',
          }}
        >
          <img
            src="/images/impact-calculator-hero-clean.jpg"
            alt="Smiling mother supported by Yogananda Trust Impact Calculator programs"
            className="w-[104%] max-w-none h-full object-cover object-[50%_15%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fcd34d]">
                <img
                  src="/images/impact-calculator-hero-clean.jpg"
                  alt="Smiling mother supported by Yogananda Trust Impact Calculator programs"
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Sacred Impact Calculator:
                  <span className="block text-[#b45309]">see what your gift provides</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Choose your seva contribution. Choose an amount to see how it supports our mothers. All donations are eligible for the 80G tax benefit.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDonate('indian', selectedTier.programName, selectedTier.amount)
                    }
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                  >
                    <span>Donate ₹{selectedTier.amount.toLocaleString()} (80G)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Real Seva Impact Selector (Fit-to-Screen 3x3 Layout) */}
      <section className="py-6 sm:py-8 lg:min-h-[calc(100dvh-76px)] lg:flex lg:items-center px-4 bg-[#fbfaf8]">
        <div className="site-container max-w-5xl mx-auto w-full">
          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
            {/* Compact Header Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F6FA] text-[#003896] flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0f172a] font-heading m-0">
                  Choose your seva contribution
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] m-0 font-sans md:text-right max-w-md">
                Choose an amount to see how it supports our mothers. All donations are eligible for the 80G tax benefit.
              </p>
            </div>

            {/* Compact 3x3 Seva Tiers Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {REAL_SEVA_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`group rounded-2xl p-3.5 sm:p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 border ${
                      isSelected
                        ? 'bg-[#eff6ff] border-[#003896] shadow-xs ring-1 ring-[#003896]/20'
                        : 'bg-[#fbfaf8] hover:bg-white border-slate-200/80 hover:border-[#003896]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`text-base sm:text-lg font-black font-heading ${
                          isSelected ? 'text-[#003896]' : 'text-[#0f172a]'
                        }`}
                      >
                        ₹{tier.amount.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full font-sans ${
                            isSelected
                              ? 'bg-[#003896] text-white'
                              : 'bg-white text-[#475569] border border-slate-200/80'
                          }`}
                        >
                          {tier.label}
                        </span>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[#003896]' : 'text-slate-300 group-hover:text-slate-400'
                          }`}
                        />
                      </div>
                    </div>

                    <p
                      className={`text-xs sm:text-[13px] leading-snug font-sans m-0 ${
                        isSelected ? 'text-[#0f172a] font-medium' : 'text-[#475569]'
                      }`}
                    >
                      {tier.provides}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Compact Active Selection Highlight + Donate CTA Bar */}
            <div className="rounded-2xl bg-[#003896] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-[#FACC15]" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-[15px] font-bold text-white font-heading">
                    Selected: ₹{selectedTier.amount.toLocaleString()} — {selectedTier.label}
                  </div>
                  <p className="text-xs sm:text-[13px] text-blue-100 font-sans m-0 truncate">
                    {selectedTier.provides}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenDonate('indian', selectedTier.programName, selectedTier.amount)
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FACC15] hover:bg-[#eab308] text-[#0f172a] text-sm font-bold font-sans shadow-md transition-all cursor-pointer border-0 shrink-0"
              >
                <span>Donate ₹{selectedTier.amount.toLocaleString()} (80G)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
