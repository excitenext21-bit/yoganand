import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  Heart,
  Clock,
  MapPin,
  ChevronDown,
  Sparkles,
  Home,
  Stethoscope,
  Utensils,
} from 'lucide-react';

interface InPersonSevaPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const IN_PERSON_ACTIVITIES = [
  {
    icon: Home,
    color: 'text-[#003896]',
    time: 'Home Visits',
    title: 'Serve Mothers in Their Homes',
    desc: 'Experience the priceless blessing of visiting mothers in their Vrindavan homes as they welcome you with hearts full of love.',
  },
  {
    icon: Sparkles,
    color: 'text-[#e65100]',
    time: 'Cleaning Drives',
    title: 'Clean Homes for Infirm Mothers',
    desc: 'Participate in cleaning drives for the homes of elderly mothers across Vrindavan who are physically unable to clean themselves.',
  },
  {
    icon: Utensils,
    color: 'text-[#c89317]',
    time: '6:30 AM Daily',
    title: 'Annapurna Kitchen & Ration Seva',
    desc: 'Chop fresh vegetables, roll rotis, serve steaming Sattvic meals, or accompany our vans to deliver monthly grocery kits.',
  },
  {
    icon: Stethoscope,
    color: 'text-[#002878]',
    time: 'Hospital Visits',
    title: 'Bedside & Medical Camp Support',
    desc: 'Visit hospitals where our bedside Sevaks support mothers at every stage, or assist doctors during weekly medical camps.',
  },
  {
    icon: Users,
    color: 'text-[#003896]',
    time: 'Pashu Seva',
    title: 'Feed Dogs, Cows & Monkeys',
    desc: 'Join our daily street feeding and Gaushala rounds to nourish stray dogs, sacred cows, bulls, and monkeys across Vrindavan.',
  },
  {
    icon: Heart,
    color: 'text-[#e65100]',
    time: 'Fellowship',
    title: 'Kirtan, Massages & Festivals',
    desc: 'Spend joyful time in person with the mothers—sing kirtan, offer gentle massages, draw & paint together, and celebrate sacred festivals.',
  },
];

const FAQS = [
  {
    q: 'How do I register to serve in person?',
    a: 'Reach out through our Contact page or contact Divisha at +91 9967970630 / divisha@anandaindi.org at least 3–5 days before your visit to schedule your seva.',
  },
  {
    q: 'Can I come on dates other than those in the Seva Calendar?',
    a: 'Yes! You can come at any time around the year, alone or in a group. Simply call 9967970630 or email divisha@anandaindi.org to confirm your preferred dates.',
  },
  {
    q: 'Do you have longer seva programs?',
    a: 'Yes! We offer weekly, monthly, and quarterly intensive seva programs where volunteers serve across multiple Trust verticals and receive training on the Attitudes of Seva.',
  },
  {
    q: 'Can families and groups participate in Annapurna Seva?',
    a: 'Yes, families, students, and corporate volunteer groups warmly participate in meal preparation, ration delivery, and spending time with our Ashram mothers.',
  },
  {
    q: 'Where is the Vrindavan Ashram located?',
    a: 'Our Head Office and main seva center is at 235 Radha Niwas, Near Old Bus Stand, Vrindavan - 281121.',
  },
];

export const InPersonSevaPage: React.FC<InPersonSevaPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Matching Circle of Love Double-Arch Cusp Layout in Warm Golden Cream (#fef3c7) */}
      <section className="relative w-full bg-[#fef3c7] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[52%] pointer-events-none overflow-hidden">
          <img
            src="/images/in-person-seva-hero.jpg"
            alt="Revered elderly Mata in Vrindavan supported by In-Person Seva"
            className="w-full h-full object-cover object-[68%_15%]"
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
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fde68a]">
                <img
                  src="/images/in-person-seva-hero.jpg"
                  alt="Revered elderly Mata in Vrindavan supported by In-Person Seva"
                  className="w-full h-full object-cover object-[68%_15%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  See Divine Mother
                  <span className="block text-[#e65100]">In Those You Serve</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Serve with your own hands in holy Vrindavan. Join our mothers in their homes, assist in Annapurna kitchen seva, support bedside hospital care, and experience weekly, monthly, or quarterly Seva Pilgrimages.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
                  <Link
                    to="/contact"
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md no-underline"
                  >
                    <span>Yes! I Want to Volunteer</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'General Trust Seva Fund')}
                    className="btn-brand-outline !bg-white text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <span>Sponsor A Day of Seva (80G)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Our Seva Programs — 6 Unified Volunteering Activities */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Serve with your hands
                <span className="block text-[#64748b] font-light">
                  in the sacred land of Braj
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Devotees and well-wishers from across India and the world travel to Vrindavan year-round—alone or in groups—to serve our mothers directly.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#003896]/15 bg-[#fbfaf8]/80">
            {IN_PERSON_ACTIVITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-r border-b border-[#003896]/15 px-6 py-8 sm:px-7 sm:py-9 flex flex-col items-start text-left hover:bg-white transition-colors duration-200"
                >
                  <Icon className={`w-6 h-6 ${item.color}`} strokeWidth={1.6} />
                  <span className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] font-sans ${item.color} inline-flex items-center gap-1`}>
                    <Clock className="w-3.5 h-3.5" /> {item.time}
                  </span>
                  <h3 className="mt-2 mb-2 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Intensive Seva Pilgrimage & Volunteer Video */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
        <div className="site-container space-y-8">
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-blue-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#003896] font-sans">
                <Calendar className="w-4 h-4" />
                <span>Weekly, Monthly &amp; Quarterly Programs</span>
              </div>
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Seva Pilgrimages
                <span className="block text-[#64748b] font-light">
                  what our volunteers experience
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed m-0 font-sans">
                Beyond one-day visits, our weekly, monthly, and quarterly seva programs immerse volunteers across multiple verticals of the Trust alongside training on the right Attitudes of Seva—transforming every participant from within.
              </p>
              <div className="pt-1 flex items-start gap-2.5 text-sm text-[#334155] font-sans">
                <MapPin className="w-4 h-4 text-[#e65100] shrink-0 mt-1" />
                <span>
                  <strong>Ashram Head Office:</strong> 235 Radha Niwas, Near Old Bus Stand, Vrindavan - 281121 · Coordination: <strong>9967970630</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-md">
                <video
                  src="/videos/hero-seva-video.mp4"
                  poster="/images/hero-seva.jpg"
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="py-10 sm:py-12 px-4 bg-[#fbfaf8]">
        <div className="site-container space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                FAQs
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Planning your seva pilgrimage to Vrindavan.
              </p>
            </div>
          </div>

          <div className="max-w-4xl divide-y divide-slate-200/80 border-b border-slate-200/80">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#0f172a] font-heading">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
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
      </section>
    </div>
  );
};
