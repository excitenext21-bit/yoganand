import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Sparkles,
  Stethoscope,
  Utensils,
  BookOpen,
  Users,
  Music,
  Sun,
  Moon,
  Calendar,
  Flame,
  ChevronDown,
  Ambulance,
  Activity,
  HandHeart,
  Brain,
  Home,
  Sparkle,
  SmilePlus,
  ShieldAlert,
  FileWarning,
  Check,
  ArrowRight,
} from 'lucide-react';

interface MatriSevaAshramPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const ASHRAM_STATS = [
  {
    number: '80+',
    label: 'Infirm Mothers & Sadhus',
    desc: 'Housed with full 24/7 care across our 4 dedicated Ashrams in Vrindavan.',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
  },
  {
    number: '21',
    label: 'Full-Time Trained Staff',
    desc: 'Devoted sevaks attending to every resident with filial tenderness and dignity.',
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
  },
  {
    number: '250+',
    label: 'Mothers Supported',
    desc: 'Provided shelter, health rehabilitation, and love since inception in 2015.',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    number: '100%',
    label: 'Free Holistic Seva',
    desc: 'Zero cost for food, clothing, critical hospitalizations, and sacred Vedic rites.',
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
  },
];

const CARE_PILLARS = [
  {
    icon: Utensils,
    color: 'text-[#003896]',
    title: 'Food, Bedding and Clothing',
    desc: 'Freshly prepared nutritious Sattvic meals, clean sanitized bedding, appropriate seasonal clothing, and respectful daily care tailored to each mother.',
  },
  {
    icon: Stethoscope,
    color: 'text-[#e65100]',
    title: 'Complete Free Medical Care',
    desc: 'OPD, hospitalization, surgeries, transplants, eye care, physiotherapy, and treatment for cancer, heart ailments, and organ failure at zero cost.',
  },
  {
    icon: Users,
    color: 'text-[#c89317]',
    title: 'Bedside Care and 24/7 Assistance',
    desc: '21 full-time trained staff members assist 96 infirm mothers requiring round-the-clock care—helping with eating, bathing, dressing, and medications.',
  },
  {
    icon: Activity,
    color: 'text-[#003896]',
    title: 'Physical Activities and Games',
    desc: 'Tailored 15-minute daily oil massages to relieve discomfort and improve blood flow, alongside energization exercises and active ageing games.',
  },
  {
    icon: Music,
    color: 'text-[#e65100]',
    title: 'Kirtan, Meditation and Scripture Studies',
    desc: 'Daily devotional Kirtan, Gayatri mantra chanting, yoga, and readings of Bhagavad-gītā and Bhāgavata Purāṇa inspired by Paramhansa Yogananda.',
  },
  {
    icon: Flame,
    color: 'text-[#c89317]',
    title: 'Sacred Vedic Funeral Rites',
    desc: 'When our beloved elders pass away, we conduct their final rites in accordance with Vedic rituals with utmost filial love, respect, and dignity.',
  },
];

const DAILY_SCHEDULE = [
  {
    time: '3:30 / 4:00 AM',
    title: 'Waking Up & Personal Spiritual Practices',
    desc: 'Gentle waking followed by personal spiritual practices and quiet contemplation.',
    icon: Moon,
  },
  {
    time: '6:30 / 7:00 AM',
    title: 'Morning Tea with Biscuits & Getting Ready',
    desc: 'Warm morning tea with biscuits, personal hygiene care, and dressing assistance.',
    icon: Sun,
  },
  {
    time: '8:30 AM',
    title: 'Breakfast',
    desc: 'Freshly prepared, nourishing breakfast tailored to each mother’s dietary needs.',
    icon: Utensils,
  },
  {
    time: '10:00 AM',
    title: 'Energization Exercise & Gayatri Chanting',
    desc: 'Energization exercises, Gayatri mantra chanting, and short calming meditation—followed by 1 hour of active ageing activities.',
    icon: Sparkles,
  },
  {
    time: '12:30 PM',
    title: 'Lunch is Served',
    desc: 'Wholesome hot Sattvic lunch served with love in communal dining or bedside.',
    icon: Utensils,
  },
  {
    time: '1:00 PM',
    title: 'Rest & Freshen Up for Evening',
    desc: 'Mothers take a break to rest and freshen up for the evening.',
    icon: Moon,
  },
  {
    time: '4:00 / 4:30 PM',
    title: 'Evening Tea with Light Snack',
    desc: 'Evening tea served with light snacks and warm fellowship.',
    icon: Sun,
  },
  {
    time: '5:00 PM',
    title: 'Kirtan, Mantra Chanting & Meditation',
    desc: 'Joyful Kirtan followed by mantra chanting and short meditation.',
    icon: Music,
  },
  {
    time: '6:30 PM',
    title: 'Free Time for Personal Interests',
    desc: 'Mothers get free time to pursue their personal interests, reading, or quiet rest.',
    icon: BookOpen,
  },
  {
    time: '8:30 PM',
    title: 'Dinner & Peaceful Night Rest',
    desc: 'Dinner is served after which the mothers retire peacefully for the night.',
    icon: Moon,
  },
];

const WEEKLY_ACTIVITIES = [
  { day: 'Monday', activity: 'Antakshari', detail: 'Devotional bhajan & song games' },
  { day: 'Tuesday', activity: 'EE + Meditation Board Games', detail: 'Energization & cognitive board games' },
  { day: 'Wednesday', activity: 'Drama', detail: 'Sacred stories & joyful enactment' },
  { day: 'Thursday', activity: 'Pass the Parcel', detail: 'Playful group bonding & laughter' },
  { day: 'Friday', activity: 'Painting / Rangoli', detail: 'Expressive colors & creativity' },
  { day: 'Saturday', activity: 'Book Reading', detail: 'Bhagavata Purana & Gita readings' },
];

const KEY_INITIATIVES = [
  {
    title: 'Care Homes for the Infirm',
    accentColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
    points: [
      'Currently provides highly intensive personalised care to 96 Mothers requiring 24x7 assistance; more than 250 supported since inception.',
      'For very aged (average age 75 years) and bedridden, infirm mothers suffering from Dementia, Arthritis, Parkinson’s, Blindness, Paralysis, Cancer, or Organ failure.',
      'Helping with personal chores like diaper changing, eating, bathing, moving & medication.',
      'Free food, shelter, clothing, medical care (including bedside & pre/post-operative care), and spiritual, mental & emotional activities.',
    ],
  },
  {
    title: 'Free Medical Care',
    accentColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
    points: [
      'Includes OPD, hospitalization, surgeries, transplants, eye care, physiotherapy, and treatment for cancer, heart ailments, and organ failure.',
      'Provides trained bedside attendants to homeless, hospitalized mothers for their entire stay.',
      'Weekly community surveys conducted to check on mothers’ health and medical requirements.',
      '2 ambulances on 24x7 duty with complete hospital assistance from registration and documentation to discharge.',
    ],
  },
  {
    title: 'Active Aging Initiative',
    accentColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
    points: [
      'Yoga & energization exercises alongside gentle breathing exercises.',
      'Brain games for active cognitive function and memory stimulation.',
      'Daily prayers, Satsangs, scripture reading, chanting, and meditation.',
      'Painting, Rangoli, Antakshari, drama, and joyful group tea gatherings.',
    ],
  },
];

const FAQS = [
  {
    q: 'Who does this program serve?',
    a: 'Ashram Seva is available to infirm elderly widow mothers above the age of 60 who have been abandoned by society and are subject to inhuman living conditions.',
  },
  {
    q: 'How do widow mothers enroll?',
    a: 'Our field sevaks visit widow mothers in and around Vrindavan and Radhakund daily. Ashram Seva is provided to those widow mothers who have special needs or meet the eligibility criteria.',
  },
  {
    q: 'What specialized medical care is provided?',
    a: 'We provide comprehensive healthcare including regular doctor visits, 24x7 ambulance access, eye surgeries, treatment for chronic ailments (dementia, Parkinson’s, arthritis, blindness), hospital admission, and dedicated bedside attendants for in-patient care.',
  },
  {
    q: 'Are donations for Matri Seva Ashrams tax-exempt?',
    a: 'Yes, 100% of donations made by Indian tax-payers are eligible for a 50% tax deduction under Section 80G of the Indian Income Tax Act. We are also fully FCRA-registered to accept international contributions safely.',
  },
];

export const MatriSevaAshramPage: React.FC<MatriSevaAshramPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Dual-Wave Golden Yellow Editorial Banner (full-bleed behind transparent top nav) */}
      <section className="relative w-full bg-[#facc15] text-[#18181b] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Right-Side Photo with Layered Dual-Wave Divider (starts from top) */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/matriseva-ashram-hero-new.jpg?v=2"
            alt="Joyful elderly Mata at Yogananda Trust Matri Seva Ashram"
            className="w-full h-full object-cover object-[center_18%] pl-20 xl:pl-24"
          />

          {/* Layered Dual-Wave SVG Masking the Left Edge of the Photo */}
          <svg
            viewBox="0 0 320 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 left-0 h-full w-[220px] xl:w-[270px] block"
          >
            {/* Back Wave Layer: Deeper Warm Amber/Gold */}
            <path
              d="M 0,0 L 175,0 C 235,95 95,180 120,285 C 145,390 215,495 145,600 L 0,600 Z"
              fill="#eab308"
            />
            {/* Front Wave Layer: Seamless Hero Yellow (#facc15) */}
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#facc15"
            />
          </svg>
        </div>

        {/* Content Container Aligned to Navigation */}
        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Bold Headline, Copy & Dark Ink CTA Button */}
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[48px] xl:text-[52px] font-black uppercase tracking-[-0.02em] text-[#18181b] leading-[1.08] font-heading m-0">
                  A Family Away
                  <br />
                  From Home
                </h1>

                <p className="wonder-load-2 text-[#18181b]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Providing lifelong holistic shelter, 24/7 intensive bedside care, nutritious food, active ageing, and dignified Vedic final rites for elderly, abandoned mothers in Vrindavan and Radhakund.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Matri Seva Ashram')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#18181b] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Donate for Ashram Mothers (80G)</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Visual Fallback */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#eab308]">
                <img
                  src="/images/matriseva-ashram-hero-new.jpg?v=2"
                  alt="Joyful elderly Mata at Yogananda Trust Matri Seva Ashram"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Boxless 4-Column Metric Numbers — Matching Editorial Stat Style */}
      <section className="bg-white py-10 sm:py-12 px-4 border-b border-slate-100">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {ASHRAM_STATS.map((stat) => (
              <div key={stat.label} className="group space-y-3 pt-2">
                <div className={`h-[1.5px] w-16 rounded-full bg-gradient-to-r ${stat.barGradient} transition-all duration-300 group-hover:w-full`} />
                <div className={`main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading ${stat.figureColor}`}>
                  {stat.number}
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#0f172a] font-heading">
                    {stat.label}
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. An Intensive Care Model Unique In The Country */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Full-Height Image (matches right column height on desktop) */}
            <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-0 overflow-hidden bg-slate-100">
              <img
                src="/images/matriseva-ashram-care.jpg"
                alt="Compassionate care for mothers at Yogananda Trust Matri Seva Ashram"
                className="lg:absolute lg:inset-0 w-full h-full object-cover object-center"
              />
            </div>

            {/* Right Column: Editorial Header + All 6 Points Stacked */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#003896] font-sans">
                    Intensive Care Model
                  </span>
                  <span className="h-px w-10 bg-[#003896]/40" />
                </div>
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.15] m-0">
                  A little care goes a long way
                  <span className="block text-[#64748b] font-light">
                    empowering widow mothers
                  </span>
                </h2>
                <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                  Elderly mothers above 60—bearing Dementia, Arthritis, Parkinson’s, Blindness, Paralysis, or Cancer—receive 24/7 care, daily massages, and spiritual warmth.
                </p>
              </div>

              <div className="space-y-3">
                {CARE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-[#fbfaf8] border border-slate-200/90 px-5 py-4 hover:bg-white hover:border-[#003896]/30 transition-colors duration-200 flex items-start gap-4"
                    >
                      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${pillar.color}`} strokeWidth={1.6} />
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-[#0f172a] font-heading leading-snug m-0">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three Key Dimensions: Physical, Emotional & Spiritual Wellbeing */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#003896] font-sans">
                  Holistic Care
                </span>
                <span className="h-px w-10 bg-[#003896]/40" />
              </div>
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.15] m-0">
                Nurturing body,
                <span className="block text-[#64748b] font-light">
                  mind and soul
                </span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                Our care is personalized and deeply rooted in reverence for the divine feminine—supporting physical comfort, family ties, and spiritual peace.
              </p>
            </div>

            {/* Right Joined Architectural Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 border border-[#003896]/15 rounded-t-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#003896]/15 bg-white/60">
              {/* Dimension 1: Physical */}
              <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
                <Heart className="w-8 h-8 text-[#003896]" strokeWidth={1.5} />
                <h3 className="mt-5 mb-2 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                  Physical Well-being &amp; Daily Massages
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Every day, our mothers receive soothing 15-minute oil massages that ease chronic joint stiffness, enhance blood circulation, and instill deep relaxation. Nutritious food and specialized medications ensure each mother lives comfortably with zero physical pain.
                </p>
              </div>

              {/* Dimension 2: Emotional & Rekindling Family */}
              <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
                <Users className="w-8 h-8 text-[#e65100]" strokeWidth={1.5} />
                <h3 className="mt-5 mb-2 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                  Rekindling Family Ties &amp; Emotional Joy
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  We actively mediate to reconnect abandoned mothers with their estranged children, letting them know they are remembered and loved. In the ashram, recreational games, laughter, and camaraderie foster an enduring sense of community.
                </p>
              </div>

              {/* Dimension 3: Spiritual */}
              <div className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200">
                <BookOpen className="w-8 h-8 text-[#c89317]" strokeWidth={1.5} />
                <h3 className="mt-5 mb-2 text-sm font-bold text-[#0f172a] font-heading leading-snug">
                  Spiritual Essence &amp; Vedic Last Rites
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Through meditation, yoga, and daily readings of the Bhagavad-gītā and Bhāgavata Purāṇa, mothers find inner peace. When an elder takes her final departure, we guarantee traditional Vedic death rites performed with utmost filial sincerity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Daily Schedule & Weekly Active Ageing Activities */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                A daily rhythm filled with
                <span className="block text-[#64748b] font-light">
                  purpose, devotion &amp; community
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                The Yogananda Trust has provided the mothers with a home they can call their own—caring for them like family from morning prayers to active ageing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Daily Routine Timeline (8 cols) */}
            <div className="lg:col-span-8 bg-[#f6f4f0] rounded-3xl p-6 sm:p-9 border border-slate-200/80 space-y-6">
              <h3 className="text-xl font-semibold text-[#18181b] font-heading m-0 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#003896]" />
                <span>Ashram Daily Schedule</span>
              </h3>

              <div className="space-y-4">
                {DAILY_SCHEDULE.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.time}
                      className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:shadow-xs transition-shadow"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#facc15]/30 text-[#18181b] flex items-center justify-center shrink-0">
                          <ItemIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#003896] font-sans uppercase tracking-wider">
                            {item.time}
                          </div>
                          <h4 className="text-sm sm:text-base font-semibold text-[#18181b] font-heading m-0">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-600 m-0 sm:text-right font-sans max-w-sm">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Weekly Active Ageing Rotation & Hospital Care Protocol (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Weekly Active Ageing Card */}
              <div className="bg-[#facc15] text-[#18181b] rounded-3xl p-7 sm:p-8 space-y-5 shadow-sm">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#18181b]/80 font-sans block">
                    ACTIVE AGEING INITIATIVE
                  </span>
                  <h3 className="text-xl font-medium font-heading m-0">
                    Weekly Activity Rotation
                  </h3>
                  <p className="text-xs text-[#18181b]/85 leading-relaxed font-sans m-0">
                    One hour every morning is dedicated to laughter, cognitive agility, and creative expression.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {WEEKLY_ACTIVITIES.map((act) => (
                    <div
                      key={act.day}
                      className="bg-white/90 backdrop-blur-xs rounded-xl p-3 border border-white/60 flex items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-xs font-bold text-[#003896] font-sans block">
                          {act.day}
                        </span>
                        <span className="text-sm font-semibold text-[#18181b] font-heading">
                          {act.activity}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#444444] text-right font-sans">
                        {act.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hospital Assistance Protocol Card */}
              <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-xs space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#003896] flex items-center justify-center">
                  <Ambulance className="w-5 h-5 text-[#003896]" />
                </div>
                <h3 className="text-lg font-medium text-[#18181b] font-heading m-0">
                  Daily Hospital Schedule for the Mothers
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed m-0 font-sans">
                  Our Hospital Assistants collect mothers across Vrindavan and Radhakund in Trust-owned ambulances and E-rickshaws, handle OPD counter registration, accompany them for diagnosis and tests, explain medicine dosages (and deliver to homes), and assign <strong>24-hour Bedside Care Attendants</strong> for the entire duration of hospital admission.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#003896] font-sans">
                  <span>2 Ambulances on 24x7 Duty</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Initiatives Under the Program (Boxless 3-Column Editorial Summary) */}
          <div className="pt-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
              <div className="lg:col-span-6">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  Key Initiatives
                  <span className="block text-[#64748b] font-light">
                    under the Ashram program
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-6 lg:flex lg:justify-end">
                <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                  Dedicated care homes for the infirm, 24x7 free hospital and OPD assistance, and daily active aging initiatives.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {KEY_INITIATIVES.map((init) => (
                <div key={init.title} className="group space-y-4 pt-2">
                  <div className={`h-[1.5px] w-16 rounded-full bg-gradient-to-r ${init.barGradient} transition-all duration-300 group-hover:w-full`} />
                  <h4 className={`text-lg font-bold font-heading m-0 ${init.accentColor}`}>
                    {init.title}
                  </h4>
                  <ul className="space-y-3 m-0 p-0 list-none text-xs sm:text-[13.5px] text-[#334155] leading-relaxed font-sans">
                    {init.points.map((pt, idx) => (
                      <li key={pt} className="group/item flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 rounded-md bg-slate-100/90 ring-1 ring-slate-200/80 text-[10px] font-bold tabular-nums tracking-wider shrink-0 transition-transform duration-200 group-hover/item:scale-105 ${init.accentColor}`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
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

      {/* 6. Medical Urgency & Aarogyavardhan — 3-Column Tiered Hierarchy Cards */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Why should you care
                <span className="block text-[#64748b] font-light">
                  about medical care for the needy?
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                69% of Vrindavan’s population is unemployed or marginal workers with no income for healthcare. Our Aarogyavardhan program bridges this gap completely free of cost.
              </p>
            </div>
          </div>

          {/* Boxless Modern 3-Column Editorial Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 items-start">
            {/* Column 1: Healthcare Barriers */}
            <div className="group space-y-5 pt-2">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#003896]">
                  The Reality
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#003896] to-[#38bdf8] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#003896] leading-[1.2] font-heading">
                    69%
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    uninsured / marginal
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Healthcare Barriers
                </h3>
              </div>

              <ul className="space-y-3 m-0 p-0 list-none text-sm text-[#334155] border-t border-slate-100 pt-4">
                <li className="flex items-start gap-2.5">
                  <Stethoscope className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Overwhelmed local geriatric infrastructure</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Zero social security safety net for widows</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileWarning className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Missing ID documents blocking hospital care</span>
                </li>
              </ul>
            </div>

            {/* Column 2: Aarogyavardhan Seva (Center Focus with subtle vertical hairlines) */}
            <div className="group space-y-5 pt-2 lg:border-x lg:border-slate-200/80 lg:px-8">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#c89317]">
                  Our Medical Lifeline
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#002878] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#002878] leading-[1.2] font-heading">
                    ₹0 Cost
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    to every Mata
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Aarogyavardhan Seva
                </h3>
              </div>

              <ul className="space-y-3 m-0 p-0 list-none text-sm text-[#334155] border-t border-slate-100 pt-4">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Free OPD consultations &amp; diagnostic checkups</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Micro-incision cataract &amp; critical surgeries</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Chronic TB, asthma &amp; joint prescriptions</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#003896] shrink-0 mt-1" />
                  <span>Doorstep bedside medical attendants</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Why Vrindavan Refuge */}
            <div className="group space-y-5 pt-2">
              <div className="space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#e65100]">
                  Emotional &amp; Spiritual Refuge
                </span>
                <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#e65100] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="main-heading !font-normal tracking-[-0.02em] text-[#e65100] leading-[1.2] font-heading">
                    100%
                  </span>
                  <span className="text-sm font-medium text-[#64748b] font-sans">
                    sacred dignity
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading pt-1 m-0">
                  Why Vrindavan Refuge
                </h3>
              </div>

              <ul className="space-y-3 m-0 p-0 list-none text-sm text-[#334155] border-t border-slate-100 pt-4">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e65100] shrink-0 mt-1" />
                  <span>Safe spiritual refuge under Lord Krishna’s feet</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e65100] shrink-0 mt-1" />
                  <span>Devotional kirtan &amp; loving sisterhood</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e65100] shrink-0 mt-1" />
                  <span>Guaranteed sacred Vedic final rites</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/work/aarogyavardhan"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#e65100] hover:text-[#003896] transition-colors no-underline group/link"
                >
                  <span>Explore Aarogyavardhan</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Impact Section — Full-Bleed Left Image + Right Editorial Impact Content */}
      <section className="bg-[#f4f8fe] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 5 Cols: Full-Bleed Image Flush to Left Edge (zero left gap) */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-0 overflow-hidden">
            <img
              src="/images/ashram-impact-mothers.jpg?v=2"
              alt="Smiling elderly mothers at Paramhansa Yogananda Matri Seva Ashram"
              className="lg:absolute lg:inset-0 w-full h-full object-cover object-[center_20%]"
            />
            <div className="absolute top-5 left-5">
              <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#0f172a] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm font-sans">
                250+ Mothers Supported
              </span>
            </div>
          </div>

          {/* Right 7 Cols: Impact Heading + Flagship Highlight + 6 Impact Pillars */}
          <div className="lg:col-span-7 py-12 sm:py-14 px-4 sm:px-8 lg:px-12 xl:px-14 flex flex-col justify-center space-y-8">
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Impact
                <span className="block text-[#64748b] font-light">
                  of Matri Seva Ashrams
                </span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-xl m-0 font-sans">
                Transforming abandonment into lifelong dignity, purposeful service, and family love across Vrindavan &amp; Radhakund.
              </p>
            </div>

            {/* Flagship Highlight */}
            <div className="pl-5 border-l-4 border-[#003896] space-y-1.5 py-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#003896] font-sans">
                <Sparkle className="w-4 h-4 text-[#e65100]" />
                <span>Empowered to Serve</span>
              </div>
              <p className="text-sm sm:text-[15px] text-[#0f172a] leading-relaxed m-0 font-sans">
                <strong className="font-bold">Empowered and self-confident elderly women, who were once helpless, now perform acts of selfless service.</strong>{' '}
                They do healing prayers daily for people around the world, read Bhagwad Katha, and during Diwali paint diyas to gift to thousands of women, children, donors, and community members.
              </p>
            </div>

            {/* 6 Boxless Impact Pillars with 1.5px Hover-Expand Lines */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {[
                {
                  icon: HandHeart,
                  title: 'Begging Substantially Reduced',
                  desc: 'Sustained food and medical care across Vrindavan & Radhakund has sharply reduced street begging.',
                  color: 'text-[#003896]',
                  bar: 'from-[#003896] to-[#38bdf8]',
                },
                {
                  icon: Brain,
                  title: 'Holistic Health Improvement',
                  desc: 'Noticeable physical, mental, and emotional upliftment through our daily Active Aging Program.',
                  color: 'text-[#e65100]',
                  bar: 'from-[#e65100] to-[#facc15]',
                },
                {
                  icon: Home,
                  title: 'Hundreds Rescued Off Streets',
                  desc: 'Abandoned elderly women have been rescued and given safe homes, medical attention, love, and care.',
                  color: 'text-[#002878]',
                  bar: 'from-[#002878] to-[#0d4cb5]',
                },
                {
                  icon: SmilePlus,
                  title: 'Rise in Happiness Quotient',
                  desc: 'Widows and abandoned mothers who once felt isolated now experience genuine family joy and belonging.',
                  color: 'text-[#c89317]',
                  bar: 'from-[#c89317] to-[#facc15]',
                },
                {
                  icon: Users,
                  title: 'Happily Reunited With Families',
                  desc: 'Through compassionate mediation, several mothers have been lovingly reconnected with their families.',
                  color: 'text-[#003896]',
                  bar: 'from-[#003896] to-[#38bdf8]',
                },
                {
                  icon: Flame,
                  title: 'Sacred Vedic Funeral Rites',
                  desc: 'Final rites of departed mothers are performed with utmost filial devotion and Vedic reverence.',
                  color: 'text-[#e65100]',
                  bar: 'from-[#e65100] to-[#facc15]',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group space-y-2.5 pt-1">
                    <div className={`h-[1.5px] w-14 rounded-full bg-gradient-to-r ${item.bar} transition-all duration-300 group-hover:w-full`} />
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                      <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed m-0 font-sans">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section — Matching Need & Urgency Editorial Arch + Border-Only Accordion */}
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
                Everything you need to know about our Ashrams and lifelong Matri Seva care.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Anchored Portrait */}
            <div className="lg:col-span-5 bg-[#e65100] border border-[#cf4500]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/ashram-faq-mata.jpg"
                  alt="Elderly Mata in Vrindavan supported by Paramhansa Yogananda Matri Seva Ashram"
                  className="w-full h-full object-cover object-[center_18%]"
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
