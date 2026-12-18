import React, { useState } from 'react';
import { SevaPhotoShowcase } from '../components/SevaPhotoShowcase';
import {
  Utensils,
  Heart,
  Users,
  ChevronDown,
} from 'lucide-react';

interface PashuSevaPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

const PASHU_STATS = [
  {
    number: '250',
    label: 'monkeys',
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
  },
  {
    number: '163',
    label: 'dogs',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
  },
  {
    number: '72',
    label: 'cows',
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
  },
  {
    number: '36',
    label: 'bulls',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    number: '2',
    label: 'meals every day',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#facc15]',
  },
];

const PHOTO_SLIDES = [
  {
    image: '/images/pashu-real-monkeys.jpg',
    pos: 'object-[center_32%]',
    caption: 'Trust staff hand-feeding Vrindavan street monkeys every day',
  },
  {
    image: '/images/pashu-real-dogs.jpg',
    pos: 'object-[center_45%]',
    caption: 'Street dogs and monkeys lining up happily to greet our feeders',
  },
  {
    image: '/images/pashu-real-cows-2.jpg',
    pos: 'object-[center_45%]',
    caption: 'Daily meals served with care to Vrindavan’s street cows and bulls',
  },
  {
    image: '/images/seva-9.jpg',
    pos: 'object-[center_25%]',
    caption: 'Every animal fed to their heart’s content across Vrindavan',
  },
  {
    image: '/images/pashu-real-cows-1.png',
    pos: 'object-center',
    caption: 'Nourishing stray cows along Vrindavan’s lanes twice every day',
  },
  {
    image: '/images/fb-pashu-puppies.jpg',
    pos: 'object-center',
    caption: 'A daily bond of friendship that began during the lockdown',
  },
];

const PROTECTION_PILLARS = [
  {
    icon: Utensils,
    title: 'Two meals, every day',
    desc: "Every day, without a break, our staff feed the monkeys, dogs and cows who live on Vrindavan's streets.",
  },
  {
    icon: Heart,
    title: 'Every life form',
    desc: 'We care for 163 stray dogs, 72 cows, 36 bulls and 250 monkeys, and all of them are fed till they are full.',
  },
  {
    icon: Users,
    title: 'A bond of trust',
    desc: 'The animals know our staff and wait for them, a friendship that began in the lockdown.',
  },
];

const FAQS = [
  {
    q: 'What is the Pashu Seva Program?',
    a: 'It serves animals in Vrindavan that need help. Our staff give two meals a day to the monkeys, dogs and cows who wander the streets.',
  },
  {
    q: 'Why was the Pashu Seva Program initiated?',
    a: 'During the lockdown, Vrindavan had no pilgrims and most feeders could not leave their homes, so stray animals were starving. The Trust took special permission from the government to feed them, and has continued ever since.',
  },
  {
    q: 'What kind of animals are served?',
    a: 'The Yogananda Trust believes in serving every life form. We feed 163 stray dogs, 72 cows, 36 bulls and 250 monkeys.',
  },
  {
    q: 'How can you contribute towards the Pashu Seva Program?',
    a: 'Donate to Pashu Seva to keep them fed and better their conditions.',
  },
];

export const PashuSevaPage: React.FC<PashuSevaPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Theme Golden Yellow Banner with Clear Pashu Seva Photo */}
      <section className="relative w-full bg-[#facc15] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/hero-pashu-fed.jpg"
            alt="Yogananda Trust sevak hand-feeding hungry street animals along a Vrindavan lane"
            className="w-full h-full object-cover object-[68%_28%] pl-20 xl:pl-24"
          />

          <svg
            viewBox="0 0 320 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 left-0 h-full w-[220px] xl:w-[270px] block"
          >
            <path
              d="M 0,0 L 175,0 C 235,95 95,180 120,285 C 145,390 215,495 145,600 L 0,600 Z"
              fill="#eab308"
            />
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#facc15"
            />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Pashu Seva &amp;
                  <br />
                  Sacred Cow Care
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-[16px] sm:text-[17px] leading-relaxed font-sans m-0">
                  Animal welfare is a human responsibility. Every day, our staff give two meals to the dogs, cows and monkeys on Vrindavan&rsquo;s streets.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Pashu Seva')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate to Pashu Seva (80G)</span>
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#eab308]">
                <img
                  src="/images/hero-pashu-fed.jpg"
                  alt="Yogananda Trust sevak hand-feeding hungry street animals along a Vrindavan lane"
                  className="w-full h-full object-cover object-[65%_28%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Merged 5 Stats + Real Photo Slider Section */}
      <section className="py-8 sm:py-10 lg:min-h-[calc(100dvh-76px)] lg:flex lg:items-center px-4 bg-[#F4F6FA] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto w-full space-y-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 text-center pb-6 border-b border-slate-200/80">
            {PASHU_STATS.map((stat) => (
              <div key={stat.label} className="group flex flex-col items-center space-y-2 pt-1">
                <div
                  className={`h-[2px] w-14 rounded-full bg-gradient-to-r ${stat.barGradient} transition-all duration-300 group-hover:w-20`}
                />
                <div
                  className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}
                >
                  {stat.number}
                </div>
                <p className="text-[15px] sm:text-[16px] font-medium text-[#0f172a] leading-snug font-sans m-0">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <SevaPhotoShowcase slides={PHOTO_SLIDES} label="Pashu Seva photo" />
        </div>
      </section>

      {/* 3. Sanctuary Overview + Lockdown Origin Story */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sanctuary for the voiceless
                <br className="hidden sm:block" /> in the sacred land of Braj
              </h2>
              <div className="space-y-4 text-[#334155] text-[16px] leading-relaxed font-sans">
                <p className="m-0">
                  During the lockdown, Vrindavan had no pilgrims and most feeders could not leave their homes. Stray animals were starving: dogs howled with hunger, and monkeys and cows were dying by the roadside. The Yogananda Trust took special permission from the government to care for them, and our staff drove around Vrindavan in our ambulances twice a day so that no animal went hungry.
                </p>
                <p className="m-0">
                  Our staff found such joy in this seva that we never stopped. Today the animals know our staff and feel safe with them. They line up on their own and greet us happily, knowing two meals a day are waiting.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDonate('indian', 'Pashu Seva')}
                  className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                >
                  <span>Donate to Pashu Seva (80G)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-lg bg-[#F4F6FA]">
                <img
                  src="/images/seva-9.jpg"
                  alt="Trust staff hand-feeding street monkeys in Vrindavan"
                  className="w-full h-[380px] sm:h-[420px] object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Protect Vrindavan's Animals — Box-Free Theme Navy 3-Col Band */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container">
          <div className="pb-6 border-b border-white/20">
            <h2
              style={{ color: '#ffffff' }}
              className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.2] m-0"
            >
              How we protect Vrindavan&rsquo;s animals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {PROTECTION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="py-7 md:pt-9 md:pb-2 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3.5"
                >
                  <Icon className="w-8 h-8 text-[#FACC15]" strokeWidth={1.6} />
                  <h3
                    style={{ color: '#ffffff', fontWeight: 400 }}
                    className="text-[19px] font-normal !text-white font-heading m-0 leading-snug"
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-[16px] text-blue-100/85 leading-relaxed m-0 font-sans">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. The Spiritual Meaning of Pashu Seva — Serene Light Grey Editorial Band */}
      <section className="py-12 sm:py-16 px-4 bg-[#F4F6FA] text-[#18181b]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                The spiritual meaning of Pashu Seva
              </h2>
              <div className="w-14 h-0.5 bg-[#003896] rounded-full" />
            </div>

            <div className="lg:col-span-7 lg:border-l border-slate-300/80 lg:pl-12">
              <p className="text-[16px] sm:text-[17.5px] text-[#334155] leading-relaxed font-sans m-0">
                In Braj, where Sri Krishna grew up as Gopala, the protector of cows, serving animals has always been a form of worship. Our scriptures teach that the same Divine lives in every creature. Animals cannot ask for help, so feeding them is pure seva, given without expecting anything in return. The teachings of Paramhansa Yogananda remind us to see God in all life. Every meal you give through Pashu Seva is an offering of love to the Divine, who dwells in every living being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sponsor Pashu Seva: Nourish a Life Today (Highlighted Golden Yellow CTA Band) */}
      <section className="py-12 sm:py-16 px-4 bg-[#FACC15] text-[#18181b]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sponsor Pashu Seva: nourish a life today
              </h2>
              <p className="text-[#0f172a]/85 text-[16px] sm:text-[17px] leading-relaxed m-0 font-sans">
                Donate any amount to keep Vrindavan&rsquo;s animals fed (80G).
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenDonate('indian', 'Pashu Seva')}
                className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
              >
                <span>Donate to Pashu Seva (80G)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="pb-5 mb-8 border-b border-slate-200/80">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 bg-[#003896] rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[300px] sm:min-h-[360px]">
              <div className="w-full max-w-[340px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/pashu-real-dogs.jpg"
                  alt="Trust staff feeding street dogs and monkeys in Vrindavan"
                  className="w-full h-full object-cover object-[center_45%]"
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
                      <span className="text-[17px] sm:text-[18px] font-semibold text-[#0f172a] font-heading">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-[16px] text-[#334155] leading-relaxed font-sans">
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
