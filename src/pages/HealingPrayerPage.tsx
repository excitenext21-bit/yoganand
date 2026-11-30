import React, { useState } from 'react';
import { Send, CheckCircle, Sparkles, Sun, Moon, Users } from 'lucide-react';

interface HealingPrayerPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

export const HealingPrayerPage: React.FC<HealingPrayerPageProps> = ({ onOpenDonate }) => {
  const [prayerName, setPrayerName] = useState('');
  const [prayerIntention, setPrayerIntention] = useState('');
  const [prayerEmail, setPrayerEmail] = useState('');
  const [prayerSubmitted, setPrayerSubmitted] = useState(false);

  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPrayerSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Matching Circle of Love Double-Arch Cusp Layout in Soft Rose Blush (#ffe4e6) */}
      <section className="relative w-full bg-[#ffe4e6] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[52%] pointer-events-none overflow-hidden">
          <img
            src="/images/healing-prayer-hero.jpg"
            alt="Joyful elderly Mata raising her hands in prayer and blessing"
            className="w-full h-full object-cover object-[65%_18%]"
          />
          <svg
            viewBox="0 0 120 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full w-[110px] xl:w-[130px] block"
          >
            <path
              d="M 120,0 L 0,0 C 95,35 95,215 0,250 C 95,285 95,465 0,500 L 120,500 Z"
              fill="#ffe4e6"
            />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fecdd3]">
                <img
                  src="/images/healing-prayer-hero.jpg"
                  alt="Joyful elderly Mata raising her hands in prayer and blessing"
                  className="w-full h-full object-cover object-[65%_18%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Our Healing Prayer
                  <span className="block text-[#be123c]">Community</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                  45 mothers and 26 staff members do healing prayers twice every day—morning and evening—for the welfare and well-being of society using the Scientific Healing Prayer Technique taught by Paramhansa Yogananda.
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

      {/* 2. Healing Prayer Community Narrative + Paramhansa Yogananda Quote */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-b border-slate-200/70">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#be123c] font-sans">
                <Users className="w-4 h-4" />
                <span>45 Mothers &amp; 26 Staff Praying Twice Daily</span>
              </div>
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                A mother’s prayer
                <span className="block text-[#64748b] font-light">
                  never goes unanswered
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed m-0 font-sans">
                Our Mothers have been trained in the Scientific Healing Prayer Technique taught by Paramhansa Yogananda, and now 45 mothers pray actively every morning and evening for the welfare and well-being of society. People request prayers from all around the world—send in your Healing Prayer requests for yourself, your family, and friends and see the miracles happen.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 border-l-4 border-l-[#be123c] space-y-3">
              <blockquote
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                className="text-lg sm:text-xl text-[#0f172a] italic leading-relaxed m-0"
              >
                &ldquo;The channel is blessed by what flows through it.&rdquo;
              </blockquote>
              <div className="text-xs font-bold text-[#be123c] font-heading">
                — Paramhansa Yogananda
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <Sun className="w-7 h-7 text-[#e65100]" strokeWidth={1.6} />
              <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                Morning Mangala Aarti
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Begins at dawn with Gayatri Mantra, Energization Exercises, and healing vibrations sent to everyone in our prayer list.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <Moon className="w-7 h-7 text-[#003896]" strokeWidth={1.6} />
              <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                Evening Maha-Mantra &amp; Sandhya Aarti
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Mothers chant Maha-Mrityunjaya and Hare Krishna Kirtan with deep devotion for the physical and emotional healing of loved ones.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <Sparkles className="w-7 h-7 text-[#c89317]" strokeWidth={1.6} />
              <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                100% Free Worldwide Service
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                Offered with pure love and zero charge—your family’s prayer requests are placed directly at our Vrindavan ashram altar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Healing Prayer Request Form */}
      <section id="prayer-form" className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="bg-gradient-to-br from-blue-900 via-[#002878] to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-8 max-w-3xl mx-auto">
            <div className="text-center space-y-2">
              <h2 className="!text-[24px] font-normal tracking-[-0.015em] text-white font-heading leading-snug m-0">
                Request For Healing Prayer
              </h2>
              <p className="text-blue-100 text-xs sm:text-sm max-w-xl mx-auto">
                Every morning and evening, 45 resident Matajis and 26 staff members gather in our ashram prayer sanctuary to chant for souls in need. Offered completely free of charge.
              </p>
            </div>

            {prayerSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-900/60 border border-emerald-400 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-300 mx-auto" />
                <h3 className="text-xl font-bold text-white">Prayer Request Received with Reverence</h3>
                <p className="text-xs sm:text-sm text-emerald-100">
                  The name <strong>"{prayerName}"</strong> has been added to our Vrindavan ashram altar and will be included in today’s morning &amp; evening healing prayer circle.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPrayerSubmitted(false);
                    setPrayerName('');
                    setPrayerIntention('');
                  }}
                  className="mt-3 text-xs text-amber-300 underline font-semibold cursor-pointer"
                >
                  Submit Another Prayer Request
                </button>
              </div>
            ) : (
              <form onSubmit={handlePrayerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-blue-200 mb-1">
                      Beneficiary / Individual Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra Sharma"
                      value={prayerName}
                      onChange={(e) => setPrayerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder-blue-300/60 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-blue-200 mb-1">
                      Your Email (for prayer confirmation) *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. yourname@gmail.com"
                      value={prayerEmail}
                      onChange={(e) => setPrayerEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder-blue-300/60 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-blue-200 mb-1">
                    Prayer Intention / Health Concern *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="e.g. Prayers for speedy recovery after cardiac surgery and peace of mind..."
                    value={prayerIntention}
                    onChange={(e) => setPrayerIntention(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm placeholder-blue-300/60 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Free Healing Prayer Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
