import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SevaPhotoShowcase } from '../components/SevaPhotoShowcase';
import {
  Sparkles,
  HeartHandshake,
  Wind,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

interface MealHealsPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string, amount?: number) => void;
}

const PHOTO_SLIDES = [
  {
    image: '/images/meal-heals-real-queue.png',
    pos: 'object-[center_8%]',
    caption: 'Serving hot, nourishing meals outside AIIMS, New Delhi every day',
  },
  {
    image: '/images/meal-heals-real-prayer.png',
    pos: 'object-[center_8%]',
    caption: 'Paramhansa Yogananda’s healing prayers shared alongside daily meals',
  },
  {
    image: '/images/fb-meal-heals-van-serving.jpg',
    pos: 'object-[center_8%]',
    caption: 'Sevaks offering emotional support, friendship and a listening ear to families',
  },
  {
    image: '/images/meal-heals-real-launch.png',
    pos: 'object-[center_8%]',
    caption: 'Inaugurated on Akshay Tritiya, 30 April 2025 with Dr. D.R. Kaarthikeyan & guests',
  },
  {
    image: '/images/meal-heals-real-team.png',
    pos: 'object-[center_8%]',
    caption: 'Our dedicated Meal Heals volunteers and ONGC-supported service outside AIIMS',
  },
  {
    image: '/images/meal-heals-real-serving.png',
    pos: 'object-[center_8%]',
    caption: 'Bringing nourishment, dignity and hope to patients and caregivers every day',
  },
];

const HEALING_PILLARS = [
  {
    icon: Sparkles,
    title: "Paramhansa Yogananda's healing prayers",
    desc: 'Gentle prayers that bring comfort, hope and strength.',
  },
  {
    icon: HeartHandshake,
    title: 'Emotional support & friendship',
    desc: 'Far from home and among strangers, they find in our team a listening ear and a caring presence, a reminder that they are not alone.',
  },
  {
    icon: Wind,
    title: 'Breathing & energisation techniques',
    desc: 'Simple practices that ease anxiety and bring peace in overwhelming moments.',
  },
];

const FIELD_VOICES = [
  {
    author: 'Rajkumar Sharma',
    quote:
      "She had sold two gold bangles to bring her son for treatment. She told me, 'Everyone else just hands out food and leaves. When you all talk to us, our minds feel light.'",
  },
  {
    author: 'Radha Chauhan',
    quote:
      "Along with the food, we did healing prayers for the patients. Many people gathered and asked us to pray, saying their patients' names. Where medicine does not work, prayer works.",
  },
  {
    author: 'Shyam Chauhan',
    quote:
      'Many people used to walk 2 km to get food. Now they wait for us, smile when they see us, and ask every day what time we will come tomorrow.',
  },
  {
    author: 'Gyanu Sharma',
    quote:
      "They had come from Bihar, Assam and Kolkata. They told us, 'It feels so good to talk to you. Half our stress is gone.'",
  },
  {
    author: 'Rama Sharma',
    quote:
      'They need not only food but also confidence. They need love, and someone to listen to their pain.',
  },
  {
    author: 'Jai Sharma',
    quote:
      'For those who could not come to get food, we made parcels. On seeing us, a smile would come to their faces.',
  },
];

const FAQS = [
  {
    q: 'Why was Meal Heals launched at AIIMS, New Delhi?',
    a: 'Every day, hundreds of patients travel to AIIMS from remote villages for treatment of life-threatening illness, and they and their caregivers often struggle to find food while they wait.',
  },
  {
    q: 'What makes Meal Heals more than just a food distribution programme?',
    a: "Every meal comes with Paramhansa Yogananda's healing prayers, friendship and a listening ear, and simple breathing techniques that ease anxiety.",
  },
  {
    q: 'Are donations to Meal Heals eligible for 80G tax exemption?',
    a: 'Yes, under Section 80G of the Income Tax Act.',
  },
];

export const MealHealsPage: React.FC<MealHealsPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [isStoriesPaused, setIsStoriesPaused] = useState(false);
  const [isDraggingStories, setIsDraggingStories] = useState(false);
  const storiesTrackRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const navigate = useNavigate();

  const scrollToStory = (idx: number) => {
    const track = storiesTrackRef.current;
    if (!track) return;
    const clamped = ((idx % FIELD_VOICES.length) + FIELD_VOICES.length) % FIELD_VOICES.length;
    setStoryIndex(clamped);
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 414;
    track.scrollTo({ left: clamped * step, behavior: 'smooth' });
  };

  useEffect(() => {
    if (isStoriesPaused || isDraggingStories) return;
    const timer = window.setInterval(() => {
      setStoryIndex((prev) => {
        const next = (prev + 1) % FIELD_VOICES.length;
        const track = storiesTrackRef.current;
        if (track) {
          const firstCard = track.firstElementChild as HTMLElement | null;
          const step = firstCard ? firstCard.offsetWidth + 24 : 414;
          track.scrollTo({ left: next * step, behavior: 'smooth' });
        }
        return next;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isStoriesPaused, isDraggingStories]);

  const handleStoriesScroll = () => {
    const track = storiesTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 414;
    if (step > 0) {
      const idx = Math.round(track.scrollLeft / step);
      setStoryIndex(Math.min(FIELD_VOICES.length - 1, Math.max(0, idx)));
    }
  };

  const handleStoriesMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!storiesTrackRef.current) return;
    setIsDraggingStories(true);
    dragStartX.current = e.pageX;
    dragScrollLeft.current = storiesTrackRef.current.scrollLeft;
  };

  const handleStoriesMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingStories || !storiesTrackRef.current) return;
    e.preventDefault();
    const walk = (e.pageX - dragStartX.current) * 1.15;
    storiesTrackRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const stopStoriesDrag = () => {
    setIsDraggingStories(false);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Theme Golden Yellow Banner with High-Res Facebook Meal Serving Photo */}
      <section className="relative w-full bg-[#facc15] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/fb-meal-heals-van-serving.jpg"
            alt="Yogananda Trust serving hot meals with warmth and love outside AIIMS, New Delhi"
            className="w-full h-full object-cover object-[center_32%] pl-20 xl:pl-24"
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
                  One meal, infinite healing
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-[16px] sm:text-[17px] leading-relaxed font-sans m-0">
                  Serving 650+ patients and caregivers
                  <br className="hidden sm:block" /> every day outside AIIMS, New Delhi.
                </p>

                <div className="wonder-load-3 pt-4 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Meal Heals')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate to Meal Heals (80G)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/heart-of-seva/in-person-seva')}
                    className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm sm:text-base font-semibold bg-[#003896] hover:bg-[#002878] text-white border border-[#003896] transition-all shadow-md hover:scale-105 cursor-pointer font-sans"
                  >
                    Volunteer Now
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#eab308]">
                <img
                  src="/images/fb-meal-heals-van-serving.jpg"
                  alt="Yogananda Trust serving hot meals with warmth and love outside AIIMS, New Delhi"
                  className="w-full h-full object-cover object-[center_32%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real Photo Slider from AIIMS, New Delhi (Full-View Split Showcase) */}
      <section className="py-10 sm:py-12 px-4 bg-[#F4F6FA] border-b border-slate-200/70">
        <div className="site-container">
          <SevaPhotoShowcase slides={PHOTO_SLIDES} label="AIIMS photo" />
        </div>
      </section>

      {/* 3. Why Meal Heals? + Inauguration + ONGC CSR Partner Recognition */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Why Meal Heals?
                <span className="block text-[#64748b] font-light">
                  nourishment, dignity &amp; hope on every plate
                </span>
              </h2>
              <p className="text-[16px] text-[#334155] leading-relaxed font-sans m-0">
                Meal Heals is a heartfelt initiative of the Yogananda Trust, launched on 30 April 2025 in front of AIIMS, New Delhi. It rests on one belief: nourishment is more than food. It is love, dignity and hope, served on every plate.
              </p>
              <p className="text-[16px] text-[#334155] leading-relaxed font-sans m-0">
                Every day, hundreds of people travel to AIIMS from remote villages for treatment of life-threatening illness. Many face another battle while they wait: hunger. Meal Heals gives free, nutritious meals to these patients and the families caring for them, easing at least one burden at a hard time.
              </p>
              <p className="text-[16px] text-[#334155] leading-relaxed font-sans m-0">
                Meal Heals was inaugurated with grace and gratitude on Akshay Tritiya, 30 April 2025, in the presence of Dr. D.R. Kaarthikeyan (Chief Guest); Ms. Pia Singh, Founding Trustee and Chairperson, DLF Foundation; Mr. Debasish Mukherjee, Executive Director CSR, ONGC; Alekhya &amp; Amulya, Founders, PMC Channel; and Mr. Venu Nair, CEO, KP Singh Foundation.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-slate-200">
                <img
                  src="/images/meal-heals-real-launch.png"
                  alt="Inauguration of Meal Heals outside AIIMS New Delhi on 30 April 2025"
                  className="w-full h-[380px] sm:h-[420px] object-cover object-[center_8%]"
                />
              </div>
            </div>
          </div>

          {/* ONGC CSR Support Strip */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-6">
            <img
              src="/images/ongc-logo.jpg"
              alt="ONGC Logo"
              className="h-16 sm:h-20 w-auto object-contain shrink-0"
            />
            <p className="text-[16px] sm:text-[17px] text-[#0f172a] leading-relaxed font-sans m-0 text-center sm:text-left">
              Meal Heals is made possible by the unwavering support of ONGC, whose CSR work reflects true community leadership.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Food for the Body, Healing for the Soul (Theme Navy, Box-Free 3-Col Band) */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-7 border-b border-white/20">
            <div className="lg:col-span-5">
              <h2
                style={{ color: '#ffffff' }}
                className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.2] m-0"
              >
                Food for the body, healing for the soul
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-blue-100/90 text-[16px] leading-relaxed m-0 font-sans">
                Every meal is served with a dose of healing.
                <br className="hidden sm:block" /> Along with freshly prepared food, everyone receives:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {HEALING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="py-6 md:pt-4 md:pb-2 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3.5"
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

          <p className="pt-6 border-t border-white/20 text-[16px] sm:text-[17px] text-blue-50 font-sans leading-relaxed m-0">
            For anyone facing illness, stress or money worries, Meal Heals offers more than food: it offers care and connection.
          </p>
        </div>
      </section>

      {/* 5. Stories from the Field: Auto-Scrolling, Scrollable & Draggable Card Carousel */}
      <section
        className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-t border-slate-200/70"
        onMouseEnter={() => setIsStoriesPaused(true)}
        onMouseLeave={() => setIsStoriesPaused(false)}
      >
        <div className="site-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              Stories from the field: compassion shared every day
            </h2>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToStory(storyIndex - 1)}
                aria-label="Previous field story"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#003896] text-slate-700 hover:text-[#003896] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToStory(storyIndex + 1)}
                aria-label="Next field story"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#003896] text-slate-700 hover:text-[#003896] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={storiesTrackRef}
            onScroll={handleStoriesScroll}
            onMouseDown={handleStoriesMouseDown}
            onMouseMove={handleStoriesMouseMove}
            onMouseUp={stopStoriesDrag}
            onMouseLeave={stopStoriesDrag}
            onTouchStart={() => setIsStoriesPaused(true)}
            onTouchEnd={() => setIsStoriesPaused(false)}
            className={`flex gap-6 overflow-x-auto pb-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDraggingStories ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory'
            }`}
          >
            {FIELD_VOICES.map((voice) => (
              <div
                key={voice.author}
                className="w-[85vw] sm:w-[370px] lg:w-[390px] shrink-0 snap-start bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4 flex flex-col justify-between"
              >
                <blockquote
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  className="text-[16px] text-[#0f172a] italic leading-relaxed m-0"
                >
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-sm font-bold text-[#003896] font-heading">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{voice.author}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Page Dots Below Track */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {FIELD_VOICES.map((voice, idx) => (
              <button
                key={voice.author}
                type="button"
                onClick={() => scrollToStory(idx)}
                aria-label={`View story by ${voice.author}`}
                className={`h-2 rounded-full transition-all duration-300 border-0 p-0 cursor-pointer ${
                  idx === storyIndex
                    ? 'w-7 bg-[#003896]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sponsor Meal Heals: Share Warm Prasad Today (Yellow Theme CTA Band) */}
      <section className="py-12 sm:py-16 px-4 bg-[#FACC15] text-[#18181b]">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sponsor Meal Heals: share warm prasad today
              </h2>
              <p className="text-[#0f172a] text-[16px] font-semibold m-0 font-sans">
                Donate any amount (80G).
              </p>
              <p className="text-[#0f172a]/85 text-[16px] leading-relaxed m-0 font-sans">
                Bring hope, bring healing, bring your heart. Whether you&rsquo;re serving food or simply being a friend, your presence makes a difference. Experience the joy of seva by joining the Meal Heals family.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDonate('indian', 'Meal Heals')}
                className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
              >
                <span>Donate to Meal Heals (80G)</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/heart-of-seva/in-person-seva')}
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm sm:text-base font-semibold bg-[#003896] hover:bg-[#002878] text-white border border-[#003896] transition-all shadow-md hover:scale-105 cursor-pointer font-sans"
              >
                Volunteer Now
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
                  src="/images/meal-heals-real-care.png"
                  alt="Meal Heals volunteers interacting with families outside AIIMS"
                  className="w-full h-full object-cover object-[center_20%]"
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
