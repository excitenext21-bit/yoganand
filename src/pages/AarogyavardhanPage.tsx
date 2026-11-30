import React, { useState } from 'react';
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
} from 'lucide-react';

interface AarogyavardhanPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const HEALTHCARE_STATS = [
  {
    number: '1 Lakh+',
    label: 'Free Surgeries Funded',
    desc: 'Safe, hygienic surgeries, implants, and critical hospitalizations at ₹0 cost.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '2 + 11',
    label: 'Ambulances & OPD Sevaks',
    desc: '2 Trust ambulances and 11 full-time OPD sevaks attending urgent cases.',
    figureColor: 'text-[#047857]',
    dotColor: 'bg-[#047857]',
  },
  {
    number: '24x7',
    label: 'Bedside Hospital Care',
    desc: 'Dedicated attendants guiding admissions, pre-op & post-op recovery.',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '₹0',
    label: 'Cost to Destitute Patients',
    desc: 'Free OPD consultations, diagnostics, medicines & home delivery for all.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
];

const SAVING_LIVES_PILLARS = [
  {
    icon: Stethoscope,
    color: 'text-[#003896]',
    bgTint: 'bg-blue-50',
    title: 'Healthcare Services at No Cost',
    desc: 'Free OPD consultations, diagnostic tests, medications, surgeries, transplants, and hospitalizations—plus 2 dedicated ambulances and E-rickshaws for safe transport.',
  },
  {
    icon: Users,
    color: 'text-[#047857]',
    bgTint: 'bg-emerald-50',
    title: 'Dedicated Bedside Attendants',
    desc: 'Without bedside attendants, destitute hospital admission would be impossible. Our attendants guide OPD journeys and stay 24/7 through pre- and post-operative recovery.',
  },
  {
    icon: Pill,
    color: 'text-[#e65100]',
    bgTint: 'bg-orange-50',
    title: 'Free Medicines & Home Delivery',
    desc: 'For elderly patients unable to visit hospitals, we deliver prescribed medicines door-to-door and provide physiotherapy to restore strength and mobility.',
  },
  {
    icon: HeartPulse,
    color: 'text-[#c89317]',
    bgTint: 'bg-amber-50',
    title: 'Preventive Care & Health Education',
    desc: 'Beyond immediate treatment, we emphasize preventive care and health education so conditions are addressed early—promoting lasting wellness.',
  },
];

const KEY_INITIATIVES = [
  {
    icon: Ambulance,
    title: 'Emergency Services & Ambulances',
    accentColor: 'text-[#003896]',
    bgTint: 'bg-blue-50',
    desc: 'The Yogananda Trust operates two dedicated ambulances and 11 full-time OPD sevaks attending to poor patients in need of urgent care. Beneficiaries are assisted from documentation to admission so no one is turned away.',
  },
  {
    icon: HeartPulse,
    title: '24x7 Bedside Care',
    accentColor: 'text-[#047857]',
    bgTint: 'bg-emerald-50',
    desc: 'Pre- and post-operative care is provided to every patient admitted under the program so all physical and medical needs are met—nursed back to health by our sevaks and doctors.',
  },
  {
    icon: Stethoscope,
    title: 'Free Surgeries With Specialised Care',
    accentColor: 'text-[#e65100]',
    bgTint: 'bg-orange-50',
    desc: 'We fund surgeries for those with no means under safe, hygienic conditions. Over 1 lakh free surgeries—including cataract, implants, and critical procedures—have been funded by the Trust to date.',
  },
  {
    icon: Pill,
    title: 'Free Medicines & Medical Supplies',
    accentColor: 'text-[#c89317]',
    bgTint: 'bg-amber-50',
    desc: 'Patients requiring ongoing care post-consultation or surgery receive everything they need—personalized prescriptions, chronic medications, medical supplies, and doorstep delivery.',
  },
];

const ADVANCED_TREATMENTS = [
  'OPD Consultations, Medical Investigations & Home Medicine Delivery',
  'IPD / Full Hospitalisation Support, Surgeries & Transplants',
  'Critical Care for Cancer, Heart Ailments & Organ Failure',
  'Physiotherapy, Mobility Rehabilitation & Community Health Camps',
];

const FAQS = [
  {
    q: 'Who can avail of the benefits of this free medical help?',
    a: 'Free medical treatment is available to all destitute individuals in and around Vrindavan—including men, women, and children of all ages. It is an independent program that also covers all elderly mothers supported under the Matri Seva Program.',
  },
  {
    q: 'Is advanced medical care provided?',
    a: 'Yes. Treatments include OPD consultations, medicine deliveries, diagnostic investigations, IPD/hospitalisation, surgeries and transplants, and treatment for life-threatening diseases like cancer, heart ailments, and organ failure, alongside physiotherapy and health camps.',
  },
  {
    q: 'How do bedside attendants help destitute patients?',
    a: 'Hospitals often do not admit destitute patients without a family attendant. Our dedicated Bedside Care Attendants handle OPD registration, guide patients through tests, and stay with them 24/7 through pre-op, surgery, and recovery.',
  },
  {
    q: 'How can I contribute toward Aarogyavardhan?',
    a: 'Your 80G tax-exempt donation directly funds free OPD consultations, chronic prescriptions, emergency ambulance transport, and life-saving surgeries for destitute patients in Vrindavan.',
  },
];

export const AarogyavardhanPage: React.FC<AarogyavardhanPageProps> = ({
  onOpenDonate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Dual-Wave Healing Mint-Emerald Editorial Banner */}
      <section className="relative w-full bg-[#d1fae5] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Right-Side Photo with Layered Dual-Wave Divider (starts from top) */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none bg-transparent overflow-hidden">
          <img
            src="/images/aarogyavardhan-hero.jpg"
            alt="Smiling elderly mothers healed and cared for under Aarogyavardhan"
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
              fill="#a7f3d0"
            />
            <path
              d="M 0,0 L 140,0 C 195,95 55,185 82,290 C 108,395 165,495 95,600 L 0,600 Z"
              fill="#d1fae5"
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
                  Ensuring Free
                  <br />
                  Healthcare For All
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  Aarogyavardhan is a Free Medical Care program making critical medical help available to lakhs of poor and destitute—saving lives and positively impacting community health across Vrindavan.
                </p>

                <div className="wonder-load-3 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDonate('indian', 'Aarogyavardhan (Free Eye & Hospital Surgeries)')
                    }
                    className="btn-donate !bg-white hover:!bg-slate-50 !border-white !text-[#0f172a] text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Sponsor Medical Care (80G)</span>
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Visual Fallback */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-4 border-[#a7f3d0]">
                <img
                  src="/images/aarogyavardhan-hero.jpg"
                  alt="Smiling elderly mothers healed and cared for under Aarogyavardhan"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Joined Metric Strip */}
      <section className="bg-white py-10 sm:py-12 px-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#047857]/15 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#047857]/15 bg-[#ecfdf5]/40">
            {HEALTHCARE_STATS.map((stat) => (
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
                <div
                  className={`main-heading !font-normal tracking-[-0.02em] leading-[1.15] font-heading ${stat.figureColor}`}
                >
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

      {/* 3. Aarogyavardhan — Saving Lives (4-Card Editorial Grid) */}
      <section className="py-10 sm:py-14 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Aarogyavardhan
                <span className="block text-[#64748b] font-light">
                  saving lives with free medical care
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Ensuring mothers and every destitute person in and around Vrindavan receives consultations, diagnostic tests, medications, and surgeries without financial burden.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAVING_LIVES_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-[#047857]/35 transition-colors space-y-3"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${pillar.bgTint} flex items-center justify-center`}
                  >
                    <Icon className={`w-5 h-5 ${pillar.color}`} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a] font-heading leading-snug m-0">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Key Initiatives Under the Program — Split Editorial Intro + 2x2 Boxless Icon Grid */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 Cols: Editorial Heading, Quote & CTA */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.15] m-0">
                Key Initiatives
                <span className="block text-[#64748b] font-light">
                  under the medical program
                </span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                “Our goal is to brighten the lives of all, offering them the lifeline they truly deserve.”
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenDonate('indian', 'Aarogyavardhan (Free Eye & Hospital Surgeries)')
                  }
                  className="btn-donate text-sm font-semibold cursor-pointer shadow-md"
                >
                  <span>Sponsor Medical Care (80G)</span>
                </button>
              </div>
            </div>

            {/* Right 7 Cols: 2x2 Boxless Grid Using Existing Icon Style */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {KEY_INITIATIVES.map((init) => {
                const Icon = init.icon;
                return (
                  <div key={init.title} className="space-y-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${init.bgTint} flex items-center justify-center`}
                    >
                      <Icon className={`w-5 h-5 ${init.accentColor}`} strokeWidth={1.6} />
                    </div>
                    <h3 className="text-base font-bold text-[#0f172a] font-heading leading-snug m-0">
                      {init.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                      {init.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Impact Section — Full-Bleed Left Image + Right 6 Impact Pillars */}
      <section className="bg-[#f4f8fe] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 5 Cols: Full-Bleed Image Flush to Left Edge */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-0 overflow-hidden">
            <img
              src="/images/aarogyavardhan-impact.jpg"
              alt="Aarogyavardhan doctor and nurse examining an elderly mother in Vrindavan"
              className="lg:absolute lg:inset-0 w-full h-full object-cover object-[center_20%]"
            />
            <div className="absolute top-5 left-5">
              <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#0f172a] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm font-sans">
                1 Lakh+ Free Surgeries Funded
              </span>
            </div>
          </div>

          {/* Right 7 Cols: Impact Heading + Quote Highlight + 6 Impact Pillars */}
          <div className="lg:col-span-7 py-12 sm:py-14 px-4 sm:px-8 lg:px-12 xl:px-14 flex flex-col justify-center space-y-8">
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Impact
                <span className="block text-[#64748b] font-light">
                  of Aarogyavardhan
                </span>
              </h2>
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-xl m-0 font-sans">
                Breaking down financial and social barriers so every destitute person in Vrindavan receives dignified, life-saving healthcare.
              </p>
            </div>

            {/* Flagship Testimonial Quote */}
            <div className="pl-5 border-l-4 border-[#047857] space-y-1.5 py-1">
              <blockquote
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                className="text-sm sm:text-base text-[#0f172a] italic leading-relaxed m-0"
              >
                &ldquo;When people say it’s free, I feel they treat only the mild conditions. But be a big problem or small, the Trust has never turned me away.&rdquo;
              </blockquote>
            </div>

            {/* 6 Boxless Impact Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {[
                {
                  icon: Stethoscope,
                  title: 'Enhanced Healthcare Accessibility',
                  desc: 'Breaking down barriers that previously prevented the destitute from receiving care—leading to earlier diagnosis and better health outcomes.',
                  color: 'text-[#003896]',
                  bar: 'from-[#003896] to-[#38bdf8]',
                },
                {
                  icon: HandHeart,
                  title: 'Zero Financial Constraints',
                  desc: 'By offering completely free healthcare services, financial constraints no longer hinder needy individuals from seeking medical attention.',
                  color: 'text-[#047857]',
                  bar: 'from-[#047857] to-[#34d399]',
                },
                {
                  icon: TrendingUp,
                  title: 'Increased Health Quotient',
                  desc: 'Measurable rise in the overall physical health and well-being of all destitute elderly and poor residents in and around Vrindavan.',
                  color: 'text-[#e65100]',
                  bar: 'from-[#e65100] to-[#facc15]',
                },
                {
                  icon: ShieldCheck,
                  title: 'Greater Sense of Security',
                  desc: 'Underprivileged mothers and elders live with peace of mind knowing their medical, surgical, and hospital needs will always be cared for.',
                  color: 'text-[#002878]',
                  bar: 'from-[#002878] to-[#0d4cb5]',
                },
                {
                  icon: Activity,
                  title: 'Preventive Care & Early Detection',
                  desc: 'Regular health check-ups, immunizations, and screenings detect risks early—reducing preventable diseases and saving lives.',
                  color: 'text-[#c89317]',
                  bar: 'from-[#c89317] to-[#facc15]',
                },
                {
                  icon: Scale,
                  title: 'Reduced Health Disparities',
                  desc: 'Destitute individuals receive the same quality healthcare as privileged counterparts, building a fairer, healthier society.',
                  color: 'text-[#047857]',
                  bar: 'from-[#047857] to-[#34d399]',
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

      {/* 6. Eligibility & Advanced Treatments */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#003896] font-sans">
                <ShieldCheck className="w-4 h-4" />
                <span>Open to All Destitute</span>
              </div>
              <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                Who can avail of this free medical help?
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Free medical treatment is provided to all destitute individuals in and around Vrindavan—including men, women, and children of all ages. It operates as an independent program that also includes all mothers supported under the Matri Seva Program.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#003896] font-sans">
                  <Stethoscope className="w-4 h-4" />
                  <span>Is advanced medical care provided?</span>
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                  Yes! Treatments include:
                </h3>
              </div>
              <div className="space-y-3.5 pt-1">
                {ADVANCED_TREATMENTS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#334155] font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Story of Change — Dulal Baba's Last Wish */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Stories of Change
                <span className="block text-[#64748b] font-light">
                  The story of Dulal Baba — his last wish
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Whenever a mother or baba shares a wish, we fulfill it like family—with love and personal attention beyond clinical care.
              </p>
            </div>
          </div>

          <div className="bg-[#fbfaf8] rounded-3xl overflow-hidden border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 relative min-h-[300px] lg:min-h-0 bg-slate-100">
              <img
                src="/images/dulal-baba.jpg"
                alt="Dulal Baba cared for by Aarogyavardhan bedside attendants"
                className="lg:absolute lg:inset-0 w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <div className="lg:col-span-8 p-7 sm:p-10 space-y-4">
              <div className="flex items-center gap-2 text-[#003896]">
                <BookOpen className="w-4 h-4 shrink-0" />
                <h3 className="text-xl font-bold text-[#0f172a] font-heading m-0">
                  “The Story of Dulal Baba — His Last Wish”
                </h3>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Dulal Baba of Gauranagar Baba’s ashram was admitted to the hospital with low blood sugar. When the nurses asked him to take sugar, Baba gently refused like a child and insisted on eating only Rajbhog. Hospital rules did not allow outside sweets, so the nurses informed our Bedside Care Attendant, who immediately called our office.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Within half an hour, Rajbhog was arranged and brought to Baba’s bedside. Seeing Dulal Baba smile and eat with such joy touched even the hospital staff—who remarked that while hospitals can only give medicines and injections, the Yogananda Trust gives complete personal, family-like care. Dulal Baba passed away two weeks later, and we remain forever grateful that we could fulfill his last wish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section — Matching Matri Seva Ashram Editorial Arch + Border-Only Accordion */}
      <section className="py-10 sm:py-12 px-4 bg-white border-t border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 mb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                FAQs
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Everything you need to know about our free healthcare &amp; surgical care program.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Anchored Portrait */}
            <div className="lg:col-span-5 bg-[#047857] border border-[#065f46]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/aarogyavardhan.jpg"
                  alt="Aarogyavardhan free medical care in Vrindavan"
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
