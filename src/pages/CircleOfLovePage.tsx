import React, { useState } from 'react';
import {
  Users,
  ChevronDown,
  BookOpen,
  Video,
  Sparkles,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react';
import { AttitudesOfSevaSection } from '../components/AttitudesOfSevaSection';

interface CircleOfLovePageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const CIRCLE_STATS = [
  {
    number: '3,100+',
    label: 'Mothers to Connect With',
    desc: 'Bringing warmth, dignity and companionship to mothers across Vrindavan.',
    figureColor: 'text-[#003896]',
    dotColor: 'bg-[#003896]',
  },
  {
    number: '15 Min',
    label: 'Weekly Video Calls',
    desc: '15 minutes of your day can be the highlight of their week!',
    figureColor: 'text-[#e65100]',
    dotColor: 'bg-[#e65100]',
  },
  {
    number: '3',
    label: 'Supported Languages',
    desc: 'Bengali, Hindi and English—with coordinators translating whenever needed.',
    figureColor: 'text-[#c89317]',
    dotColor: 'bg-[#c89317]',
  },
  {
    number: '13',
    label: 'Attitudes of Seva',
    desc: 'Inspired by Nayaswami Jyotish’s 13 Seva Principles in monthly satsangs.',
    figureColor: 'text-[#002878]',
    dotColor: 'bg-[#002878]',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    icon: BookOpen,
    color: 'text-[#003896]',
    step: 'Step 01',
    title: 'Fill the registration form',
    desc: 'Tell us a little about yourself at forms.gle/C4suLTQNFETtL9q86.',
    href: 'https://forms.gle/C4suLTQNFETtL9q86',
  },
  {
    icon: Users,
    color: 'text-[#e65100]',
    step: 'Step 02',
    title: 'Get matched with a mother',
    desc: 'Within a week, we match you with a mother we feel you will connect with, and share her name and background.',
  },
  {
    icon: Video,
    color: 'text-[#c89317]',
    step: 'Step 03',
    title: 'Weekly 15-minute video call',
    desc: 'We agree a weekly time slot and share the number of the coordinator who sets up your call.',
  },
  {
    icon: Sparkles,
    color: 'text-[#002878]',
    step: 'Step 04',
    title: 'Monthly seva satsangs',
    desc: 'Every month, all volunteers meet to share the right attitudes of seva, so we all grow through our service.',
  },
];

const VOLUNTEER_QUOTES = [
  {
    quote:
      "The initiative aptly called the 'Circle of Love' allowed me to receive love manifold, and I am ever so grateful for this opportunity.",
    author: 'Sunny Bhasin, Volunteer',
  },
  {
    quote:
      'Circle of Love is a perfect name, because that is exactly how I felt. When I do my calls, I feel surrounded by a Circle of Love.',
    author: 'Pihu Garg, Volunteer',
  },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How do I register?',
    a: (
      <>
        Fill in the form, or contact{' '}
        <strong className="font-bold text-[#0f172a]">Divisha</strong> on{' '}
        <a
          href="tel:+919967970630"
          className="text-[#003896] font-semibold underline hover:text-[#002878]"
        >
          +91 99679 70630
        </a>{' '}
        or{' '}
        <a
          href="mailto:divisha@anandaindia.org"
          className="text-[#003896] font-semibold underline hover:text-[#002878]"
        >
          divisha@anandaindia.org
        </a>
        .
      </>
    ),
  },
  {
    q: 'What is the medium used for calls?',
    a: 'WhatsApp video. Your smile on the screen says more than your voice, and the bond grows deeper with every call.',
  },
  {
    q: 'How often are the calls?',
    a: 'Weekly, on one fixed day. Most volunteers look forward to the call all week, and so do the mothers.',
  },
  {
    q: 'How long are the calls?',
    a: '15 minutes, once a week.',
  },
  {
    q: 'Can we talk to the mothers in Hindi?',
    a: 'We support Bengali, Hindi and English. Most mothers speak Bengali, and our coordinators translate whenever needed.',
  },
  {
    q: 'What is the procedure for joining Circle of Love?',
    a: 'Fill in the form, get matched with a mother within a week, agree a weekly time slot, and join our monthly seva satsangs.',
  },
  {
    q: 'What can we talk about with the mothers?',
    a: 'Anything you like: your day and hers, stories, recipes, bhajans, prayers, affirmations or simple games. Your coordinator helps you break the ice.',
  },
  {
    q: 'Who are the mothers?',
    a: 'All our mothers are above 60. Most come from Bengal, and a few from Bangladesh, Nepal and other states. Many have faced disrespect, abuse and abandonment, yet you will find in them inner joy, iron resilience and unshakable faith.',
  },
  {
    q: 'What if I miss my call?',
    a: 'Tell your coordinator in advance, and we will try to reschedule within the week.',
  },
];

export const CircleOfLovePage: React.FC<CircleOfLovePageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    language: 'Hindi / English',
    availability: '',
  });

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteerSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Modern Luminous Mesh Gradient Background */}
      <section className="relative w-full bg-[#F4F6FA] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 88% 18%, rgba(250, 204, 21, 0.22), transparent 65%), radial-gradient(ellipse 55% 70% at 62% 88%, rgba(0, 56, 150, 0.10), transparent 60%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[56%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, black 0%, black 48%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.24) 88%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, black 0%, black 48%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.24) 88%, transparent 100%)',
          }}
        >
          <img
            src="/images/circle-of-love-hero-clean.jpg"
            alt="Volunteer sharing nourishment and warmth with an elderly Mother at Yogananda Trust"
            className="w-[104%] max-w-none h-full object-cover object-[48%_20%]"
          />
        </div>

        {/* Content Container Aligned to Navigation (Right Column on Desktop) */}
        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#c4b5fd]">
                <img
                  src="/images/circle-of-love-hero-clean.jpg"
                  alt="Volunteer sharing nourishment and warmth with an elderly Mother at Yogananda Trust"
                  className="w-full h-full object-cover object-[48%_18%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Circle of Love
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/90 text-base sm:text-[18px] font-medium leading-relaxed font-sans m-0">
                  15 minutes of your day can be the highlight of their week!
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowVolunteerForm(true);
                      setVolunteerSubmitted(false);
                    }}
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                  >
                    <span>Yes! I Want to Volunteer</span>
                  </button>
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

      {/* Volunteer Registration Modal */}
      {showVolunteerForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="circle-volunteer-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="circle-volunteer-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0f172a] font-heading m-0"
                >
                  Join the Circle of Love
                </h2>
                <p className="text-sm text-[#475569] mt-1 font-sans m-0">
                  15 minutes of your day can be the highlight of a mother&apos;s week.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowVolunteerForm(false)}
                aria-label="Close registration form"
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer bg-transparent border-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {volunteerSubmitted ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-[15px] font-semibold leading-relaxed font-sans m-0">
                    We will get in touch with you once we match you to a mother. Please feel free to call us on 82401 73592 with any questions. So excited to have you on board, and grateful for your seva.
                  </p>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowVolunteerForm(false)}
                    className="px-5 py-2.5 rounded-full bg-[#003896] text-white text-sm font-semibold cursor-pointer border-0"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={volunteerForm.name}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number"
                    value={volunteerForm.phone}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={volunteerForm.language}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, language: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  >
                    <option value="Bengali">Bengali</option>
                    <option value="Hindi">Hindi</option>
                    <option value="English">English</option>
                    <option value="Hindi / English">Hindi / English</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Preferred Weekly Day & Time"
                    value={volunteerForm.availability}
                    onChange={(e) =>
                      setVolunteerForm({ ...volunteerForm, availability: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  />
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="https://forms.gle/C4suLTQNFETtL9q86"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003896] hover:underline"
                  >
                    <span>Or open Google Form</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="submit"
                    className="btn-donate text-sm font-semibold cursor-pointer shadow-md"
                  >
                    <span>Submit Registration</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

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

      {/* 3. What Is Circle of Love & Volunteer Voices */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                What is Circle of Love?
                <span className="block text-[#64748b] font-light">
                  Lighting two candles with a single matchstick
                </span>
              </h2>
              <div className="space-y-4 text-[#475569] text-sm sm:text-[15.5px] leading-relaxed font-sans">
                <p className="m-0">
                  Circle of Love lets anyone, anywhere in the world, befriend one of our mothers through a 15-minute WhatsApp video call once a week. Each call is more than an act of kindness: it is a real exchange of warmth and affection. Volunteers from the USA, Denmark, Singapore and beyond are already part of the circle.
                </p>
                <p className="m-0">
                  Ask her about her day, sing bhajans, read to her, talk about your spiritual practice, hear her stories, and much more.
                </p>
                <p className="m-0">
                  In our mission to spread the light and warmth of the Divine, one person at a time, join us through seva to bring dignity and respect to all our 3,100+ mothers.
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

      {/* 4. Join the Circle of Love in four simple steps */}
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
                We support Bengali, Hindi and English—and our coordinators translate whenever needed.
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
                    {item.href ? (
                      <>
                        Tell us a little about yourself at{' '}
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#003896] font-semibold underline hover:text-[#002878]"
                        >
                          our registration form
                        </a>
                        .
                      </>
                    ) : (
                      item.desc
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Attitudes of Seva (Same E-book Block as the Main Page) */}
      <AttitudesOfSevaSection />

      {/* 6. FAQ Section */}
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
                  src="/images/fb-ashram-smiling.jpg"
                  alt="Circle of Love fellowship at Yogananda Trust"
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
