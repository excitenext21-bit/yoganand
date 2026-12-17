import React, { useState } from 'react';
import {
  Calendar,
  Heart,
  MapPin,
  ChevronDown,
  Sparkles,
  Home,
  Stethoscope,
  PawPrint,
  CheckCircle2,
  X,
} from 'lucide-react';

interface InPersonSevaPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

const IN_PERSON_ACTIVITIES = [
  {
    icon: Home,
    color: 'text-[#003896]',
    badgeBg: 'bg-blue-50 text-[#003896]',
    image: '/images/inperson-1-home-visit.jpg',
    pos: 'object-[center_18%]',
    title: 'Serve mothers in their homes',
    desc: 'Be welcomed into their homes and their hearts.',
  },
  {
    icon: Sparkles,
    color: 'text-[#e65100]',
    badgeBg: 'bg-amber-50 text-[#b45309]',
    image: '/images/inperson-2-clean-care.jpg',
    pos: 'object-[center_18%]',
    title: 'Clean homes for infirm mothers',
    desc: 'Help clean the homes of mothers who are physically unable to do it themselves.',
  },
  {
    icon: Stethoscope,
    color: 'text-[#002878]',
    badgeBg: 'bg-sky-50 text-[#003896]',
    image: '/images/inperson-3-hospital.jpg',
    pos: 'object-[center_20%]',
    title: 'Hospital visits',
    desc: 'See how our bedside sevaks care for the mothers at every stage.',
  },
  {
    icon: PawPrint,
    color: 'text-[#c89317]',
    badgeBg: 'bg-lime-50 text-[#3f6212]',
    image: '/images/pashu-real-dogs.jpg',
    pos: 'object-[center_38%]',
    title: 'Feed dogs, cows & monkeys',
    desc: 'Join our team on Pashu Seva.',
  },
  {
    icon: Heart,
    color: 'text-[#e65100]',
    badgeBg: 'bg-rose-50 text-[#be123c]',
    image: '/images/inperson-5-kirtan-festivals.jpg',
    pos: 'object-[center_25%]',
    title: 'Kirtan, massages & festivals',
    desc: 'Spend time with the mothers, sing kirtan, give massages, draw and paint, and celebrate festivals together.',
  },
];

const UPCOMING_PROGRAMMES = [
  'Janmashtami',
  'Navratri',
  'Diwali',
  'Makar Sankranti',
  'Holi',
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How do I register to serve in person?',
    a: (
      <>
        Fill in the volunteer form, or contact{' '}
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
    q: 'Can I come on dates other than those in the Seva Calendar?',
    a: (
      <>
        Yes, at any time of year. Contact{' '}
        <strong className="font-bold text-[#0f172a]">Divisha</strong> to confirm your dates.
      </>
    ),
  },
  {
    q: 'Can families and groups take part?',
    a: 'Yes. You can come alone or in a group.',
  },
  {
    q: 'Do you have longer seva programmes?',
    a: "Yes: weekly, monthly and quarterly programmes. They give deeper experience across the Trust's work, with training in the attitudes of seva that you can bring to every part of life. You will go back a different person.",
  },
  {
    q: 'Where is the Trust located?',
    a: 'Our head office is at 235 Radha Niwas, Near Old Bus Stand, Vrindavan – 281121.',
  },
];

export const InPersonSevaPage: React.FC<InPersonSevaPageProps> = ({ onOpenDonate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    dates: '',
    groupType: 'Individual',
  });

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVolunteerSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Modern Luminous Amber & Soft Atmospheric Glow Background */}
      <section className="relative w-full bg-[#faf8f5] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 88% 20%, rgba(250, 204, 21, 0.24), transparent 65%), radial-gradient(ellipse 55% 65% at 62% 85%, rgba(230, 81, 0, 0.08), transparent 60%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[56%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, black 0%, black 48%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.25) 86%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(to right, black 0%, black 48%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.25) 86%, transparent 98%)',
          }}
        >
          <img
            src="/images/in-person-seva-hero-clean.jpg"
            alt="Revered elderly Mother in Vrindavan supported by In-Person Seva"
            className="w-[104%] max-w-none h-full object-cover object-[44%_18%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[280px] sm:h-[340px] border-4 border-[#fde68a]">
                <img
                  src="/images/in-person-seva-hero-clean.jpg"
                  alt="Revered elderly Mother in Vrindavan supported by In-Person Seva"
                  className="w-full h-full object-cover object-[44%_15%]"
                />
              </div>

              <div className="hidden lg:block lg:col-span-6" />

              <div className="lg:col-span-6 space-y-5 lg:pl-8 xl:pl-12">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  See the Divine Mother
                  <span className="block text-[#e65100]">in those you serve</span>
                </h1>

                <p className="wonder-load-2 text-[#0f172a]/85 text-sm sm:text-[16px] leading-relaxed font-sans m-0">
                  Come to Vrindavan and experience the priceless blessing of serving the mothers, as they welcome you with hearts full of love.
                </p>

                <div className="wonder-load-3 flex flex-wrap items-center gap-3.5 pt-4">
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
                    onClick={() => onOpenDonate('indian', 'General Trust Seva Fund')}
                    className="btn-brand-outline !bg-white text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <span>Sponsor A Day of Seva (80G)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Person Volunteer Registration Modal */}
      {showVolunteerForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inperson-volunteer-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="inperson-volunteer-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0f172a] font-heading m-0"
                >
                  Volunteer in Vrindavan
                </h2>
                <p className="text-sm text-[#475569] mt-1 font-sans m-0">
                  Share your preferred dates and details to serve with us in person.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowVolunteerForm(false)}
                aria-label="Close volunteer form"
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
                    Thank you for your interest in visiting and serving our work in Vrindavan! We will be in touch to share details of the seva programme. Please feel free to call us on 82401 73592 with any questions. So grateful for your seva.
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
                    placeholder="Phone / WhatsApp Number"
                    value={volunteerForm.phone}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Preferred Dates / Duration"
                    value={volunteerForm.dates}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, dates: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  />
                  <select
                    value={volunteerForm.groupType}
                    onChange={(e) =>
                      setVolunteerForm({ ...volunteerForm, groupType: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0f172a] font-sans focus:outline-none focus:ring-2 focus:ring-[#003896]"
                  >
                    <option value="Individual">Individual</option>
                    <option value="Family / Group">Family / Group</option>
                    <option value="Weekly / Monthly / Quarterly Programme">
                      Weekly / Monthly / Quarterly Programme
                    </option>
                  </select>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="btn-donate text-sm font-semibold cursor-pointer shadow-md"
                  >
                    <span>Submit Volunteer Interest</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 2. Serve With Your Hands — 5 Real-Photo Editorial Seva Cards */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8]">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-7">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Serve with your hands in the sacred land of Braj
              </h2>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Let the joy and love of seva touch your heart in a way that will change you forever.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {IN_PERSON_ACTIVITIES.map((item, idx) => {
              const Icon = item.icon;
              const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              const aspectClass = idx < 3 ? 'aspect-[4/3]' : 'aspect-[16/10]';
              return (
                <article
                  key={item.title}
                  className={`${colSpan} group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#003896]/30 transition-all duration-300 flex flex-col`}
                >
                  <div className={`relative ${aspectClass} w-full overflow-hidden bg-slate-100`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover ${item.pos} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
                    <span
                      className={`absolute top-3 left-3 w-9 h-9 rounded-xl ${item.badgeBg} backdrop-blur-xs shadow-xs flex items-center justify-center`}
                    >
                      <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] font-heading leading-snug m-0">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Upcoming Seva Programmes */}
          <div className="rounded-2xl bg-[#facc15] border border-[#eab308]/80 px-6 py-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#0f172a] font-heading">
              <Calendar className="w-4 h-4 shrink-0 text-[#003896]" />
              <span>Upcoming seva programmes (2027 dates):</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {UPCOMING_PROGRAMMES.map((prog) => (
                <span
                  key={prog}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#eab308]/40 text-xs sm:text-sm font-semibold text-[#0f172a] font-sans shadow-2xs"
                >
                  {prog}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Seva Pilgrimages: What Our Volunteers Experience (YouTube Video) */}
      <section className="py-12 sm:py-16 px-4 bg-[#f4f8fe] border-y border-blue-100/70">
        <div className="site-container">
          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-blue-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Seva Pilgrimages:
                <span className="block text-[#64748b] font-light">
                  what our volunteers experience
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed m-0 font-sans">
                Weekly, monthly and quarterly programmes give a deeper experience across the Trust&apos;s work, with training in the attitudes of seva that you can bring to every part of life. You will go back a different person.
              </p>
              <div className="pt-1 flex items-start gap-2.5 text-sm text-[#334155] font-sans">
                <MapPin className="w-4 h-4 text-[#e65100] shrink-0 mt-1" />
                <span>
                  <strong>Head Office:</strong> 235 Radha Niwas, Near Old Bus Stand, Vrindavan – 281121 · Coordination: <strong>+91 99679 70630</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-md">
                <iframe
                  src="https://www.youtube.com/embed/hUWTLDOmRaE?rel=0"
                  title="Seva Pilgrimages — Volunteer Experience at Yogananda Trust"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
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
                Planning your seva pilgrimage to Vrindavan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 bg-[#003896] border border-[#002878]/80 rounded-[30px] pt-6 sm:pt-8 px-6 sm:px-8 overflow-hidden flex items-end justify-center min-h-[320px] sm:min-h-[380px]">
              <div className="w-full max-w-[360px] aspect-[512/640] rounded-t-[34px] overflow-hidden shadow-[0_16px_28px_rgba(0,40,120,0.14)] bg-white">
                <img
                  src="/images/fb-mother-blessing.jpg"
                  alt="Smiling Vrindavan Mother blessing a volunteer in person"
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
                      onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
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
