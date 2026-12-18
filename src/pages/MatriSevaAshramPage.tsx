import React, { useState } from 'react';
import { SevaPhotoShowcase } from '../components/SevaPhotoShowcase';
import {
  Heart,
  Stethoscope,
  Utensils,
  BookOpen,
  Users,
  Music,
  Calendar,
  Flame,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Ambulance,
  Activity,
  HandHeart,
  Brain,
  Home,
  SmilePlus,
  RotateCw,
  Sunrise,
  Coffee,
  Sun,
  UtensilsCrossed,
  Bed,
  Sunset,
  Smile,
  Moon,
  Pill,
  ClipboardCheck,
} from 'lucide-react';

interface MatriSevaAshramPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const ASHRAM_STATS = [
  {
    number: '78',
    label: 'mothers and sadhus in 4 ashrams',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
  },
  {
    number: '21',
    label: 'full-time trained staff',
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
  },
  {
    number: '250+',
    label: 'mothers supported since 2015',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    number: '100%',
    label: 'free care',
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
  },
];

const PHOTO_SLIDES = [
  {
    image: '/images/fb-ashram-smiling.jpg',
    caption: 'A warm, peaceful home and round-the-clock care in our 4 Vrindavan ashrams',
  },
  {
    image: '/images/heart-of-seva-fb-source.jpg',
    caption: 'Personal care and loving fellowship like one family every day',
  },
  {
    image: '/images/fb-bhajan-hall.jpg',
    caption: 'Evening kirtan, mantra chanting and joyful sisterhood',
  },
  {
    image: '/images/inperson-2-clean-care.jpg',
    caption: 'Dedicated seva workers and bedside assistance round the clock',
  },
  {
    image: '/images/about-hero-fb.jpg',
    caption: 'Mothers living with dignity, peace and companionship',
  },
  {
    image: '/images/fb-prasad-thali-ladle.jpg',
    caption: 'Wholesome nutritious meals and daily healing prayers',
  },
  {
    image: '/images/fb-holi-mothers.jpg',
    caption: 'Active ageing, celebrations and shared joy in Vrindavan',
  },
];

const FLIP_CARE_PILLARS = [
  {
    icon: Utensils,
    title: 'Food, Bedding and Clothing',
    backText: 'Nutritious meals, clean bedding and the right clothes for every season.',
    image: '/images/fb-prasad-thali-sevak.jpg',
  },
  {
    icon: Stethoscope,
    title: 'Complete Free Medical Care',
    backText: 'OPD, hospital stays, surgeries, eye care, physiotherapy and treatment for serious illness.',
    image: '/images/fb-eye-surgery-care.jpg',
  },
  {
    icon: Users,
    title: 'Bedside Care and 24/7 Assistance',
    backText: 'Help with eating, dressing, bathing, walking and medicines, round the clock.',
    image: '/images/inperson-2-clean-care.jpg',
  },
  {
    icon: Activity,
    title: 'Physical Activities and Games',
    backText: 'A 15-minute massage every day, energisation exercises, painting and games that keep body and mind active.',
    image: '/images/fb-ashram-carrom.jpg',
  },
  {
    icon: Music,
    title: 'Kirtan, Meditation and Scripture Studies',
    backText: 'Regular kirtan, meditation, yoga and study of the Bhagavad Gita and Bhagavatam.',
    image: '/images/fb-kirtan-harmonium.jpg',
  },
  {
    icon: Flame,
    title: 'Sacred Vedic Funeral Rites',
    backText: 'When a mother passes away, her last rites are performed with reverence, according to Vedic rituals.',
    image: '/images/fb-antim-sanskar-rites.jpg',
  },
];

const DAILY_SCHEDULE = [
  { time: '3:30–4:00 am', title: 'Waking up and personal spiritual practice', icon: Sunrise },
  { time: '6:30–7:00 am', title: 'Morning tea and getting ready', icon: Coffee },
  { time: '8:30 am', title: 'Breakfast', icon: Utensils },
  { time: '10:00 am', title: 'Energisation exercises, Gayatri mantra and a short meditation, then an hour of active ageing activities', icon: Sun },
  { time: '12:30 pm', title: 'Lunch', icon: UtensilsCrossed },
  { time: '1:00 pm', title: 'Rest', icon: Bed },
  { time: '4:00–4:30 pm', title: 'Evening tea with a light snack', icon: Sunset },
  { time: '5:00 pm', title: 'Kirtan, mantra chanting and a short meditation', icon: Music },
  { time: '6:30 pm', title: 'Free time', icon: Smile },
  { time: '8:30 pm', title: 'Dinner, then rest', icon: Moon },
];

const WEEKLY_ACTIVITIES = [
  { day: 'Monday', activity: 'Antakshari', photo: '/images/fb-bhajan-hall.jpg' },
  { day: 'Tuesday', activity: 'Energisation, meditation and board games', photo: '/images/fb-mother-yoga.jpg' },
  { day: 'Wednesday', activity: 'Drama', photo: '/images/fb-ashram-holi-thali.jpg' },
  { day: 'Thursday', activity: 'Pass the parcel', photo: '/images/fb-ashram-pass-ball.jpg' },
  { day: 'Friday', activity: 'Painting and rangoli', photo: '/images/fb-ashram-painting.jpg' },
  { day: 'Saturday', activity: 'Book reading', photo: '/images/fb-kirtan-harmonium.jpg' },
];

const HOSPITAL_STEPS = [
  {
    icon: Ambulance,
    text: "Our hospital assistants bring mothers who need a doctor from our ashrams in Vrindavan and Radhakund, in the Trust's own ambulance or e-rickshaw.",
  },
  {
    icon: ClipboardCheck,
    text: 'At the OPD, our hospital coordinator has the appointments ready. The assistants register each mother and take her to the doctor.',
  },
  {
    icon: Pill,
    text: 'Tests are done and medicines collected, and the assistants explain each dose to the mother.',
  },
  {
    icon: HandHeart,
    text: 'If a mother is admitted, a Trust bedside attendant stays with her 24 hours a day for her whole stay. Without a bedside attendant, the hospital will not admit a patient.',
  },
];

const KEY_INITIATIVES = [
  {
    title: 'Care homes for the infirm',
    accentColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
    points: [
      'Intensive, personal care for 78 mothers who need help round the clock; 250+ mothers supported since 2015.',
      'Help with personal care such as diaper changing, eating, bathing, moving and medicines.',
      'Free food, shelter, clothing and medical care, plus activities for spiritual, mental and emotional well-being.',
    ],
  },
  {
    title: 'Free medical care',
    accentColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
    points: [
      'OPD, hospital stays, surgeries, transplants, eye care, physiotherapy, and treatment for cancer, heart conditions and organ failure.',
      'Trained bedside attendants for hospitalised mothers. Weekly health surveys in the community.',
      '2 ambulances on 24x7 duty. Full help at the hospital, from registration to discharge.',
    ],
  },
  {
    title: 'Active ageing',
    accentColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
    points: [
      'Yoga and energisation exercises, brain games, daily prayers and satsangs, breathing exercises, scripture reading, chanting and meditation, painting, antakshari, and group tea.',
    ],
  },
];

const IMPACT_POINTS = [
  {
    icon: HandHeart,
    text: 'Begging substantially reduced in the areas we serve.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
  {
    icon: Brain,
    text: "Holistic health improvement: a clear improvement in the mothers' physical, mental and emotional health through active ageing.",
    color: 'text-[#e65100]',
    bar: 'from-[#e65100] to-[#facc15]',
  },
  {
    icon: Home,
    text: 'Hundreds rescued off the streets and given a home, medical care, love and care.',
    color: 'text-[#002878]',
    bar: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    icon: SmilePlus,
    text: 'Rise in happiness: widows and abandoned women have found love and care like family. Many now serve others too. They offer healing prayers daily for people around the world, and at Diwali they paint diyas and gift them to thousands in the community.',
    color: 'text-[#c89317]',
    bar: 'from-[#c89317] to-[#facc15]',
  },
  {
    icon: Users,
    text: 'Happily reunited with families: some mothers have returned to their families.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
  {
    icon: Flame,
    text: 'Sacred Vedic funeral rites: last rites performed with respect, according to Vedic rituals.',
    color: 'text-[#e65100]',
    bar: 'from-[#e65100] to-[#facc15]',
  },
];

const FAQS = [
  {
    q: 'Who does this program serve?',
    a: 'Infirm, elderly widow mothers above 60 who have been abandoned and are living in very poor conditions.',
  },
  {
    q: 'How do widow mothers enrol?',
    a: 'Our field sevaks visit widow mothers in and around Vrindavan and Radhakund every day. Ashram care is offered to mothers with special needs or who meet our eligibility criteria.',
  },
  {
    q: 'What specialised medical care is provided?',
    a: 'OPD, hospital stays, surgeries, transplants, eye care, physiotherapy and treatment for cancer, heart conditions and organ failure, with a bedside attendant for every admitted mother.',
  },
  {
    q: 'Are donations for Matri Seva Ashrams tax-exempt?',
    a: 'Yes, under Section 80G of the Income Tax Act.',
  },
];

export const MatriSevaAshramPage: React.FC<MatriSevaAshramPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const toggleFlip = (title: string) => {
    setFlippedCards((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Golden Yellow Banner */}
      <section className="relative w-full bg-[#facc15] text-[#18181b] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/matriseva-ashram-hero-new.jpg?v=2"
            alt="Joyful elderly Mother at Yogananda Trust Matri Seva Ashram"
            className="w-full h-full object-cover object-[center_18%] pl-20 xl:pl-24"
          />
          <svg
            viewBox="0 0 320 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 left-0 h-full w-[220px] xl:w-[270px] block"
          >
            <path d="M 0,0 L 175,0 C 235,95 95,180 120,285 C 145,390 215,495 145,600 L 0,600 Z" fill="#eab308" />
            <path d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z" fill="#facc15" />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  A family away from home
                </h1>

                <p className="wonder-load-2 text-[#18181b]/90 text-[16px] sm:text-[17px] leading-relaxed font-sans m-0">
                  An intensive care model unique in the country: 78 infirm mothers and sadhus live in our 4 ashrams, cared for like family, day and night.
                </p>

                <div className="wonder-load-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Matri Seva Ashram')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#18181b] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate for Ashram Mothers (80G)</span>
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#eab308]">
                <img
                  src="/images/matriseva-ashram-hero-new.jpg?v=2"
                  alt="Joyful elderly Mother at Yogananda Trust Matri Seva Ashram"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Merged Stats + Minimalist Photo Slider Section (Single Viewport Showcase) */}
      <section className="py-8 sm:py-10 lg:min-h-[calc(100dvh-76px)] lg:flex lg:items-center px-4 bg-[#F4F6FA] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto w-full space-y-7">
          {/* Center-Aligned 4 Key Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 text-center pb-6 border-b border-slate-200/80">
            {ASHRAM_STATS.map((stat) => (
              <div key={stat.label} className="group flex flex-col items-center space-y-2 pt-1">
                <div className={`h-[2px] w-14 rounded-full bg-gradient-to-r ${stat.barGradient} transition-all duration-300 group-hover:w-20`} />
                <div className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}>
                  {stat.number}
                </div>
                <p className="text-[14px] sm:text-[15px] font-medium text-[#0f172a] leading-snug font-sans m-0 max-w-[190px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Gallery Photo Frame */}
          <SevaPhotoShowcase slides={PHOTO_SLIDES} label="ashram photo" />
        </div>
      </section>

      {/* 4. 6 Flip Cards — A little care goes a long way, empowering widow mothers */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2
              style={{ fontSize: '24px', color: '#18181b' }}
              className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] font-heading leading-snug m-0"
            >
              A little care goes a long way, empowering widow mothers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            {FLIP_CARE_PILLARS.map((card) => {
              const Icon = card.icon;
              const isFlipped = Boolean(flippedCards[card.title]);
              return (
                <div
                  key={card.title}
                  onClick={() => toggleFlip(card.title)}
                  onMouseEnter={() => setFlippedCards((prev) => ({ ...prev, [card.title]: true }))}
                  onMouseLeave={() => setFlippedCards((prev) => ({ ...prev, [card.title]: false }))}
                  className="group h-[380px] sm:h-[420px] cursor-pointer select-none border-r border-b border-slate-200/80 bg-[#F4F6FA]"
                  style={{ perspective: '1400px' }}
                >
                  <div
                    className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* FRONT: Full-View Photo + Minimal Title Footer */}
                    <div
                      className="absolute inset-0 bg-[#F4F6FA] flex flex-col justify-between"
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    >
                      <div className="relative flex-1 w-full overflow-hidden bg-slate-900/5">
                        <img
                          src={card.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 pointer-events-none"
                        />
                        <img
                          src={card.image}
                          alt={card.title}
                          className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03] brightness-[1.03] contrast-[1.04] saturate-[1.08]"
                        />
                      </div>

                      <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-[#F4F6FA]">
                        <h3
                          style={{ fontWeight: 400 }}
                          className="text-[16px] sm:text-[17px] font-normal text-[#18181b] font-heading m-0 leading-snug"
                        >
                          {card.title}
                        </h3>
                        <span className="w-8 h-8 rounded-full bg-white border border-slate-200 text-[#003896] flex items-center justify-center shrink-0 shadow-2xs transition-colors group-hover:bg-[#FACC15] group-hover:border-[#FACC15] group-hover:text-[#18181b]">
                          <RotateCw className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* BACK: Refined Centered Editorial Description */}
                    <div
                      className="absolute inset-0 bg-[#F4F6FA] p-6 sm:p-7 flex flex-col justify-between"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-8 h-1 rounded-full bg-[#FACC15]" />
                        <RotateCw className="w-4 h-4 text-[#003896]/70" />
                      </div>

                      <div className="flex flex-col items-center text-center space-y-3 my-auto py-2">
                        <Icon className="w-9 h-9 text-[#003896]" strokeWidth={1.5} />
                        <h3
                          style={{ fontWeight: 400 }}
                          className="text-[18px] sm:text-[19px] font-normal text-[#003896] font-heading m-0 leading-snug"
                        >
                          {card.title}
                        </h3>
                        <p className="text-[16px] text-slate-600 font-sans leading-relaxed m-0">
                          {card.backText}
                        </p>
                      </div>

                      <div className="h-2" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Nurturing body, mind and soul (Box-Free, 1px Border Divisions, Theme Blue Background) */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-white/20">
            <div className="lg:col-span-5">
              <h2
                style={{ color: '#ffffff' }}
                className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.2] m-0"
              >
                Nurturing body, mind and soul
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-blue-100/90 text-[16px] leading-relaxed m-0 font-sans">
                Our ashrams are home to infirm, abandoned widow mothers above 60, many living with dementia, arthritis, Parkinson&rsquo;s, blindness, paralysis, cancer or organ failure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="py-7 md:pt-9 md:pb-2 md:pr-8 space-y-3.5">
              <Heart className="w-8 h-8 text-[#FACC15]" strokeWidth={1.6} />
              <h3
                style={{ color: '#ffffff', fontWeight: 400 }}
                className="text-[19px] font-normal !text-white font-heading m-0"
              >
                Physical well-being &amp; daily massages
              </h3>
              <p className="text-[16px] text-blue-100/85 leading-relaxed m-0 font-sans">
                21 full-time trained staff help with every daily need, from eating and dressing to bathing, walking and medicines. A daily massage eases pain, helps circulation and relaxes the body.
              </p>
            </div>

            <div className="py-7 md:pt-9 md:pb-2 md:px-8 space-y-3.5">
              <Users className="w-8 h-8 text-[#FACC15]" strokeWidth={1.6} />
              <h3
                style={{ color: '#ffffff', fontWeight: 400 }}
                className="text-[19px] font-normal !text-white font-heading m-0"
              >
                Rekindling family ties &amp; emotional joy
              </h3>
              <p className="text-[16px] text-blue-100/85 leading-relaxed m-0 font-sans">
                Games, painting, kirtan and an active ageing programme bring the mothers joy, friendship and purpose. Where we can, we reconnect mothers with their families, so they know their children still care.
              </p>
            </div>

            <div className="py-7 md:pt-9 md:pb-2 md:pl-8 space-y-3.5">
              <BookOpen className="w-8 h-8 text-[#FACC15]" strokeWidth={1.6} />
              <h3
                style={{ color: '#ffffff', fontWeight: 400 }}
                className="text-[19px] font-normal !text-white font-heading m-0"
              >
                Spiritual essence &amp; Vedic last rites
              </h3>
              <p className="text-[16px] text-blue-100/85 leading-relaxed m-0 font-sans">
                Meditation, yoga and scripture study, inspired by the teachings of Paramhansa Yogananda, bring peace and meaning. When a mother passes, her last rites are performed with full Vedic rituals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Unified Ashram Rhythm: Daily Schedule (5x2) + Weekly Activity Rotation on Theme Light Grey */}
      <section className="py-12 sm:py-16 px-4 bg-[#F4F6FA] text-[#18181b]">
        <div className="site-container space-y-12">
          {/* Part 1: Ashram Daily Schedule (5x2 Partitioned Grid, Time Left-Aligned Beside Sleek Icons) */}
          <div className="space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                A daily rhythm filled with purpose, devotion &amp; community
              </h2>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#003896] font-sans shrink-0">
                <Calendar className="w-4 h-4" />
                <span>Ashram Daily Schedule</span>
              </span>
            </div>

            <div className="divide-y divide-slate-200">
              {[DAILY_SCHEDULE.slice(0, 5), DAILY_SCHEDULE.slice(5)].map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
                >
                  {row.map((item) => {
                    const StepIcon = item.icon;
                    return (
                      <div
                        key={item.time}
                        className="group flex flex-col items-start space-y-3 py-6 sm:px-5 lg:px-5 first:lg:pl-0 last:lg:pr-0"
                      >
                        <div className="flex items-center justify-start gap-3">
                          <div className="text-[#003896] shrink-0 transition-transform duration-300 group-hover:scale-110">
                            <StepIcon className="w-8 h-8" strokeWidth={1.45} />
                          </div>
                          <span className="inline-block text-[11px] font-bold text-[#003896] bg-[#FACC15]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-sans shrink-0">
                            {item.time}
                          </span>
                        </div>
                        <p className="text-[15px] sm:text-[16px] text-[#334155] font-sans leading-snug m-0">
                          {item.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Part 2: Weekly Activity Rotation (Sleek Interactive Horizontal Panorama Strip) */}
          <div className="pt-10 border-t border-slate-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#003896] font-sans block">
                  Monday to Saturday
                </span>
                <h3 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.15] m-0">
                  Weekly activity rotation
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold tracking-[0.2em] text-[#003896] font-sans">
                  {String(activeDayIndex + 1).padStart(2, '0')} / {String(WEEKLY_ACTIVITIES.length).padStart(2, '0')}
                </span>
                <div className="hidden lg:flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDayIndex((prev) => (prev === 0 ? WEEKLY_ACTIVITIES.length - 1 : prev - 1))
                    }
                    aria-label="Previous day activity"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#003896] text-[#0f172a] hover:text-[#003896] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDayIndex((prev) => (prev + 1) % WEEKLY_ACTIVITIES.length)}
                    aria-label="Next day activity"
                    className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#003896] text-[#0f172a] hover:text-[#003896] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop: Sleek Expanding Horizontal Panorama Strip */}
            <div className="hidden lg:flex h-[360px] rounded-3xl overflow-hidden shadow-lg bg-slate-900 divide-x divide-white/25">
              {WEEKLY_ACTIVITIES.map((act, idx) => {
                const isActive = idx === activeDayIndex;
                return (
                  <button
                    key={act.day}
                    type="button"
                    onClick={() => setActiveDayIndex(idx)}
                    onMouseEnter={() => setActiveDayIndex(idx)}
                    className={`relative h-full overflow-hidden text-left border-0 p-0 cursor-pointer transition-[flex] duration-700 ease-out focus:outline-none ${
                      isActive ? 'flex-[3.4]' : 'flex-1'
                    }`}
                  >
                    <img
                      src={act.photo}
                      alt={act.activity}
                      className={`w-full h-full object-cover object-[center_8%] transition-transform duration-700 brightness-[1.03] contrast-[1.04] saturate-[1.08] ${
                        isActive ? 'scale-100' : 'scale-105 brightness-75 hover:brightness-90'
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                        isActive
                          ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent'
                          : 'bg-gradient-to-t from-black/75 via-black/30 to-black/10'
                      }`}
                    />

                    <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FACC15] font-sans block mb-1">
                        {act.day}
                      </span>
                      <p
                        className={`text-white font-heading leading-snug m-0 transition-all duration-500 ${
                          isActive
                            ? 'text-[20px] opacity-100 translate-y-0'
                            : 'text-[13px] opacity-0 translate-y-2 h-0 overflow-hidden'
                        }`}
                      >
                        {act.activity}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile & Tablet: Clean Portrait Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-3">
              {WEEKLY_ACTIVITIES.map((act) => (
                <div key={act.day} className="relative h-48 rounded-2xl overflow-hidden bg-slate-900 shadow-sm">
                  <img
                    src={act.photo}
                    alt={act.activity}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FACC15] font-sans block">
                      {act.day}
                    </span>
                    <p className="text-[14px] font-normal text-white font-heading leading-snug m-0">
                      {act.activity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6C. Hospital Schedule & Key Initiatives */}
      <section className="py-12 sm:py-14 px-4 bg-white">
        <div className="site-container space-y-12">
          {/* Daily Hospital Schedule for the Mothers (Sleek Icons Header, No Horizontal Rules) */}
          <div className="space-y-7 pt-2">
            <div className="flex items-center gap-2.5">
              <Stethoscope className="w-6 h-6 text-[#003896]" strokeWidth={1.75} />
              <h3 className="text-[24px] font-normal text-[#0f172a] font-heading m-0">
                Daily hospital schedule for the mothers
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {HOSPITAL_STEPS.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div key={idx} className="space-y-3.5 group">
                    <div className="w-12 h-12 flex items-center justify-start text-[#003896] transition-transform duration-300 group-hover:scale-110">
                      <StepIcon className="w-9 h-9" strokeWidth={1.45} />
                    </div>
                    <p className="text-[16px] text-[#334155] leading-relaxed font-sans m-0">
                      {step.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6D. Key Initiatives Under the Ashram Program — Dedicated Theme Navy Asymmetric Editorial Section */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Anchor Heading */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <h2
                style={{ color: '#ffffff' }}
                className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.18] m-0"
              >
                Key initiatives under the Ashram program
              </h2>
              <div className="w-14 h-0.5 bg-[#FACC15] rounded-full" />
            </div>

            {/* Right Asymmetric Hairline-Divided Initiative Rows (Inner Dividers Only) */}
            <div className="lg:col-span-8 divide-y divide-white/20">
              {KEY_INITIATIVES.map((init) => (
                <div
                  key={init.title}
                  className="py-7 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8"
                >
                  <div className="sm:w-52 shrink-0">
                    <h4
                      style={{ fontWeight: 400, color: '#ffffff' }}
                      className="text-[20px] font-normal !text-white font-heading m-0 leading-snug"
                    >
                      {init.title}
                    </h4>
                  </div>

                  <ul className="flex-1 space-y-3 m-0 p-0 list-none text-[16px] text-blue-50/90 leading-relaxed font-sans">
                    {init.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] mt-2.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Impact of Matri Seva Ashrams */}
      <section className="bg-[#f4f8fe] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-0 overflow-hidden">
            <img
              src="/images/fb-ashram-smiling.jpg"
              alt="Smiling elderly mothers at Paramhansa Yogananda Matri Seva Ashram"
              className="lg:absolute lg:inset-0 w-full h-full object-cover object-[center_8%]"
            />
          </div>

          <div className="lg:col-span-7 py-10 sm:py-12 px-4 sm:px-8 lg:px-12 flex flex-col justify-center space-y-6">
            <div className="pb-4 border-b border-slate-200/80">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Impact of Matri Seva Ashrams
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {IMPACT_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="group space-y-2 pt-1">
                    <div className={`h-[1.5px] w-14 rounded-full bg-gradient-to-r ${item.bar} transition-all duration-300 group-hover:w-full`} />
                    <div className="flex items-start gap-2.5">
                      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${item.color}`} />
                      <p className="text-[15px] sm:text-[16px] text-[#334155] leading-relaxed m-0 font-sans">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="pb-5 mb-8 border-b border-slate-200/80">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 bg-[#e65100] border border-[#cf4500]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[300px] sm:min-h-[360px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/fb-mother-blessing.jpg"
                  alt="Elderly mother in Vrindavan supported by Paramhansa Yogananda Matri Seva Ashram"
                  className="w-full h-full object-cover object-[center_18%]"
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
                      <span className="text-[17px] sm:text-lg font-semibold text-[#0f172a] font-heading">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-[15px] sm:text-[16px] text-[#334155] leading-relaxed font-sans">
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
