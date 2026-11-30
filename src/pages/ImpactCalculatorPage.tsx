import React, { useState } from 'react';
import { Calculator, Utensils, Stethoscope, HeartHandshake, ArrowRight } from 'lucide-react';

interface ImpactCalculatorPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

const PRESET_AMOUNTS = [1500, 3000, 6000, 15000, 25000];

export const ImpactCalculatorPage: React.FC<ImpactCalculatorPageProps> = ({ onOpenDonate }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(3000);

  const mealsFunded = Math.round(selectedAmount / 40);
  const rationMonths = Math.max(1, Math.floor(selectedAmount / 1500));
  const opdVisits = Math.max(2, Math.floor(selectedAmount / 350));

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Double-Arch Cusp Layout in Warm Sunlit Amber-Gold matching the photo */}
      <section className="relative w-full bg-[#fef3c7] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[52%] pointer-events-none overflow-hidden">
          <img
            src="/images/impact-calculator-hero.jpg?v=3"
            alt="Smiling mother supported by Yogananda Trust Impact Calculator programs"
            className="w-full h-full object-cover object-[70%_20%]"
          />
          <svg
            viewBox="0 0 120 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full w-[110px] xl:w-[130px] block"
          >
            <path
              d="M 120,0 L 0,0 C 95,35 95,215 0,250 C 95,285 95,465 0,500 L 120,500 Z"
              fill="#fef3c7"
            />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fcd34d]">
                <img
                  src="/images/impact-calculator-hero.jpg?v=3"
                  alt="Smiling mother supported by Yogananda Trust Impact Calculator programs"
                  className="w-full h-full object-cover object-[70%_20%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Sacred Impact
                  <span className="block text-[#b45309]">Calculator</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  See exactly how every tax-exempt rupee transforms lives—funding Sattvic meals, monthly doorstep ration kits, free OPD care, and lifelong shelter in Vrindavan.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'General Trust Seva Fund', selectedAmount)}
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                  >
                    <span>Donate ₹{selectedAmount.toLocaleString()} (80G)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Impact Calculator */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8]">
        <div className="site-container max-w-4xl mx-auto space-y-10">
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-xs space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0f766e] flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0f172a] font-heading m-0">
                  Choose Your Seva Contribution
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] m-0 font-sans">
                  Select an amount to preview your direct impact across our Vrindavan programs.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {PRESET_AMOUNTS.map((amt) => {
                const active = selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer border ${active
                      ? 'bg-[#003896] text-white border-[#003896] shadow-sm'
                      : 'bg-[#fbfaf8] text-[#0f172a] border-slate-200 hover:border-[#003896]/40'
                      }`}
                  >
                    ₹{amt.toLocaleString()}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-6 rounded-2xl bg-[#f4f8fe] border border-blue-100 space-y-2">
                <Utensils className="w-6 h-6 text-[#003896]" />
                <div className="main-heading !font-normal text-[#003896] font-heading">
                  {mealsFunded}+
                </div>
                <div className="text-sm font-bold text-[#0f172a] font-heading">
                  Hot Sattvic Meals
                </div>
                <p className="text-xs text-[#475569] m-0 font-sans">
                  Freshly cooked vegetarian plates delivered to elderly mothers &amp; patients.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fff7ed] border border-orange-100 space-y-2">
                <HeartHandshake className="w-6 h-6 text-[#e65100]" />
                <div className="main-heading !font-normal text-[#e65100] font-heading">
                  {rationMonths}
                </div>
                <div className="text-sm font-bold text-[#0f172a] font-heading">
                  Monthly Ration Kits
                </div>
                <p className="text-xs text-[#475569] m-0 font-sans">
                  Full month’s atta, rice, pulses, mustard oil &amp; essentials for a community Mata.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#ecfdf5] border border-emerald-100 space-y-2">
                <Stethoscope className="w-6 h-6 text-[#047857]" />
                <div className="main-heading !font-normal text-[#047857] font-heading">
                  {opdVisits}+
                </div>
                <div className="text-sm font-bold text-[#0f172a] font-heading">
                  OPD &amp; Medicine Kits
                </div>
                <p className="text-xs text-[#475569] m-0 font-sans">
                  Doctor consultations, diagnostic checks &amp; chronic prescriptions at ₹0 cost.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <span className="text-xs sm:text-sm text-[#475569] font-sans">
                100% of your contribution is eligible for <strong>80G tax deduction</strong>.
              </span>
              <button
                type="button"
                onClick={() => onOpenDonate('indian', 'General Trust Seva Fund', selectedAmount)}
                className="btn-donate text-sm font-semibold cursor-pointer inline-flex items-center gap-2"
              >
                <span>Sponsor ₹{selectedAmount.toLocaleString()} Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
