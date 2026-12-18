import React, { useState } from 'react';
import { SevaPhotoShowcase } from '../components/SevaPhotoShowcase';
import {
  Stethoscope,
  Ambulance,
  HeartPulse,
  Pill,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  BookOpen,
  Users,
  HandHeart,
  TrendingUp,
  Activity,
  Scale,
  RotateCw,
} from 'lucide-react';

interface AarogyavardhanPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const HEALTHCARE_STATS = [
  {
    number: 'Lakhs+',
    label: 'people helped to date',
    figureColor: 'text-[#003896]',
    barGradient: 'from-[#003896] to-[#38bdf8]',
  },
  {
    number: '1.10L+',
    label: 'surgeries, transplants and hospitalisations',
    figureColor: 'text-[#002878]',
    barGradient: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    number: '3.91L+',
    label: 'OPD consultations',
    figureColor: 'text-[#e65100]',
    barGradient: 'from-[#e65100] to-[#facc15]',
  },
  {
    number: '₹[amount]',
    label: 'spent on care to date',
    figureColor: 'text-[#c89317]',
    barGradient: 'from-[#c89317] to-[#facc15]',
  },
];

const PHOTO_SLIDES = [
  {
    image: '/images/fb-hospital-ward-care.jpg',
    caption: 'Loving bedside seva and round-the-clock care for hospitalized mothers',
  },
  {
    image: '/images/dulal-baba.jpg',
    caption: 'Attentive inpatient hospital care, fulfilling every personal wish like family',
  },
  {
    image: '/images/fb-prasad-thali-sevak.jpg',
    pos: 'object-top',
    caption: 'Bringing comfort, wholesome meals and recovery support to Vrindavan mothers',
  },
  {
    image: '/images/trust_matas/aalo_maa.jpg',
    caption: 'Aalo Maa following life-saving surgical care and hospital recovery',
  },
  {
    image: '/images/fb-opd-eye-exam.jpg',
    caption: 'Complete OPD guidance, hospital admission support and free daily medicines',
  },
  {
    image: '/images/fb-clinic-opd-aid.jpg',
    caption: 'Supporting the health and independence of every mother across our Vrindavan ashrams',
  },
];

const FLIP_MEDICAL_PILLARS = [
  {
    icon: Stethoscope,
    title: 'Healthcare Services at No Cost',
    backText:
      'Free consultations, tests, medicines and surgeries, with 2 fully equipped ambulances and e-rickshaws for safe travel to and from hospital.',
    image: '/images/fb-medical-van.jpg',
    imagePos: 'object-[center_6%]',
  },
  {
    icon: Users,
    title: 'Dedicated Bedside Attendants',
    backText:
      'Our attendants stay with patients before and after surgery, and guide them through the OPD.',
    image: '/images/fb-hospital-attendant.jpg',
    imagePos: 'object-[center_6%]',
  },
  {
    icon: Pill,
    title: 'Free Medicines & Home Delivery',
    backText:
      'Medicines reach the doorstep of those who cannot get to hospital, with physiotherapy to help them regain strength.',
    image: '/images/fb-doorstep-medicine.jpg',
    imagePos: 'object-[center_25%]',
  },
  {
    icon: HeartPulse,
    title: 'Preventive Care & Health Education',
    backText:
      'Check-ups and health education help people stay well and catch problems early.',
    image: '/images/fb-preventive-checkup.jpg',
    imagePos: 'object-[center_8%]',
  },
];

const KEY_INITIATIVES = [
  {
    icon: Ambulance,
    title: 'Emergency services & ambulances',
    desc: '2 ambulances and 11 full-time OPD sevaks care for poor patients who need urgent help. We help with everything from paperwork to admission, so no one is sent back without care.',
  },
  {
    icon: HeartPulse,
    title: '24x7 bedside care',
    desc: 'Everyone admitted under the programme gets care before and after surgery. Our sevaks and doctors nurse them back to health.',
  },
  {
    icon: Stethoscope,
    title: 'Free surgeries with specialised care',
    desc: 'We fund surgeries for those with no means, done in safe, hygienic conditions: 1.10L+ free surgeries to date.',
  },
  {
    icon: Pill,
    title: 'Free medicines & medical supplies',
    desc: 'After consultation or surgery, patients receive everything they need, from prescriptions to medicines and supplies. No one leaves without the care they deserve.',
  },
];

const IMPACT_PILLARS = [
  {
    icon: Stethoscope,
    title: 'Enhanced healthcare accessibility',
    desc: 'Earlier diagnosis and treatment, and better health.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
  {
    icon: HandHeart,
    title: 'Zero financial constraints',
    desc: 'Cost no longer stops anyone from seeing a doctor.',
    color: 'text-[#002878]',
    bar: 'from-[#002878] to-[#0d4cb5]',
  },
  {
    icon: TrendingUp,
    title: 'Increased health quotient',
    desc: 'Of the destitute in and around Vrindavan.',
    color: 'text-[#e65100]',
    bar: 'from-[#e65100] to-[#facc15]',
  },
  {
    icon: ShieldCheck,
    title: 'Greater sense of security',
    desc: 'People know their medical needs will be taken care of.',
    color: 'text-[#002878]',
    bar: 'from-[#002878] to-[#38bdf8]',
  },
  {
    icon: Activity,
    title: 'Preventive care & early detection',
    desc: 'Regular check-ups, immunisations and screenings catch risks early.',
    color: 'text-[#c89317]',
    bar: 'from-[#c89317] to-[#facc15]',
  },
  {
    icon: Scale,
    title: 'Reduced health disparities',
    desc: 'The destitute get the same quality of care as those who can pay.',
    color: 'text-[#003896]',
    bar: 'from-[#003896] to-[#38bdf8]',
  },
];

const ADVANCED_TREATMENTS = [
  'OPD consultations, medical tests and medicine delivery',
  'Hospital stays, surgeries and transplants',
  'Treatment for life-threatening illness such as cancer, heart disease and organ failure',
  'Physiotherapy and health camps',
];

const FAQS = [
  {
    q: 'Who can avail of the benefits of this free medical help?',
    a: 'Every destitute person in and around Vrindavan, of any age, including every mother in Matri Seva.',
  },
  {
    q: 'Is advanced medical care provided?',
    a: 'Yes, including surgeries, transplants and treatment for cancer, heart disease and organ failure.',
  },
  {
    q: 'How do bedside attendants help destitute patients?',
    a: 'Hospitals do not admit a patient without an attendant. Ours stay with patients day and night, before and after surgery, so that no one is refused care.',
  },
  {
    q: 'How can I contribute toward Aarogyavardhan?',
    a: 'Choose Aarogyavardhan on our Donate page to fund medicines, tests, hospital stays or surgeries. All donations are tax-exempt under Section 80G.',
  },
];

export const AarogyavardhanPage: React.FC<AarogyavardhanPageProps> = ({
  onOpenDonate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const toggleFlip = (title: string) => {
    setFlippedCards((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Theme Golden Yellow Banner with Real Medical Checkup Photo */}
      <section className="relative w-full bg-[#facc15] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/aarogyavardhan-hospital-hero.jpg?v=2"
            alt="Trust nurse caring for an elderly mother beside a hospital bed with blood pressure monitor under Aarogyavardhan"
            className="w-full h-full object-cover object-[center_14%] pl-20 xl:pl-24"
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
                  Ensuring free healthcare for all
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-[16px] sm:text-[17px] leading-relaxed font-sans m-0">
                  Aarogyavardhan makes critical medical care free for lakhs of poor and destitute people in and around Vrindavan, saving lives and improving health across the community.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Aarogyavardhan')}
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Sponsor Medical Care (80G)</span>
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#eab308]">
                <img
                  src="/images/aarogyavardhan-hospital-hero.jpg?v=2"
                  alt="Trust nurse caring for an elderly mother beside a hospital bed with blood pressure monitor under Aarogyavardhan"
                  className="w-full h-full object-cover object-[center_14%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Merged Stats + Real Photo Slider Section (Single Viewport Showcase) */}
      <section className="py-8 sm:py-10 lg:min-h-[calc(100dvh-76px)] lg:flex lg:items-center px-4 bg-[#F4F6FA] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto w-full space-y-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 text-center pb-6 border-b border-slate-200/80">
            {HEALTHCARE_STATS.map((stat) => (
              <div key={stat.label} className="group flex flex-col items-center space-y-2 pt-1">
                <div
                  className={`h-[2px] w-14 rounded-full bg-gradient-to-r ${stat.barGradient} transition-all duration-300 group-hover:w-20`}
                />
                <div
                  className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}
                >
                  {stat.number}
                </div>
                <p className="text-[14px] sm:text-[15px] font-medium text-[#0f172a] leading-snug font-sans m-0 max-w-[210px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <SevaPhotoShowcase slides={PHOTO_SLIDES} label="Aarogyavardhan photo" />
        </div>
      </section>

      {/* 3. 4 Gapless Flip Cards — Aarogyavardhan: saving lives with free medical care */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              style={{ fontSize: '24px', color: '#18181b' }}
              className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] font-heading leading-snug m-0"
            >
              Aarogyavardhan: saving lives with free medical care
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            {FLIP_MEDICAL_PILLARS.map((card) => {
              const Icon = card.icon;
              const isFlipped = Boolean(flippedCards[card.title]);
              return (
                <div
                  key={card.title}
                  onClick={() => toggleFlip(card.title)}
                  onMouseEnter={() => setFlippedCards((prev) => ({ ...prev, [card.title]: true }))}
                  onMouseLeave={() => setFlippedCards((prev) => ({ ...prev, [card.title]: false }))}
                  className="group h-[350px] sm:h-[380px] cursor-pointer select-none border-r border-b border-slate-200/80 bg-[#F4F6FA]"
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
                          className="text-[16px] font-normal text-[#18181b] font-heading m-0 leading-snug"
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
                      className="absolute inset-0 bg-[#F4F6FA] p-6 flex flex-col justify-between"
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

                      <div className="flex flex-col items-center text-center space-y-3 my-auto py-1">
                        <Icon className="w-9 h-9 text-[#003896]" strokeWidth={1.5} />
                        <h3
                          style={{ fontWeight: 400 }}
                          className="text-[17px] font-normal text-[#003896] font-heading m-0 leading-snug"
                        >
                          {card.title}
                        </h3>
                        <p className="text-[15.5px] text-slate-600 font-sans leading-relaxed m-0">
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

          <p className="text-center text-[17px] text-[#334155] font-sans max-w-3xl mx-auto leading-relaxed m-0">
            With our team of medical professionals and volunteers, we make sure no one is denied good healthcare because they cannot pay.
          </p>
        </div>
      </section>

      {/* 4. Key Initiatives Under the Medical Program (Theme Navy, Asymmetric Open Split) */}
      <section className="py-14 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
              <h2
                style={{ color: '#ffffff' }}
                className="main-heading !font-normal tracking-[-0.02em] !text-white font-heading leading-[1.18] m-0"
              >
                Key initiatives under the medical program
              </h2>
              <div className="w-14 h-0.5 bg-[#FACC15] rounded-full" />
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDonate('indian', 'Aarogyavardhan')}
                  className="btn-donate !bg-[#FACC15] hover:!bg-[#eab308] !border-[#FACC15] !text-[#003896] text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                >
                  <span>Sponsor Medical Care (80G)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/20">
              {KEY_INITIATIVES.map((init) => {
                const Icon = init.icon;
                return (
                  <div
                    key={init.title}
                    className="py-7 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-7"
                  >
                    <div className="sm:w-60 shrink-0 flex items-start gap-3">
                      <Icon className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" strokeWidth={1.65} />
                      <h3
                        style={{ fontWeight: 400, color: '#ffffff' }}
                        className="text-[19px] font-normal !text-white font-heading m-0 leading-snug"
                      >
                        {init.title}
                      </h3>
                    </div>

                    <p className="flex-1 text-[16px] text-blue-50/90 leading-relaxed font-sans m-0">
                      {init.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Impact Section — Full-Bleed Real Photo + Right 6 Impact Pillars */}
      <section className="bg-[#f4f8fe] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-0 overflow-hidden">
            <img
              src="/images/need-healthcare.jpg"
              alt="Vrindavan mother receiving loving bedside healthcare"
              className="lg:absolute lg:inset-0 w-full h-full object-cover object-[center_20%]"
            />
          </div>

          <div className="lg:col-span-7 py-12 sm:py-14 px-4 sm:px-8 lg:px-12 xl:px-14 flex flex-col justify-center space-y-8">
            <div className="pb-4 border-b border-slate-200/80">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Impact of Aarogyavardhan
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {IMPACT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group space-y-2.5 pt-1">
                    <div
                      className={`h-[1.5px] w-14 rounded-full bg-gradient-to-r ${item.bar} transition-all duration-300 group-hover:w-full`}
                    />
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-5 h-5 shrink-0 ${item.color}`} />
                      <h3 className="text-[17px] font-semibold text-[#0f172a] font-heading m-0">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[15.5px] text-[#475569] leading-relaxed m-0 font-sans">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Who can avail & Advanced Treatments (Yellow #FACC15 Box-Free Editorial Split) */}
      <section className="py-12 sm:py-16 px-4 bg-[#FACC15] text-[#18181b]">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Who can avail of this free medical help?
              </h2>
              <p className="text-[16px] sm:text-[17px] text-[#18181b]/90 leading-relaxed m-0 font-sans">
                Every destitute person in and around Vrindavan: men, women and children of all ages. It is a programme in its own right, and also covers every mother in Matri Seva.
              </p>
            </div>

            <div className="lg:col-span-7 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#18181b]/20 lg:pl-12 space-y-4">
              <h3
                style={{ fontWeight: 400 }}
                className="text-[22px] font-normal text-[#003896] font-heading m-0"
              >
                Yes! Treatments include:
              </h3>
              <ul className="space-y-3 m-0 p-0 list-none">
                {ADVANCED_TREATMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[16px] text-[#18181b] leading-relaxed font-sans"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#003896] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#18181b]/20 max-w-4xl">
            <blockquote
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              className="text-[18px] sm:text-[20px] text-[#0f172a] italic leading-relaxed m-0"
            >
              &ldquo;When people say it&rsquo;s free, I feel they treat only the severe conditions. But be it a big problem or small, they have never turned me away.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* 7. Story of Change — Dulal Baba's Last Wish */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-8">
          <div className="pb-4 border-b border-slate-200">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              Stories of change: Dulal Baba&rsquo;s last wish
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 rounded-3xl overflow-hidden shadow-md bg-slate-100 aspect-[4/3] lg:aspect-square">
              <img
                src="/images/dulal-baba.jpg"
                alt="Dulal Baba cared for by Aarogyavardhan bedside attendants"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[#003896]">
                <BookOpen className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] font-sans">
                  Personal Care Beyond Clinical Treatment
                </span>
              </div>
              <p className="text-[17px] sm:text-[18px] text-[#334155] leading-relaxed m-0 font-sans">
                Dulal Baba of our Gauranagar ashram was in hospital with low blood sugar. When the nurses asked him to take some sugar, he insisted, like a child, on Rajbhog, his favourite sweet. Within half an hour our team had Rajbhog at his bedside. Whenever a mother or baba shares a wish, we fulfil it as though it could be their last.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section — Arch Portrait with Verified Real Photo + Border-Only Accordion */}
      <section className="py-10 sm:py-12 px-4 bg-[#F4F6FA] border-t border-slate-200/70">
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
                  src="/images/fb-eye-surgery-care.jpg"
                  alt="Smiling Vrindavan mother cared for under Aarogyavardhan"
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
