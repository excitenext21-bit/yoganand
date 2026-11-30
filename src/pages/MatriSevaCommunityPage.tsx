import React, { useState } from 'react';
import {
  Utensils,
  Stethoscope,
  Users,
  Home,
  Heart,
  Flame,
  Ambulance,
  ChevronDown,
  BookOpen,
} from 'lucide-react';

interface MatriSevaCommunityPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const COMMUNITY_STATS = [
  {
    number: '3,150+',
    label: 'Aged Widows Served',
    desc: 'Receiving personalized doorstep care across Vrindavan & Radhakund.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '38.15L+',
    label: 'Nitya Aahar Units',
    desc: 'Daily fresh milk and vegetable packs distributed across 6 centers.',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '3.49L+',
    label: 'Anna Seva Kits',
    desc: 'Monthly ration kits with atta, rice, pulses, oil & daily essentials.',
    figureColor: 'text-[#002878]',
    dotColor: 'bg-[#002878]',
  },
  {
    number: '2x Weekly',
    label: 'Home Visits',
    desc: 'Community Care Assistants visiting 20–25 mothers daily for chores & love.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
];

const ASHRAM_WITHOUT_WALLS_SERVICES = [
  {
    icon: Utensils,
    color: 'text-[#003896]',
    bgTint: 'bg-blue-50',
    title: 'Daily Distribution of Milk and Vegetables',
    desc: 'Fresh milk and nutritious seasonal vegetables distributed every morning across 6 centers in Vrindavan and Radhakund, tracked via QR-enabled ID cards.',
  },
  {
    icon: Heart,
    color: 'text-[#e65100]',
    bgTint: 'bg-orange-50',
    title: 'Monthly Distribution of Ration',
    desc: 'Complete monthly ration kits including atta, rice, pulses, sugar, mustard oil, tea, cumin, turmeric, salt, soybean bari, and washing essentials.',
  },
  {
    icon: Users,
    color: 'text-[#c89317]',
    bgTint: 'bg-amber-50',
    title: 'Home Visits, Active Aging & Need-Based Care',
    desc: 'Field Sevaks visit 3,100+ mothers twice a week, assisting infirm mothers with cooking, cleaning, laundry, and joyful companionship.',
  },
  {
    icon: Home,
    color: 'text-[#003896]',
    bgTint: 'bg-blue-50',
    title: 'Provision of Rent When Needed',
    desc: 'Direct monthly rental stipends, clothing, footwear, and clean water support so mothers living in rented rooms enjoy safety and stability.',
  },
  {
    icon: Stethoscope,
    color: 'text-[#e65100]',
    bgTint: 'bg-orange-50',
    title: 'Free Medical Assistance',
    desc: 'Complete OPD consultations, surgeries, implants, eye care, physiotherapy, medications, and 24-hour bedside hospital attendants at zero cost.',
  },
  {
    icon: Flame,
    color: 'text-[#c89317]',
    bgTint: 'bg-amber-50',
    title: 'Sacred Vedic Funeral Rites',
    desc: 'Dignified Vedic last rites on the banks of the holy Yamuna with Hari kirtan, Gita paath, 13th-day bhojan, and annual Mahalaya tarpan.',
  },
];

const BOUNDARYLESS_PILLARS = [
  {
    num: '01',
    title: 'Providing Basic Necessities',
    accent: 'text-[#003896]',
    desc: 'At the core of our program is the commitment to meeting daily needs—supplying fresh milk, seasonal vegetables, and complete monthly rations so every mother enjoys balanced nourishment.',
  },
  {
    num: '02',
    title: 'Comprehensive Medical Support',
    accent: 'text-[#e65100]',
    desc: 'From hospital transport, admissions, and OPD consultations to pre- and post-operative care, our medical team removes every financial barrier to timely healthcare.',
  },
  {
    num: '03',
    title: 'Companionship, Yoga & Housing Support',
    accent: 'text-[#c89317]',
    desc: 'Twice-weekly home visits, help with cooking and laundry, yoga and recreational games, plus direct rental stipends restore safety, dignity, and enduring joy.',
  },
];

const KEY_INITIATIVES = [
  {
    title: 'Nitya Aahar Seva (Daily Milk & Vegetables)',
    accentColor: 'text-[#003896]',
    borderColor: 'border-l-[#003896]',
    dotColor: 'bg-[#003896]',
    points: [
      'Over 38,15,610 units distributed (1 unit = 1–2 days of fresh vegetables for one mother).',
      'Serving 3,100+ community beneficiaries daily.',
      '6 dedicated distribution centers across Vrindavan.',
      'Distribution recorded through QR code-enabled ID cards issued to mothers.',
    ],
  },
  {
    title: 'Anna Seva (Monthly Ration Distribution)',
    accentColor: 'text-[#e65100]',
    borderColor: 'border-l-[#e65100]',
    dotColor: 'bg-[#e65100]',
    points: [
      'Over 3,49,525 monthly ration kits distributed (1 unit = 1 full month ration).',
      'Serving 3,100+ mothers across 6 distribution centers.',
      'Includes atta, rice, pulses, sugar, mustard oil, tea, cumin, turmeric, salt, soybean bari & soap.',
      'Transparent QR-enabled tracking for every beneficiary.',
    ],
  },
  {
    title: 'Free Medical Care',
    accentColor: 'text-[#c89317]',
    borderColor: 'border-l-[#c89317]',
    dotColor: 'bg-[#c89317]',
    points: [
      'Includes OPD, hospitalization, surgeries, transplants, eye care, physiotherapy, cancer & heart treatment.',
      'Provides trained 24-hour bedside attendants to homeless, hospitalized mothers.',
      '2 ambulances on 24x7 duty to transport mothers safely to hospitals.',
      'Complete hospital assistance from registration and documentation to discharge.',
    ],
  },
  {
    title: 'Community Home Visits & Need-Based Care',
    accentColor: 'text-[#003896]',
    borderColor: 'border-l-[#003896]',
    dotColor: 'bg-[#003896]',
    points: [
      '3,100 mothers visited twice every week by Trust’s field Sevaks.',
      'Sevaks help infirm mothers with household chores such as cooking and cleaning.',
      'Home delivery of milk, vegetables, rations, and medicines for bedridden mothers.',
      'Rent, clothing, footwear, and clean water provided as needed.',
    ],
  },
  {
    title: 'Active Aging Initiative',
    accentColor: 'text-[#e65100]',
    borderColor: 'border-l-[#e65100]',
    dotColor: 'bg-[#e65100]',
    points: [
      'Yoga, energization exercises, and gentle breathing sessions.',
      'Brain games for active cognitive function and memory stimulation.',
      'Daily prayers, Satsangs, scripture reading, chanting, and meditation.',
      'Painting, Antakshari, and joyful group tea get-togethers.',
    ],
  },
  {
    title: 'Conducting Last Rites & Rituals',
    accentColor: 'text-[#c89317]',
    borderColor: 'border-l-[#c89317]',
    dotColor: 'bg-[#c89317]',
    points: [
      'Near family, if any, is contacted; prayers, Hari kirtan, Mahamantra jaap & Gita paath are offered.',
      'Vedic rituals conducted by a priest on the bank of the holy Yamuna river.',
      '13th-day memorial bhojan offered with reverence to elderly mothers.',
      'Six-monthly havan and annual Mahalaya tarpan & shraadh for departed souls.',
    ],
  },
];

const COMMUNITY_STORIES = [
  {
    name: 'Aalo Maa',
    image: '/images/aalo-maa.jpg',
    quote:
      'I had a ruptured urinary system. I would drink water and pee immediately. I came to Vrindavan and lived under a neem tree. One day, a Sevak took me to the Ashram. After hearing my story, they took me to a hospital in Gurgaon for treatment.',
    body: 'My parents didn’t help me. My mother tried to poison me out of worry and shame. Who would take care of a sick person? I have no one else in the world except for the staff of the Yogananda Trust. They are my mother, my father, my everything.',
  },
  {
    name: 'Deepali Maa',
    image: '/images/deepali-maa.jpg',
    quote:
      'An Ashram without walls is what I feel the Yogananda Trust is. It feels like one big family. They treat me like their own.',
    body: 'I am assured of my daily supply of milk, vegetables and even my monthly ration. They take me to the hospital, get my OPD card made and bring me medicines. I wouldn’t get admission to the hospital if it weren’t for them.',
  },
];

const FAQS = [
  {
    q: 'Who does this program serve?',
    a: 'Matri Seva (Community) serves infirm and elderly widow mothers above the age of 60 living in humble rented rooms across Vrindavan and Radhakund who have been abandoned by family and face severe economic hardship.',
  },
  {
    q: 'How do widow mothers enroll?',
    a: 'Our field Sevaks visit widow mothers in and around Vrindavan and Radhakund daily. Community Seva is provided to those widow mothers who have special needs or meet our vulnerability and age criteria.',
  },
  {
    q: 'What support is delivered to mothers in the community?',
    a: 'Every enrolled mother receives daily fresh milk and vegetables, a complete monthly ration kit, twice-weekly home visits from Care Assistants, rental assistance when needed, and 100% free medical, surgical, and bedside hospital care.',
  },
  {
    q: 'How can I contribute toward a mother’s monthly community care?',
    a: 'Your tax-exempt (80G) contribution directly funds monthly ration kits, fresh milk and vegetables, home-visit assistance, and emergency medical treatments for mothers in Vrindavan and Radhakund.',
  },
];

export const MatriSevaCommunityPage: React.FC<MatriSevaCommunityPageProps> = ({
  onOpenDonate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openInitiative, setOpenInitiative] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const toggleInitiative = (idx: number) => {
    setOpenInitiative((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Dual-Wave Serene Sky-Blue Editorial Banner */}
      <section className="relative w-full bg-[#bae6fd] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Right-Side Photo with Layered Dual-Wave Divider (starts from top) */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/matriseva-community-hero.jpg"
            alt="Smiling elderly Mata supported by Matri Seva Community Program"
            className="w-full h-full object-cover object-[center_18%] pl-20 xl:pl-24"
          />

          {/* Layered Dual-Wave SVG Masking the Left Edge of the Photo */}
          <svg
            viewBox="0 0 320 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 left-0 h-full w-[220px] xl:w-[270px] block"
          >
            <path
              d="M 0,0 L 175,0 C 235,95 95,180 120,285 C 145,390 215,495 145,600 L 0,600 Z"
              fill="#7dd3fc"
            />
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#bae6fd"
            />
          </svg>
        </div>

        {/* Content Container Aligned to Navigation */}
        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Bold Headline, Copy & CTA Button */}
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Restoring Hope &amp;
                  <br />
                  Dignity For Widows
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Serving 3,150+ aged widows across Vrindavan and Radhakund as an Ashram Without Walls—delivering daily milk, vegetables, monthly rations, twice-weekly home visits, rent support, and free medical care.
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

              {/* Mobile / Tablet Visual Fallback */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#7dd3fc]">
                <img
                  src="/images/matriseva-community-hero.jpg"
                  alt="Smiling elderly Mata supported by Matri Seva Community Program"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Joined Metric Strip (Distinct from Ashram's boxless bar) */}
      <section className="bg-white py-10 sm:py-12 px-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#f4f8fe]/60">
            {COMMUNITY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 sm:p-7 space-y-2.5 hover:bg-white transition-colors duration-200"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stat.dotColor}`} />
                  <span className="text-sm font-bold text-[#0f172a] font-heading">
                    {stat.label}
                  </span>
                </div>
                <div className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}>
                  {stat.number}
                </div>
                <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Ashram Without Walls — 2-Column Service Grid (Left 8) + Tall Feature Photo (Right 4) */}
      <section className="py-10 sm:py-14 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Our Ashram Without Walls
                <span className="block text-[#64748b] font-light">
                  serving 3,150 aged widows
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Personalized doorstep care across Vrindavan and Radhakund—bringing nourishment, companionship, medical aid, and dignity right to their rented rooms.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 8 Cols: 2x3 Clean Service Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ASHRAM_WITHOUT_WALLS_SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-[#fbfaf8] rounded-2xl p-5 sm:p-6 border border-slate-200/80 hover:bg-white hover:border-[#003896]/30 transition-colors space-y-3"
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.bgTint} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${item.color}`} strokeWidth={1.6} />
                    </div>
                    <h3 className="text-sm font-bold text-[#0f172a] font-heading leading-snug m-0">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right 4 Cols: Tall Anchored Photo */}
            <div className="lg:col-span-4 relative min-h-[340px] lg:min-h-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <img
                src="/images/matri-seva.jpg"
                alt="Matri Seva Community doorstep care in Vrindavan"
                className="lg:absolute lg:inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Serving Without Boundaries — Editorial Numbered Rows */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Serving without boundaries,
                <span className="block text-[#64748b] font-light">
                  like one loving family
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Enhancing physical, emotional, and spiritual well-being across the community so no elderly mother is denied care due to economic circumstances.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200/80">
            {BOUNDARYLESS_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="group py-6 sm:py-7 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center transition-all duration-300 hover:bg-white hover:shadow-xs border-l-2 border-transparent hover:border-l-[#003896]"
              >
                <div className="lg:col-span-5 flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-1.5">
                  <span className={`text-2xl sm:text-3xl font-light tabular-nums font-heading transition-transform duration-300 group-hover:scale-110 ${pillar.accent}`}>
                    {pillar.num}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0f172a] group-hover:text-[#003896] transition-colors duration-300 font-heading m-0">
                    {pillar.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm sm:text-[15px] text-[#475569] group-hover:text-[#0f172a] transition-colors duration-300 leading-relaxed m-0 font-sans">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How We Serve Daily (3-Step Horizontal Flow) + Full-Width Hospital Banner */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                How we serve the
                <span className="block text-[#64748b] font-light">
                  community mothers daily
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                From morning active ageing and milk distribution to neighborhood home visits and 24-hour hospital assistance.
              </p>
            </div>
          </div>

          {/* 4-Column Joined Architectural Daily Care Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#fbfaf8]/80">
            <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
              <Utensils className="w-7 h-7 text-[#003896]" strokeWidth={1.5} />
              <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#003896] font-sans">
                9:00 AM – 11:00 AM
              </span>
              <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                Active Ageing &amp; Milk Distribution
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Community Care Assistants guide mothers through Yoga, Energization, Healing Prayers, and Mantra chanting before distributing fresh milk and vegetables.
              </p>
            </div>

            <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
              <Users className="w-7 h-7 text-[#e65100]" strokeWidth={1.5} />
              <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e65100] font-sans">
                11:00 AM Onwards
              </span>
              <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                20–25 Personal Home Visits
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Each Care Assistant personally visits 20–25 mothers in their assigned neighborhoods, assisting infirm mothers with chores and sharing warm companionship.
              </p>
            </div>

            <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
              <Home className="w-7 h-7 text-[#c89317]" strokeWidth={1.5} />
              <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#c89317] font-sans">
                Ongoing Support
              </span>
              <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                Rent &amp; Independent Living
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Mothers reside in their own rented rooms across Vrindavan and Radhakund, with the Yogananda Trust supporting monthly rents wherever needed.
              </p>
            </div>

            <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
              <Ambulance className="w-7 h-7 text-[#002878]" strokeWidth={1.5} />
              <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#002878] font-sans">
                24x7 Hospital Duty
              </span>
              <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                Daily Hospital Schedule
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Trust ambulances &amp; E-rickshaws handle OPD visits, tests, medicine delivery, and 24-hour Bedside Care Attendants for the full hospital stay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Key Initiatives Under the Community Program — 2-Column Left-Accented Card Grid */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-t border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Key Initiatives
                <span className="block text-[#64748b] font-light">
                  under the Community program
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Six integrated pillars of nourishment, doorstep seva, active ageing, free medical treatment, and sacred Vedic final rites.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {KEY_INITIATIVES.map((init, idx) => {
              const isOpen = openInitiative === idx;
              return (
                <div
                  key={init.title}
                  className={`bg-white rounded-2xl border border-slate-200/80 border-l-4 ${init.borderColor} transition-colors duration-200 overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() => toggleInitiative(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-sm font-bold tabular-nums font-heading ${init.accentColor}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#0f172a] font-heading m-0">
                        {init.title}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${init.accentColor} ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 border-t border-slate-100">
                      <ul className="space-y-2.5 m-0 p-0 list-none text-sm text-[#475569] leading-relaxed font-sans pt-3">
                        {init.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-3">
                            <span
                              className={`mt-2 w-1.5 h-1.5 rounded-sm shrink-0 ${init.dotColor}`}
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Stories of Change (Aalo Maa & Deepali Maa) */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe]">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Stories of Change
                <span className="block text-[#64748b] font-light">
                  from our Community Mothers
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Real journeys of survival, healing, and newfound family love across Vrindavan and Radhakund.
              </p>
            </div>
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
                    <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                      {story.name}
                    </h3>
                  </div>
                  <blockquote
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-sm text-[#0f172a] italic leading-relaxed m-0"
                  >
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed m-0 font-sans">
                    {story.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section — Matching Matri Seva Ashram Editorial Arch + Border-Only Accordion */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                FAQs
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Everything you need to know about our Community Seva program in Vrindavan &amp; Radhakund.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Anchored Portrait */}
            <div className="lg:col-span-5 bg-[#003896] border border-[#002878]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/circle-of-love.jpg"
                  alt="Community mothers cared for by Paramhansa Yogananda Trust"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Right Column: Interactive Accordion (Bottom Borders Only) */}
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
        </div>
      </section>
    </div>
  );
};
