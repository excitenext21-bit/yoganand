import React, { useState } from 'react';
import {
  Calendar,
  Users,
  ChevronDown,
  BookOpen,
  Video,
  Clock,
  Languages,
  Sparkles,
} from 'lucide-react';

interface HeartOfSevaPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const CIRCLE_STATS = [
  {
    number: '3,100+',
    label: 'Mothers to Connect With',
    desc: 'Bringing generational warmth and family companionship to Vrindavan’s mothers.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '15 Min',
    label: 'Weekly Video Calls',
    desc: 'Just 15 minutes once a week on WhatsApp video brightens a mother’s entire week.',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '3',
    label: 'Supported Languages',
    desc: 'Bengali, Hindi & English—with coordinators helping bridge any language gap.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
  {
    number: '13',
    label: 'Attitudes of Seva',
    desc: 'Guided by Nayaswami Jyotish’s Heart of Seva affirmations and prayers.',
    figureColor: 'text-[#002878]',
    dotColor: 'bg-[#002878]',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    icon: BookOpen,
    color: 'text-[#003896]',
    step: 'Step 01',
    title: 'Fill the Registration Form',
    desc: 'Share a few details about yourself and your availability through our quick online Circle of Love volunteer form.',
  },
  {
    icon: Users,
    color: 'text-[#e65100]',
    step: 'Step 02',
    title: 'Get Matched With a Mother',
    desc: 'Within a week, we match you with a mother who best connects with you and share her name, background, and coordinator contact.',
  },
  {
    icon: Video,
    color: 'text-[#c89317]',
    step: 'Step 03',
    title: 'Weekly 15-Min Video Call',
    desc: 'Connect once a week via WhatsApp Video—talk about your day, share stories, sing bhajans, or simply listen with love.',
  },
  {
    icon: Sparkles,
    color: 'text-[#002878]',
    step: 'Step 04',
    title: 'Monthly Seva Satsangs',
    desc: 'Join monthly volunteer Satsangs to explore the Attitudes of Seva and deepen your spiritual joy through selfless service.',
  },
];

const VOLUNTEER_QUOTES = [
  {
    quote:
      'The initiative aptly called the ‘Circle of Love’ allowed me to receive love manifold, and I am ever so grateful for getting this opportunity.',
    author: 'Sunny Bhasin, Volunteer',
  },
  {
    quote:
      'Circle of Love is a perfect name because that is exactly how I felt when I went there; when I do my calls, I feel surrounded by a Circle of Love.',
    author: 'Pihu Garg, Volunteer',
  },
];

const FAQS = [
  {
    q: 'How do I register?',
    a: 'If you want to join Circle of Love and learn how it works, fill out our volunteer registration form or reach out through our Contact page—our team will guide you within a week.',
  },
  {
    q: 'What is the medium used for calls?',
    a: 'You speak with our “Maas” over WhatsApp Video Calls. Your smile beaming through the phone screen is far more powerful than voice alone—deepening the connection and strengthening the bond.',
  },
  {
    q: 'How often are the calls?',
    a: 'The calls are weekly. Speaking with a mother on one designated day leaves both you and our mothers feeling rejuvenated and uplifted for the entire week.',
  },
  {
    q: 'How long are the calls?',
    a: 'Just 15 minutes once a week—15 minutes of your day can be the highlight of their week!',
  },
  {
    q: 'Can we talk to the mothers in Hindi?',
    a: 'Our program currently supports Bengali, Hindi, and English. Our mothers majorly speak Bengali, and if you are matched with a mother who speaks a different language, our coordinators act as translators.',
  },
  {
    q: 'What is the procedure for joining Circle of Love?',
    a: 'Fill out the registration form, get matched with a mother within a week, decide a weekly 15-minute time slot with your assigned coordinator, and participate in monthly Seva Satsangs.',
  },
  {
    q: 'What can we talk about with the mothers?',
    a: 'Conversations are warm and informal—talk about your day and hers, share stories or recipes, sing bhajans, pray together, practice affirmations, or play simple virtual games with your coordinator’s help.',
  },
  {
    q: 'What if I miss my call?',
    a: 'Simply inform your coordinator in advance, and we will gladly reschedule for another suitable time during the week.',
  },
];

export const HeartOfSevaPage: React.FC<HeartOfSevaPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Left Full-Bleed Circle of Love Photo + Right Double-Arch Cusp Color Panel */}
      <section className="relative w-full bg-[#ddd6fe] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        {/* Desktop Left-Side Photo (completely clean, no overlay mark on image) */}
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[52%] pointer-events-none overflow-hidden">
          <img
            src="/images/circle-of-love-hero.jpg"
            alt="Volunteer sharing nourishment and warmth with an elderly Mata at Yogananda Trust"
            className="w-full h-full object-cover object-[center_18%]"
          />

          {/* Double-Arch Cusp Divider on Right Edge of Photo */}
          <svg
            viewBox="0 0 120 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full w-[110px] xl:w-[130px] block"
          >
            <path
              d="M 120,0 L 0,0 C 95,35 95,215 0,250 C 95,285 95,465 0,500 L 120,500 Z"
              fill="#ddd6fe"
            />
          </svg>
        </div>

        {/* Content Container Aligned to Navigation (Right Column on Desktop) */}
        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Mobile / Tablet Image */}
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#c4b5fd]">
                <img
                  src="/images/circle-of-love-hero.jpg"
                  alt="Volunteer sharing nourishment and warmth with an elderly Mata at Yogananda Trust"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>

              {/* Empty Left Spacer on Desktop to Align Copy to Right Half */}
              <div className="hidden lg:block lg:col-span-6" />

              {/* Right Column: Headline, Copy & CTAs */}
              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Circle of Love &amp;
                  <span className="block text-[#003896]">Heart of Seva</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  15 minutes of your day can be the highlight of their week! Connect with elderly mothers across Vrindavan through weekly WhatsApp video calls, loving fellowship, and daily healing prayers.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
                  <a
                    href="https://forms.gle/C4suLTQNFETtL9q86"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md no-underline"
                  >
                    <span>Yes! I Want to Volunteer</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Circle of Love (Devotional Fellowship)')}
                    className="btn-brand-outline !bg-white text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <span>Sponsor Companion Care (80G)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Joined Metric Strip */}
      <section className="bg-white py-10 sm:py-12 px-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#f4f8fe]/60">
            {CIRCLE_STATS.map((stat) => (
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

      {/* 3. What Is Circle of Love & The Vision */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                What is Circle of Love?
                <span className="block text-[#64748b] font-light">
                  lighting two candles with a single matchstick
                </span>
              </h2>
              <div className="space-y-4 text-[#475569] text-sm sm:text-[15px] leading-relaxed font-sans">
                <p className="m-0">
                  Circle of Love is an inspiring online volunteering program connecting you with elderly mothers in 15-minute WhatsApp video calls—bridging generations and bringing smiles to mothers who may otherwise feel isolated or lonely.
                </p>
                <p className="m-0">
                  In our mission to spread the light and warmth of the Divine, one person at a time, the Circle of Love lights two candles with a single matchstick. Through selfless seva, join us to restore dignity and respect for all 3,100+ mothers.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {VOLUNTEER_QUOTES.map((q) => (
                <div
                  key={q.author}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 border-l-4 border-l-[#003896] space-y-2.5"
                >
                  <blockquote
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-sm sm:text-[15px] text-[#0f172a] italic leading-relaxed m-0"
                  >
                    &ldquo;{q.quote}&rdquo;
                  </blockquote>
                  <div className="text-xs font-bold text-[#003896] font-heading">
                    — {q.author}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. How Circle of Love Works — 4-Column Joined Architectural Grid */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Join the Circle of Love
                <span className="block text-[#64748b] font-light">
                  in four simple steps
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Whether you speak Bengali, Hindi, or English, our coordinators match you and support every weekly conversation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#003896]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#003896]/15 bg-[#fbfaf8]/80">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="px-6 py-8 sm:px-7 sm:py-10 flex flex-col items-center text-center hover:bg-white transition-colors duration-200"
                >
                  <Icon className={`w-7 h-7 ${item.color}`} strokeWidth={1.5} />
                  <span className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] font-sans ${item.color}`}>
                    {item.step}
                  </span>
                  <h3 className="mt-2 mb-2.5 text-sm font-bold text-[#0f172a] font-heading leading-snug">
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

      {/* 5. Attitudes of Seva & In-Person Pilgrimage */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
        <div className="site-container space-y-12">
          {/* Attitudes of Seva Guidebook Callout + On-Page Video Player (No YouTube) */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-blue-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Attitudes of Seva
                <span className="block text-[#64748b] font-light">
                  inspired by Nayaswami Jyotish’s 13 Seva Principles
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed m-0 font-sans">
                Discover the transformative power of the ‘Heart of Seva’ handbook compiled by the Paramhansa Yogananda Trust. Each principle comes with a potent affirmation and prayer—helping volunteers bring the joy and fulfillment of selfless service into daily life.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onOpenDonate('indian', 'Circle of Love (Devotional Fellowship)')}
                  className="btn-donate text-xs sm:text-sm font-semibold cursor-pointer shadow-md"
                >
                  <span>Support Circle of Love (80G)</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-md">
                <iframe
                  src="https://www.youtube.com/embed/ZSjAzoad37c?start=788&rel=0"
                  title="Attitudes of Seva — Nayaswami Jyotish's 13 Seva Principles"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>

          {/* In-Person Seva Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 border-b border-slate-200/80">
              <div className="lg:col-span-6">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  In-person seva
                  <span className="block text-[#64748b] font-light">
                    serve with your own hands in Vrindavan
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-6 lg:flex lg:justify-end">
                <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                  Devotees and well-wishers from all over the world travel to Vrindavan to serve the mothers directly.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
                <Calendar className="w-7 h-7 text-[#003896]" strokeWidth={1.6} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Annapurna Kitchen Seva
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Join our kitchen team at 6:30 AM to chop fresh vegetables, roll rotis, and lovingly serve steaming hot meals to the resident mothers.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
                <Languages className="w-7 h-7 text-[#e65100]" strokeWidth={1.6} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Doorstep Ration Delivery
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Accompany our field seva vans into humble alleys of Vrindavan and Radhakund to deliver grocery kits directly into the hands of elderly mothers.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
                <Clock className="w-7 h-7 text-[#c89317]" strokeWidth={1.6} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Medical Camp Assistance
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Doctors, nurses, and volunteers help organize eye screenings, blood pressure checks, and comfort post-surgery patients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section — All 8 Circle of Love Q&As */}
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
                Everything you need to know about volunteering with Circle of Love.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 bg-[#003896] border border-[#002878]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/circle-of-love.jpg"
                  alt="Circle of Love fellowship at Yogananda Trust"
                  className="w-full h-full object-cover object-center"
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
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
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
