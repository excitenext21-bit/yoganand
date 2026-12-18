import React, { useState } from 'react';
import { SevaPhotoShowcase } from '../components/SevaPhotoShowcase';
import {
  Utensils,
  Stethoscope,
  Users,
  Home,
  Heart,
  Flame,
  Ambulance,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  RotateCw,
  Sun,
  HandHeart,
  Brain,
  ShieldCheck,
  SmilePlus,
} from 'lucide-react';

interface MatriSevaCommunityPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const COMMUNITY_STATS = [
  {
    number: '3,100+',
    label: 'aged widows served',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
  },
  {
    number: '38.15L+',
    label: 'Nitya Aahar daily units',
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
  },
  {
    number: '3.49L+',
    label: 'Anna Seva ration kits',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    number: '2x Weekly',
    label: 'personal home visits',
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
  },
];

const PHOTO_SLIDES = [
  {
    image: '/images/fb-nitya-okra-milk.jpg',
    caption: 'Daily milk, fresh vegetables and monthly rations for over 3,100 elderly mothers',
    pos: 'object-[center_8%]',
  },
  {
    image: '/images/fb-bedside-care.jpg',
    caption: 'Twice-weekly home visits bringing warmth, chores help and companionship',
  },
  {
    image: '/images/fb-mother-yoga.jpg',
    caption: 'Morning yoga, energisation exercises and joyful community gatherings',
  },
  {
    image: '/images/fb-hospital-ward-care.jpg',
    caption: 'Complete free medical, surgical and hospital bedside care whenever needed',
    pos: 'object-[center_8%]',
  },
  {
    image: '/images/heart-of-seva-fb-source.jpg',
    caption: 'An ashram without walls where every mother belongs to one loving family',
    pos: 'object-[center_8%]',
  },
  {
    image: '/images/fb-shelter-steps.jpg',
    caption: 'Independent living in rented rooms supported directly by the Trust',
  },
];

const FLIP_COMMUNITY_SERVICES = [
  {
    icon: Utensils,
    title: 'Daily Distribution of Milk and Vegetables',
    backText: 'Given out every day at our 6 distribution centres across Vrindavan.',
    image: '/images/fb-milk-cauliflower.jpg',
  },
  {
    icon: Heart,
    title: 'Monthly Distribution of Ration',
    backText:
      'Atta, rice, pulses, sugar, mustard oil, tea, cumin, turmeric, salt, soybean bari, and washing soap and powder.',
    image: '/images/fb-ration-seva.jpg',
  },
  {
    icon: Users,
    title: 'Home Visits, Active Ageing & Need-Based Care',
    backText: 'A visit twice a week, active ageing and care for whatever each mother needs.',
    image: '/images/fb-shayan-blanket.jpg',
  },
  {
    icon: Home,
    title: 'Provision of Rent When Needed',
    backText: 'Help with rent when needed, so every mother has a safe place to live.',
    image: '/images/fb-shelter-steps.jpg',
  },
  {
    icon: Stethoscope,
    title: 'Free Medical Assistance',
    backText: 'OPD, medicines, surgeries and hospital care at no cost.',
    image: '/images/fb-eye-surgery-care.jpg',
    imagePos: 'object-[center_22%]',
  },
  {
    icon: Flame,
    title: 'Sacred Vedic Funeral Rites',
    backText: 'Prayers and Vedic rituals on the bank of the Yamuna.',
    image: '/images/fb-antim-sanskar-rites.jpg',
    imagePos: 'object-[center_72%]',
  },
];

const BOUNDARYLESS_PILLARS = [
  {
    icon: Utensils,
    title: 'Providing basic necessities',
    desc: 'Daily milk and vegetables, and a monthly ration, so every mother eats healthy, balanced meals.',
  },
  {
    icon: Stethoscope,
    title: 'Comprehensive medical support',
    desc: 'Free medical care, from taking mothers to hospital and helping with admission and consultations, to care before and after surgery.',
  },
  {
    icon: Heart,
    title: 'Companionship, yoga & housing support',
    desc: 'Our staff visit every mother twice a week and spend time with her like family, helping with cooking, cleaning and washing. Games and yoga bring joy and keep body and mind healthy, and we help with rent when a mother needs it.',
  },
];

const DAILY_SERVICE_FLOW = [
  {
    icon: Sun,
    title: 'Active ageing & milk distribution',
    desc: 'From 9 to 11 am, our care assistants lead the mothers in yoga, energisation, healing prayers and mantra chanting. Then they give out milk and vegetables, and the monthly ration, at our 6 distribution centres.',
  },
  {
    icon: Users,
    title: '20–25 personal home visits',
    desc: 'Each care assistant then visits 20–25 mothers at home every day. They check on each mother, help the infirm with chores, and sit and talk with them.',
  },
  {
    icon: Home,
    title: 'Rent & independent living',
    desc: 'Mothers live in their own rented rooms, and the Trust helps with rent where needed.',
  },
  {
    icon: Ambulance,
    title: 'Daily hospital schedule',
    desc: "Our hospital assistants bring mothers to the OPD in the Trust's ambulance or e-rickshaw, register them, take them to the doctor, arrange tests and medicines, and deliver medicines home if needed. A Trust bedside attendant stays 24 hours a day with any mother who is admitted.",
  },
];

const KEY_INITIATIVES = [
  {
    icon: Utensils,
    metric: '38,15,610+ Units',
    image: '/images/fb-lauki-milk.jpg',
    title: 'Nitya Aahar Seva (daily milk and vegetables)',
    points: [
      '38,15,610+ units given out to date (1 unit = 1–2 days of vegetables for one person).',
      '6 distribution centres across Vrindavan. Every handout is recorded on QR-code ID cards.',
    ],
  },
  {
    icon: Heart,
    metric: '3,49,525+ Units',
    image: '/images/fb-ration-oil-seva.jpg',
    title: 'Anna Seva (monthly ration)',
    points: [
      "3,49,525+ units given out to date (1 unit = 1 month's ration for one person).",
      'Recorded on QR-code ID cards.',
    ],
  },
  {
    icon: Stethoscope,
    metric: '24x7 Care & Ambulances',
    image: '/images/fb-opd-eye-exam.jpg',
    title: 'Free medical care',
    points: [
      'OPD, hospital stays, surgeries, transplants, eye care, physiotherapy, and treatment for cancer, heart conditions and organ failure.',
      'Trained bedside attendants, weekly health surveys, 2 ambulances on 24x7 duty, and full help from registration to discharge.',
    ],
  },
  {
    icon: Home,
    metric: 'Twice-Weekly Home Care',
    image: '/images/fb-bedside-care.jpg',
    title: 'Community home visits & need-based care',
    points: [
      'Every mother is visited twice a week. Sevaks help infirm mothers with cooking and cleaning, and share a family bond with each one.',
      'Home medical care, plus rent, clothing, footwear and water as needed. Milk, vegetables, rations and medicines are delivered home to infirm mothers.',
    ],
  },
  {
    icon: Sun,
    metric: 'Daily Active Ageing',
    image: '/images/fb-active-ageing-exercises.jpg',
    title: 'Active ageing initiative',
    points: [
      'Yoga and energisation, brain games, daily prayers and satsangs, breathing exercises, scripture reading, chanting, meditation, painting, antakshari and group tea.',
    ],
  },
  {
    icon: Flame,
    metric: 'Sacred Yamuna Rites',
    image: '/images/fb-yamuna-offerings.jpg',
    title: 'Conducting last rites & rituals',
    points: [
      'Family is contacted where possible. Prayers, Hari kirtan, Mahamantra jaap and Gita paath are offered, and a priest performs the Vedic rituals on the bank of the Yamuna.',
      'On the 13th day, food is offered to an elderly mother. A havan is held every six months, and a tarpan and shraadh ceremony every year at Mahalaya for all departed souls.',
    ],
  },
];

const IMPACT_POINTS = [
  {
    icon: HandHeart,
    text: 'Begging greatly reduced in the areas we serve.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
  {
    icon: Brain,
    text: "A clear improvement in the mothers' physical, mental and emotional health through active ageing.",
    color: 'text-[#e65100]',
    bar: 'from-[#e65100] to-[#facc15]',
  },
  {
    icon: Home,
    text: 'Thousands of elderly women live with dignity and independence, thanks to daily and monthly food and help with rent.',
    color: 'text-[#002878]',
    bar: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    icon: ShieldCheck,
    text: 'Women who once felt helpless now feel secure and empowered.',
    color: 'text-[#c89317]',
    bar: 'from-[#c89317] to-[#facc15]',
  },
  {
    icon: SmilePlus,
    text: 'A rise in happiness: widows and abandoned women have found love and care like family.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
  {
    icon: Stethoscope,
    text: 'Much better health, thanks to free medical care and medicines.',
    color: 'text-[#e65100]',
    bar: 'from-[#e65100] to-[#facc15]',
  },
  {
    icon: Heart,
    text: 'A greater sense of belonging, security, trust, dignity and respect.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
];

const COMMUNITY_STORIES = [
  {
    name: 'Aalo Maa',
    image: '/images/trust_matas/story-aalo-maa.jpg?v=4',
    quote:
      'I came to Vrindavan and lived under a neem tree. One day, a sevak took me to the ashram. After hearing my story, they took me to a hospital in Gurgaon for treatment. I have no one else in the world except the staff of the Yogananda Trust. They are my mother, my father, my everything.',
  },
  {
    name: 'Deepali Maa',
    image: '/images/trust_matas/story-deepali-maa.jpg?v=4',
    quote:
      "An ashram without walls is what I feel the Yogananda Trust is. It feels like one big family. They treat me like their own. I am assured of my daily milk, vegetables and monthly ration. They take me to the hospital, get my OPD card made and bring me medicines. I wouldn't get admitted to the hospital if it weren't for them.",
  },
];

const FAQS = [
  {
    q: 'Who does this program serve?',
    a: 'Elderly, abandoned mothers and sadhus living in their own rooms across Vrindavan and Radhakund.',
  },
  {
    q: 'How do widow mothers enrol?',
    a: 'Our field sevaks visit widow mothers in and around Vrindavan and Radhakund every day.',
  },
  {
    q: 'What support is delivered to mothers in the community?',
    a: 'Daily milk and vegetables, a monthly ration, home visits twice a week, help with rent when needed, free medical care and dignified last rites.',
  },
  {
    q: "How can I contribute toward a mother's monthly community care?",
    a: 'Choose Nitya Aahar Seva (daily milk and vegetables) or Anna Seva (monthly ration) on our Donate page. All donations are tax-exempt under Section 80G.',
  },
];

export const MatriSevaCommunityPage: React.FC<MatriSevaCommunityPageProps> = ({
  onOpenDonate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeInitIndex, setActiveInitIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const toggleFlip = (title: string) => {
    setFlippedCards((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const activeInit = KEY_INITIATIVES[activeInitIndex];

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Theme Golden Yellow Editorial Banner */}
      <section className="relative w-full bg-[#facc15] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/matriseva-community-hero.jpg"
            alt="Smiling elderly Mother supported by Matri Seva Community Program"
            className="w-full h-full object-cover object-[0%_18%] pl-20 xl:pl-24"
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
                  Restoring Hope &amp;
                  <br />
                  Dignity For Widows
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-[16px] sm:text-[17px] leading-relaxed font-sans m-0">
                  Across Vrindavan and Radhakund, 3,100+ elderly mothers receive personal care in their own homes.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Matri Seva (Community)')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate for Community Mothers (80G)</span>
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#eab308]">
                <img
                  src="/images/matriseva-community-hero.jpg"
                  alt="Smiling elderly Mother supported by Matri Seva Community Program"
                  className="w-full h-full object-cover object-[35%_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Merged Stats + Minimalist Photo Slider Section (Single Viewport Showcase) */}
      <section className="py-8 sm:py-10 lg:min-h-[calc(100dvh-76px)] lg:flex lg:items-center px-4 bg-[#F4F6FA] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto w-full space-y-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 text-center pb-6 border-b border-slate-200/80">
            {COMMUNITY_STATS.map((stat) => (
              <div key={stat.label} className="group flex flex-col items-center space-y-2 pt-1">
                <div
                  className={`h-[2px] w-14 rounded-full bg-gradient-to-r ${stat.barGradient} transition-all duration-300 group-hover:w-20`}
                />
                <div
                  className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}
                >
                  {stat.number}
                </div>
                <p className="text-[14px] sm:text-[15px] font-medium text-[#0f172a] leading-snug font-sans m-0 max-w-[190px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <SevaPhotoShowcase slides={PHOTO_SLIDES} label="community photo" />
        </div>
      </section>

      {/* 3. Gapless 6 Flip Cards — Our ashram without walls, serving 3,100+ aged widows */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              style={{ fontSize: '24px', color: '#18181b' }}
              className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] font-heading leading-snug m-0"
            >
              Our ashram without walls, serving 3,100+ aged widows
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            {FLIP_COMMUNITY_SERVICES.map((card) => {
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
                    {/* FRONT */}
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

                    {/* BACK */}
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

      {/* 4. Serving without boundaries, like one loving family (Theme Blue, 1px Dividers) */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-white/20">
            <div className="lg:col-span-6">
              <h2
                style={{ color: '#ffffff' }}
                className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.2] m-0"
              >
                Serving without boundaries,
                <br className="hidden sm:block" /> like one loving family
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-blue-100/90 text-[16px] leading-relaxed m-0 font-sans">
                Matri Seva cares for elderly, abandoned mothers and
                <br className="hidden sm:block" /> sadhus across Vrindavan and Radhakund as one family.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {BOUNDARYLESS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="py-7 md:pt-9 md:pb-2 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3.5"
                >
                  <Icon className="w-8 h-8 text-[#FACC15]" strokeWidth={1.6} />
                  <h3
                    style={{ color: '#ffffff', fontWeight: 400 }}
                    className="text-[19px] font-normal !text-white font-heading m-0"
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

      {/* 5. How we serve the community mothers daily (Light Grey #F4F6FA, Sleek Icons, 1px Partitions) */}
      <section className="py-12 sm:py-16 px-4 bg-[#F4F6FA]">
        <div className="site-container space-y-8">
          <div className="pb-4 border-b border-slate-200">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              How we serve the community mothers daily
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {DAILY_SERVICE_FLOW.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.title}
                  className="group py-6 sm:px-6 lg:first:pl-0 lg:last:pr-0 space-y-3.5"
                >
                  <div className="w-11 h-11 flex items-center justify-start text-[#003896] transition-transform duration-300 group-hover:scale-110">
                    <StepIcon className="w-9 h-9" strokeWidth={1.45} />
                  </div>
                  <h3
                    style={{ fontWeight: 400 }}
                    className="text-[18px] font-normal text-[#003896] font-heading leading-snug m-0"
                  >
                    {step.title}
                  </h3>
                  <p className="text-[16px] text-[#334155] leading-relaxed font-sans m-0">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Key Initiatives — Architectural Magazine Spread with Horizontal Pill Tabs */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-9">
          {/* Header + Clean Horizontal Selector Pills */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.18] m-0">
                Key initiatives under the Community program
              </h2>
              <span className="text-xs font-bold tracking-[0.2em] text-[#003896] font-sans shrink-0">
                {String(activeInitIndex + 1).padStart(2, '0')} / {String(KEY_INITIATIVES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {KEY_INITIATIVES.map((init, idx) => {
                const Icon = init.icon;
                const isActive = idx === activeInitIndex;
                return (
                  <button
                    key={init.title}
                    type="button"
                    onClick={() => setActiveInitIndex(idx)}
                    className={`w-full text-left flex items-center gap-3 py-3.5 px-1 bg-transparent border-0 border-b-2 transition-all duration-300 cursor-pointer group ${
                      isActive
                        ? 'border-[#003896]'
                        : 'border-slate-200/80 hover:border-[#FACC15]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#FACC15] text-[#003896]'
                          : 'bg-[#F4F6FA] text-[#003896]/70 group-hover:text-[#003896]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span
                      className={`text-[14.5px] font-sans leading-snug transition-colors ${
                        isActive
                          ? 'text-[#003896] font-semibold'
                          : 'text-[#475569] font-normal group-hover:text-[#0f172a]'
                      }`}
                    >
                      {init.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Magazine Spread: Uncovered Portrait Left + Clean Typography Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg bg-[#F4F6FA]">
                <img
                  key={activeInit.image}
                  src={activeInit.image}
                  alt={activeInit.title}
                  className="w-full h-full object-cover object-[center_8%] transition-all duration-700 brightness-[1.03] contrast-[1.04] saturate-[1.08]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4 space-y-5">
              <h3
                style={{ fontWeight: 400 }}
                className="text-[24px] sm:text-[28px] font-normal text-[#0f172a] font-heading m-0 leading-snug"
              >
                {activeInit.title}
              </h3>

              <div className="w-12 h-0.5 bg-[#003896] rounded-full" />

              <ul className="space-y-3.5 m-0 p-0 list-none text-[16px] sm:text-[17px] text-[#334155] leading-relaxed font-sans">
                {activeInit.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#FACC15] ring-2 ring-[#FACC15]/30 mt-2.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveInitIndex((prev) => (prev === 0 ? KEY_INITIATIVES.length - 1 : prev - 1))
                  }
                  aria-label="Previous initiative"
                  className="w-9 h-9 rounded-full bg-[#FACC15] hover:bg-[#eab308] border border-[#FACC15] text-[#003896] flex items-center justify-center transition-all shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveInitIndex((prev) => (prev + 1) % KEY_INITIATIVES.length)}
                  aria-label="Next initiative"
                  className="w-9 h-9 rounded-full bg-[#FACC15] hover:bg-[#eab308] border border-[#FACC15] text-[#003896] flex items-center justify-center transition-all shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Impact of Matri Seva Community */}
      <section className="bg-[#f4f8fe] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-0 overflow-hidden">
            <img
              src="/images/hero-community-sacred.jpg"
              alt="Smiling elderly community mother cared for by Yogananda Trust"
              className="lg:absolute lg:inset-0 w-full h-full object-cover object-[28%_22%]"
            />
          </div>

          <div className="lg:col-span-7 py-10 sm:py-12 px-4 sm:px-8 lg:px-12 flex flex-col justify-center space-y-6">
            <div className="pb-4 border-b border-slate-200/80">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Impact
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {IMPACT_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="group space-y-2 pt-1">
                    <div
                      className={`h-[1.5px] w-14 rounded-full bg-gradient-to-r ${item.bar} transition-all duration-300 group-hover:w-full`}
                    />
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

      {/* 8. Stories of Change (Aalo Maa & Deepali Maa) */}
      <section className="py-12 sm:py-14 px-4 bg-[#F4F6FA]">
        <div className="site-container space-y-8">
          <div className="pb-4 border-b border-slate-200">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              Stories of change from our community mothers
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {COMMUNITY_STORIES.map((story) => (
              <div
                key={story.name}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs flex flex-col sm:flex-row"
              >
                <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-slate-100 overflow-hidden shrink-0">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[#003896]">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <h3 className="text-[19px] font-normal text-[#0f172a] font-heading m-0">
                      {story.name}
                    </h3>
                  </div>
                  <blockquote
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-[16px] text-[#334155] italic leading-relaxed m-0"
                  >
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            ))}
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
            <div className="lg:col-span-5 bg-[#003896] border border-[#002878]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[300px] sm:min-h-[360px]">
              <div className="w-full max-w-[340px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/fb-mothers-prayer-circle.jpg"
                  alt="Community mothers cared for by Paramhansa Yogananda Trust"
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
