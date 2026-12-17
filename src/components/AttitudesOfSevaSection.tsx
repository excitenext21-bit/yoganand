import React, { useState } from 'react';
import { BookOpen, PlayCircle, CheckCircle2, X } from 'lucide-react';

export const AttitudesOfSevaSection: React.FC = () => {
  const [showEbookForm, setShowEbookForm] = useState(false);
  const [ebookSubmitted, setEbookSubmitted] = useState(false);
  const [ebookForm, setEbookForm] = useState({ name: '', email: '' });

  const handleEbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEbookSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
      <div className="site-container">
        <div className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-blue-100/90 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              Attitudes of Seva, inspired by Nayaswami Jyotish&apos;s 13 Seva Principles
            </h2>

            <p className="text-sm sm:text-[15.5px] text-[#475569] leading-relaxed font-sans m-0">
              The Heart of Seva booklet, compiled by the Paramhansa Yogananda Public Charitable Trust, is an inspiring guide to the spirit of selfless service. It draws on Nayaswami Jyotish&apos;s 13 Seva Principles and shows how to bring them into daily life. Each principle comes with an affirmation to nurture love, compassion and selflessness.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setShowEbookForm(true);
                  setEbookSubmitted(false);
                }}
                className="btn-donate text-xs sm:text-sm font-semibold cursor-pointer shadow-md"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                <span>Download the Free E-book</span>
              </button>

              <a
                href="https://www.youtube.com/watch?v=ZSjAzoad37c"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-outline !bg-white text-xs sm:text-sm font-semibold no-underline inline-flex items-center gap-2"
              >
                <PlayCircle className="w-4 h-4 text-[#003896]" />
                <span>Watch Our Heart of Seva Satsangs</span>
              </a>
            </div>

            {showEbookForm && (
              <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-[#F4F6FA] border border-blue-100 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0f172a] font-heading m-0">
                    Get the Heart of Seva Free E-book
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowEbookForm(false)}
                    aria-label="Close e-book form"
                    className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer bg-transparent border-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {ebookSubmitted ? (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-sm font-semibold font-sans m-0">
                      Thank you! The Heart of Seva e-book has been sent to your email address.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEbookSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={ebookForm.name}
                        onChange={(e) => setEbookForm({ ...ebookForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your Email Address"
                        value={ebookForm.email}
                        onChange={(e) => setEbookForm({ ...ebookForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#003896] hover:bg-[#002878] text-white text-xs sm:text-sm font-bold font-sans transition-colors cursor-pointer border-0"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Send Free E-book</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-md">
              <iframe
                src="https://www.youtube.com/embed/ZSjAzoad37c?start=788&rel=0"
                title="Heart of Seva Satsangs — Nayaswami Jyotish's 13 Seva Principles"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
