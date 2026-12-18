import React from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  Calendar,
  Sparkles,
  Calculator,
  ArrowRight,
} from 'lucide-react';
import { AttitudesOfSevaSection } from '../components/AttitudesOfSevaSection';

interface HeartOfSevaPageProps {
  onOpenDonate?: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const SEVA_SUBPAGE_CARDS = [
  {
    title: 'Circle of Love',
    line: "15 minutes of your day can be the highlight of a mother's week.",
    to: '/heart-of-seva/circle-of-love',
    image: '/images/heart-of-seva-fb-source.jpg',
    imagePos: 'object-[center_18%]',
    icon: PhoneCall,
    accent: 'text-[#003896]',
    badgeBg: 'bg-blue-50 text-[#003896]',
  },
  {
    title: 'In-Person Seva',
    line: 'Serve the mothers with your own hands in Vrindavan.',
    to: '/heart-of-seva/in-person-seva',
    image: '/images/in-person-seva-card.jpg',
    imagePos: 'object-[center_28%]',
    icon: Calendar,
    accent: 'text-[#e65100]',
    badgeBg: 'bg-orange-50 text-[#e65100]',
  },
  {
    title: 'Healing Prayer',
    line: 'Our mothers pray twice a day for anyone in need. Send a request.',
    to: '/heart-of-seva/healing-prayer',
    image: '/images/fb-mothers-prayer-circle.jpg',
    imagePos: 'object-center',
    icon: Sparkles,
    accent: 'text-[#be123c]',
    badgeBg: 'bg-rose-50 text-[#be123c]',
  },
  {
    title: 'Impact Calculator',
    line: 'See what your gift provides.',
    to: '/heart-of-seva/impact-calculator',
    image: '/images/impact-calculator-card.jpg',
    imagePos: 'object-[center_28%]',
    icon: Calculator,
    accent: 'text-[#b45309]',
    badgeBg: 'bg-amber-50 text-[#b45309]',
  },
];

export const HeartOfSevaPage: React.FC<HeartOfSevaPageProps> = () => {
  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Modern Luminous Mesh Background with Seamlessly Blended Image */}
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
            src="/images/heart-of-seva-hero.jpg"
            alt="Elderly Mother with loving Heart of Seva volunteers at Yogananda Trust"
            className="w-full h-full object-cover object-[72%_22%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  The attitude with which we serve is more important than what we do
                </h1>

                <p className="wonder-load-2 text-[#334155] text-[15.5px] sm:text-[17px] leading-relaxed font-sans m-0">
                  Seva is at the centre of all we do. Our staff and volunteers are trained in the right attitudes of service, so that they serve with love and empathy. Come and serve with us.
                </p>

                <div className="wonder-load-3 pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#ways-to-serve"
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md no-underline"
                  >
                    <span>Explore Ways to Serve</span>
                  </a>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-white">
                <img
                  src="/images/heart-of-seva-hero.jpg"
                  alt="Elderly Mother with loving Heart of Seva volunteers at Yogananda Trust"
                  className="w-full h-full object-cover object-[72%_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Ways to Serve — Sub-Page Navigation Cards */}
      <section id="ways-to-serve" className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SEVA_SUBPAGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group flex flex-col bg-[#F4F6FA] hover:bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#003896]/30 shadow-2xs hover:shadow-xl transition-all duration-300 no-underline"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-200">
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

      {/* 3. Attitudes of Seva Booklet & Satsangs Section */}
      <AttitudesOfSevaSection />
    </div>
  );
};
