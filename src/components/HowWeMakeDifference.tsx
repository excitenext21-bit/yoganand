import React, { useState, useEffect, useRef } from 'react';
import { Utensils, Milk, Stethoscope, Eye, Home, ArrowRight, RotateCw, Building2, HeartPulse } from 'lucide-react';

interface HowWeMakeDifferenceProps {
  onOpenDonate?: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

interface FlipCardItem {
  id: string;
  title: string;
  frontNeed: string;
  backHelp: string;
  image: string;
  imageClass?: string;
  donateProgram: string;
  BackIcon: React.FC<{ className?: string }>;
}

const FLIP_CARDS: FlipCardItem[] = [
  {
    id: 'ashrams',
    title: 'Build & Support Ashrams',
    frontNeed: 'Most widows in Vrindavan cannot afford rent and live alone in small, unhygienic rooms.',
    backHelp: 'The most infirm live in our 4 ashrams with 24/7 care. Others get home visits twice a week and help with rent when needed.',
    image: '/images/need-shelter.jpg',
    imageClass: 'scale-[1.25] origin-bottom',
    donateProgram: 'Matri Seva Ashram (Shelter & Care)',
    BackIcon: Building2
  },
  {
    id: 'sustenance',
    title: 'Provide Essential Sustenance',
    frontNeed: 'A widow singing two shifts in a bhajan ashram earns at most ₹18 a day.',
    backHelp: 'Daily milk and vegetables, and a monthly ration of atta, rice, pulses, oil and essentials.',
    image: '/images/need-nutrition.jpg',
    donateProgram: 'Matri Seva Community',
    BackIcon: Utensils
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Surgeries',
    frontNeed: 'Many live with TB, asthma, cataract, joint problems and other illnesses, with no way to pay for treatment.',
    backHelp: 'Free OPD, medicines, tests, surgeries and hospital care, with bedside attendants and 2 ambulances.',
    image: '/images/need-healthcare.jpg',
    donateProgram: 'Aarogyavardhan (Free Eye & Hospital Surgeries)',
    BackIcon: HeartPulse
  }
];

export const HowWeMakeDifference: React.FC<HowWeMakeDifferenceProps> = ({ onOpenDonate }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04 }
    );

    observer.observe(el);
    // Fallback in case section is already in viewport on initial render
    const fallback = setTimeout(() => setIsVisible(true), 600);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  const useCountUp = (target: number, decimals: number = 2) => {
    const [count, setCount] = useState(target);

    useEffect(() => {
      if (!isVisible) return;
      const duration = 1200;
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentVal = target * ease;
        setCount(Number(currentVal.toFixed(decimals)));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };

      requestAnimationFrame(animate);
    }, [isVisible, target, decimals]);

    return count;
  };

  const count1 = useCountUp(3.34, 2);
  const count2 = useCountUp(31.28, 2);
  const count3 = useCountUp(3.91, 2);
  const count4 = useCountUp(1.10, 2);
  const count5 = useCountUp(25.10, 2);

  const stats = [
    {
      id: 'rations',
      num: count1.toFixed(2),
      unit: 'Lacs',
      desc: 'widow mothers fed through monthly ration distribution',
      icon: Utensils
    },
    {
      id: 'milk',
      num: count2.toFixed(2),
      unit: 'Lacs',
      desc: 'units of milk and vegetables distributed',
      icon: Milk
    },
    {
      id: 'medical',
      num: count3.toFixed(2),
      unit: 'Lacs',
      desc: 'medical assistance given free of cost',
      icon: Stethoscope
    },
    {
      id: 'surgeries',
      num: count4.toFixed(2),
      unit: 'Lacs',
      desc: 'free surgeries, transplants and hospitalisations',
      icon: Eye
    },
    {
      id: 'bedside',
      num: count5.toFixed(2),
      unit: 'Lacs',
      desc: 'home visits',
      icon: Home
    }
  ];

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="how-we-make-a-difference"
      ref={sectionRef}
      className="w-full relative overflow-hidden bg-[#F4F6FA]"
    >
      <div
        className="w-full text-[#18181b] overflow-hidden relative bg-[#F5F5F2]"
      >
        {/* Viewport-fitted Top Block: Header + 3 Flip Cards */}
        <div className="w-full px-6 sm:px-10 max-w-6xl mx-auto py-12 sm:py-14 lg:min-h-[calc(100dvh-72px)] lg:flex lg:flex-col lg:justify-center space-y-8 sm:space-y-10">

          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2
              style={{ fontSize: '24px', color: '#18181b' }}
              className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] leading-snug font-heading m-0"
            >
              How we make a difference
            </h2>
            <p className="text-slate-600 text-[16px] font-sans font-normal leading-relaxed m-0 max-w-xl mx-auto">
              The urgent need in Vrindavan and how our trust serves every mother.
            </p>
          </div>

          {/* 3 Interactive Flip Cards (Inset Photo + Bottom Title & Circular Arrow) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 w-full">
            {FLIP_CARDS.map((card) => {
              const isFlipped = Boolean(flippedIds[card.id]);
              const BackIcon = card.BackIcon;
              return (
                <div
                  key={card.id}
                  onClick={() => toggleFlip(card.id)}
                  onMouseEnter={() => setFlippedIds((prev) => ({ ...prev, [card.id]: true }))}
                  onMouseLeave={() => setFlippedIds((prev) => ({ ...prev, [card.id]: false }))}
                  className="group h-[390px] sm:h-[405px] cursor-pointer select-none"
                  style={{ perspective: '1400px' }}
                >
                  <div
                    className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    {/* FRONT: Yellow Frame + Inset Rounded Photo + Bottom Title & Navy Circle Arrow */}
                    <div
                      className="absolute inset-0 rounded-[20px] bg-[#FACC15] p-1.5 border border-[#eab308] shadow-md flex flex-col justify-between"
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    >
                      {/* Inset Rounded Photo with Front Need Text overlaid at bottom */}
                      <div className="relative flex-1 w-full rounded-[15px] overflow-hidden">
                        <img
                          src={card.image}
                          alt={card.title}
                          className={`w-full h-full object-cover object-[center_15%] transition-transform duration-700 ${card.imageClass || 'group-hover:scale-105'}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <p className="absolute bottom-3.5 left-3.5 right-3.5 text-[16px] text-white font-sans leading-snug m-0 drop-shadow-sm">
                          {card.frontNeed}
                        </p>
                      </div>

                      {/* Bottom Yellow Bar: Title + Circular Navy Arrow */}
                      <div className="px-2.5 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
                        <h3
                          style={{ fontWeight: 400 }}
                          className="text-[16px] sm:text-[17px] font-normal text-[#18181b] font-heading m-0 leading-snug whitespace-nowrap truncate"
                        >
                          {card.title}
                        </h3>
                        <span className="w-9 h-9 rounded-full bg-white text-[#18181b] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* BACK: On Hover / Tap — Light Grey (#F4F6FA) Card with How We Help */}
                    <div
                      className="absolute inset-0 rounded-[20px] overflow-hidden bg-[#F4F6FA] text-[#18181b] border border-[#003896]/15 shadow-xl p-5 flex flex-col justify-between"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-[#FACC15] text-[#18181b] text-[11px] font-bold uppercase tracking-wider">
                          How We Help
                        </span>
                        <RotateCw className="w-4 h-4 text-[#003896]" />
                      </div>

                      <div className="flex flex-col items-center text-center space-y-2.5 my-auto py-2">
                        <BackIcon className="w-11 h-11 text-[#003896] stroke-[1.5]" />
                        <h3
                          style={{ fontWeight: 400 }}
                          className="text-lg sm:text-xl font-normal text-[#003896] font-heading m-0 leading-snug"
                        >
                          {card.title}
                        </h3>
                        <p className="text-[16px] text-slate-700 font-sans leading-relaxed m-0">
                          {card.backHelp}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#003896]/15 flex justify-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDonate?.('indian', card.donateProgram);
                          }}
                          className="btn-donate text-[13px] font-semibold cursor-pointer"
                        >
                          <span>Support This Seva (80G)</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* OUR IMPACT (At the bottom of How we make a difference) */}
          <div className="pt-8 sm:pt-10 w-full">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-10 h-[1px] bg-[#003896]/50"></div>
              <span className="text-xs uppercase tracking-[0.24em] font-bold text-[#003896] font-sans">
                OUR IMPACT
              </span>
              <div className="w-10 h-[1px] bg-[#003896]/50"></div>
            </div>

            <div className="rounded-2xl bg-[#003896] border border-[#002878] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-white/20 w-full items-stretch shadow-lg">
              {stats.map((stat) => {
                const IconComp = stat.icon;
                return (
                  <div
                    key={stat.id}
                    className="px-5 py-4 sm:py-5 flex flex-col justify-start space-y-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComp className="w-5 h-5 text-[#FACC15] shrink-0" />
                      <div className="flex items-baseline gap-1">
                        <span
                          style={{ color: '#FACC15' }}
                          className="text-2xl sm:text-[26px] font-bold tracking-tight !text-[#FACC15] font-heading"
                        >
                          {stat.num}
                        </span>
                        <span
                          style={{ color: '#ffffff' }}
                          className="text-xs font-semibold !text-white font-sans"
                        >
                          {stat.unit}
                        </span>
                      </div>
                    </div>

                    <p
                      style={{ color: '#ffffff' }}
                      className="!text-white/90 text-[16px] leading-snug font-sans m-0 pt-2 border-t border-white/15"
                    >
                      {stat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
