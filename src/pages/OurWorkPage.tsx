import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  HeartPulse,
  Heart,
  UtensilsCrossed,
  ArrowRight,
} from 'lucide-react';

interface OurWorkPageProps {
  onOpenDonate?: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const WORK_SUBPAGE_CARDS = [
  {
    title: 'Matri Seva Ashram',
    line: 'Safe shelter, wholesome meals, bedside care and loving sisterhood in our 4 Vrindavan ashrams.',
    to: '/work/matri-seva-ashram',
    image: '/images/matriseva-ashram-hero-new.jpg?v=2',
    imagePos: 'object-[78%_18%]',
    icon: Home,
    accent: 'text-[#003896]',
    badgeBg: 'bg-blue-50 text-[#003896]',
  },
  {
    title: 'Matri Seva Community',
    line: 'Daily milk, fresh vegetables, monthly rations, rent support and medical care for 3,100+ mothers.',
    to: '/work/matri-seva-community',
    image: '/images/hero-community-sacred.jpg',
    imagePos: 'object-center',
    icon: ShoppingBag,
    accent: 'text-[#0284c7]',
    badgeBg: 'bg-sky-50 text-[#0284c7]',
  },
  {
    title: 'Aarogyavardhan Healthcare',
    line: 'Free OPD consultations, surgeries, ambulances, bedside attendants and medicines for the destitute.',
    to: '/work/aarogyavardhan',
    image: '/images/fb-medical-care.jpg',
    imagePos: 'object-[center_20%]',
    icon: HeartPulse,
    accent: 'text-[#059669]',
    badgeBg: 'bg-emerald-50 text-[#059669]',
  },
  {
    title: 'Pashu Seva',
    line: 'Two nourishing meals every single day for Vrindavan’s street dogs, cows, bulls and monkeys.',
    to: '/pashu-seva',
    image: '/images/pashu-cows-eating-grass.jpg',
    imagePos: 'object-[center_68%]',
    icon: Heart,
    accent: 'text-[#d97706]',
    badgeBg: 'bg-amber-50 text-[#d97706]',
  },
  {
    title: 'Meal Heals',
    line: 'Nutritious daily meals and healing prayers for 650+ patients and families outside AIIMS, New Delhi.',
    to: '/work/meal-heals',
    image: '/images/fb-meal-heals-aiims-queue.jpg',
    imagePos: 'object-[center_22%]',
    icon: UtensilsCrossed,
    accent: 'text-[#e65100]',
    badgeBg: 'bg-orange-50 text-[#e65100]',
  },
];

export const OurWorkPage: React.FC<OurWorkPageProps> = ({ onOpenDonate }) => {
  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Luminous Mesh Background matching Heart of Seva */}
      <section className="relative w-full bg-[#F4F6FA] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center border-b border-slate-200/70">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 15% 20%, rgba(250, 204, 21, 0.22), transparent 65%), radial-gradient(ellipse 55% 70% at 45% 88%, rgba(0, 56, 150, 0.09), transparent 60%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.92) 38%, black 55%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.92) 38%, black 55%)',
          }}
        >
          <img
            src="/images/fb-festivals-garlands.jpg"
            alt="Vrindavan mothers and Trust volunteers together during seva"
            className="w-full h-full object-cover object-[center_28%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Serving destitute mothers, patients and animals as one family
                </h1>

                <p className="wonder-load-2 text-[#334155] text-[15.5px] sm:text-[17px] leading-relaxed font-sans m-0">
                  From residential care in our 4 Vrindavan ashrams and doorstep support for 3,100+ community mothers to free medical treatment, daily Pashu Seva and hot meals outside AIIMS, New Delhi — explore every initiative.
                </p>

                <div className="wonder-load-3 pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#our-programmes"
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md no-underline"
                  >
                    <span>Explore Our Programmes</span>
                  </a>
                  {onOpenDonate && (
                    <button
                      type="button"
                      onClick={() => onOpenDonate('indian')}
                      className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm sm:text-base font-semibold bg-[#003896] hover:bg-[#002878] text-white border border-[#003896] transition-all shadow-md cursor-pointer font-sans"
                    >
                      Donate Now (80G)
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-2 border-white">
                <img
                  src="/images/fb-festivals-garlands.jpg"
                  alt="Vrindavan mothers and Trust volunteers together during seva"
                  className="w-full h-full object-cover object-[center_28%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Five Seva Initiatives — Sub-Page Navigation Cards matching Heart of Seva */}
      <section id="our-programmes" className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-8">
          <div className="pb-4 border-b border-slate-200/80">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              Our programmes of selfless service
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {WORK_SUBPAGE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className={`${colSpan} group flex flex-col bg-[#F4F6FA] hover:bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#003896]/30 shadow-2xs hover:shadow-xl transition-all duration-300 no-underline`}
                >
                  <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-200">
                    <img
                      src={card.image}
                      alt={card.title}
                      className={`w-full h-full object-cover ${card.imagePos} group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                    <div
                      className={`absolute top-3.5 left-3.5 w-9 h-9 rounded-xl ${card.badgeBg} flex items-center justify-center shadow-xs`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="!text-[17px] font-semibold text-[#0f172a] group-hover:text-[#003896] transition-colors font-heading m-0 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed font-sans m-0">
                        {card.line}
                      </p>
                    </div>

                    <div className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold font-sans ${card.accent}`}>
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
