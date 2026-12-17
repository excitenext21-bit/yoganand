import React, { useState } from 'react';
import { Send, CheckCircle, Sparkles, Clock, Globe } from 'lucide-react';

interface HealingPrayerPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const PRAYER_PILLARS = [
  {
    icon: Sparkles,
    color: 'text-[#e65100]',
    title: "Trained in Yogananda's technique",
    desc: 'Our mothers have been trained in the Scientific Healing Prayer Technique taught by Paramhansa Yogananda.',
  },
  {
    icon: Clock,
    color: 'text-[#003896]',
    title: 'Twice every day',
    desc: 'Morning and evening, they pray for the welfare and well-being of society.',
  },
  {
    icon: Globe,
    color: 'text-[#c89317]',
    title: '100% free worldwide service',
    desc: "People from all over the world send requests, knowing that a mother's prayer never goes unanswered.",
  },
];

export const HealingPrayerPage: React.FC<HealingPrayerPageProps> = ({ onOpenDonate }) => {
  const [prayerSubmitted, setPrayerSubmitted] = useState(false);
  const [prayerName, setPrayerName] = useState('');
  const [prayerEmail, setPrayerEmail] = useState('');
  const [prayerIntention, setPrayerIntention] = useState('');

  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPrayerSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Modern Luminous Pearl-Rose Atmospheric Glow Background */}
      <section className="relative w-full bg-[#fbf8f9] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 88% 20%, rgba(250, 204, 21, 0.20), transparent 65%), radial-gradient(ellipse 55% 65% at 62% 85%, rgba(190, 18, 60, 0.09), transparent 60%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[56%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, black 0%, black 42%, rgba(0,0,0,0.68) 64%, rgba(0,0,0,0.20) 78%, transparent 86%)',
            WebkitMaskImage:
              'linear-gradient(to right, black 0%, black 42%, rgba(0,0,0,0.68) 64%, rgba(0,0,0,0.20) 78%, transparent 86%)',
          }}
        >
          <img
            src="/images/healing-prayer-hero.jpg"
            alt="Joyful elderly Mother raising her hands in prayer and blessing"
            className="w-[118%] max-w-none h-full object-cover object-[65%_18%] -translate-x-[25%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fecdd3]">
                <img
                  src="/images/healing-prayer-hero.jpg"
                  alt="Joyful elderly Mother raising her hands in prayer and blessing"
                  className="w-full h-full object-cover object-[65%_18%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Our healing prayer
                  <span className="block text-[#be123c]">community</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[16px] leading-relaxed font-sans m-0">
                  45 mothers and 26 staff members offer healing prayers twice every day, morning and evening.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
                  <a
                    href="#prayer-form"
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md no-underline"
                  >
                    <span>Request Healing Prayer (Free)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', 'Matri Seva Ashram (Shelter & Care)')}
                    className="btn-brand-outline !bg-white text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <span>Support Ashram Mothers</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. A Mother's Prayer Never Goes Unanswered */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-b border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                A mother&apos;s prayer
                <span className="block text-[#64748b] font-light">
                  never goes unanswered
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 border-l-4 border-l-[#003896] space-y-3">
              <blockquote
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                className="text-lg sm:text-xl text-[#0f172a] italic leading-relaxed m-0"
              >
                &ldquo;The channel is blessed by what flows through it.&rdquo;
              </blockquote>
              <div className="text-xs font-bold text-[#003896] font-heading">
                — Paramhansa Yogananda
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRAYER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-3"
                >
                  <Icon className={`w-7 h-7 ${pillar.color}`} strokeWidth={1.6} />
                  <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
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

      {/* 3. Interactive Healing Prayer Request Form — Clean Editorial Two-Column Layout */}
      <section id="prayer-form" className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="bg-[#F4F6FA] rounded-3xl p-7 sm:p-10 lg:p-12 border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Narrative & Assurance */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  Request for healing prayer
                </h2>
                <p className="text-sm sm:text-[16px] text-[#475569] leading-relaxed font-sans m-0">
                  Send in your request for yourself, your family and your friends.
                </p>
              </div>

              <div className="border-l-2 border-[#003896] pl-4 space-y-1.5">
                <p className="text-sm text-[#334155] leading-relaxed font-sans m-0">
                  Our mothers pray twice every day—morning and evening—for one full month at our Vrindavan ashram, completely free of charge.
                </p>
                <p className="text-xs font-semibold text-[#003896] font-sans m-0">
                  Prayer helpline: 74091 00281 · triptipandey@yoganandatrust.org
                </p>
              </div>
            </div>

            {/* Right Column: Theme Blue Form Card */}
            <div className="lg:col-span-7 bg-[#003896] text-white rounded-2xl p-6 sm:p-8 border border-[#002878] shadow-md">
              {prayerSubmitted ? (
                <div className="p-6 rounded-2xl bg-white/10 border border-white/25 text-center space-y-4">
                  <CheckCircle className="w-10 h-10 text-[#facc15] mx-auto" />
                  <p className="text-sm sm:text-[15.5px] text-white leading-relaxed font-semibold font-sans m-0">
                    Thank you for sharing your healing prayer request. Rest assured, our mothers will pray for you twice every day for one month. If you need further prayers, please let us know on 74091 00281.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPrayerSubmitted(false);
                      setPrayerName('');
                      setPrayerEmail('');
                      setPrayerIntention('');
                    }}
                    className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-xs sm:text-sm font-bold cursor-pointer border-0 transition-colors"
                  >
                    Submit Another Prayer Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handlePrayerSubmit}
                  data-recipient="triptipandey@yoganandatrust.org"
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-blue-100 mb-1.5 font-sans">
                        Name of the person needing prayer *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Chandra Sharma"
                        value={prayerName}
                        onChange={(e) => setPrayerName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-sm placeholder-blue-200/75 font-sans focus:outline-none focus:bg-white/15 focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/25 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-blue-100 mb-1.5 font-sans">
                        Your email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. yourname@gmail.com"
                        value={prayerEmail}
                        onChange={(e) => setPrayerEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-sm placeholder-blue-200/75 font-sans focus:outline-none focus:bg-white/15 focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-blue-100 mb-1.5 font-sans">
                      Prayer request *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share your prayer request for yourself, your family, or friends..."
                      value={prayerIntention}
                      onChange={(e) => setPrayerIntention(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-sm placeholder-blue-200/75 font-sans focus:outline-none focus:bg-white/15 focus:border-[#facc15] focus:ring-2 focus:ring-[#facc15]/25 transition-all"
                    />
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      className="btn-donate text-sm font-semibold shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Free Healing Prayer Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
