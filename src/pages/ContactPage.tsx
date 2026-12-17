import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Building2,
  Send,
  CheckCircle2,
  ExternalLink,
  Users,
} from 'lucide-react';
import { officeLocations } from '../data/mockCmsData';

export const ContactPage: React.FC = () => {
  const [activeOffice, setActiveOffice] = useState<'vrindavan' | 'delhi'>('vrindavan');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const currentOffice = officeLocations[activeOffice];

  return (
    <div className="bg-white min-h-screen text-[#18181b] font-sans">
      {/* 1. Hero Section */}
      <section className="relative w-full bg-gradient-to-br from-[#f4f8fe] via-white to-[#fff8eb] text-[#0f172a] overflow-hidden pt-24 sm:pt-24 pb-8 sm:pb-10 lg:pb-8 min-h-[450px] lg:min-h-[500px] lg:h-[500px] flex items-center px-4 border-b border-blue-100/80">
        {/* Low-opacity Facebook album community kirtan background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/images/contact-hero-fb.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#f4f8fe]/55 via-white/45 to-[#fff8eb]/55" />
        </div>

        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#003896]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="site-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-4">
              <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                Connect with
                <span className="block text-[#003896]">our seva teams</span>
              </h1>

              <p className="wonder-load-2 text-[#475569] text-[15px] sm:text-base leading-relaxed font-sans m-0">
                Have a question about our work, volunteering or donating? We would love to hear from you.
              </p>

              <div className="wonder-load-3 pt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                >
                  <span>Write Us</span>
                </button>
              </div>

              <div className="wonder-load-4 pt-2.5 border-t border-blue-100/90 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#334155] font-sans tabular-nums">
                <a
                  href="tel:+919967970630"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0f172a] hover:text-[#003896] transition-colors no-underline"
                >
                  <Phone className="w-4 h-4 text-[#003896]" /> +91 99679 70630
                </a>
                <a
                  href="mailto:communication@yoganandatrust.org"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0f172a] hover:text-[#003896] transition-colors no-underline"
                >
                  <Mail className="w-4 h-4 text-[#003896]" /> communication@yoganandatrust.org
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Compact Bento Collage matching 500px hero height */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-6 gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-xl bg-white/90 backdrop-blur-xs border border-blue-100 shadow-xl shadow-blue-950/10">
                {[
                  { src: '/images/matriseva-ashram-hero-new.jpg', alt: 'Matri Seva Ashram', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/matriseva-community-hero.jpg', alt: 'Matri Seva Community', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/aarogyavardhan-hero.jpg', alt: 'Aarogyavardhan', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/pashu-real-cows-2.jpg', alt: 'Pashu Seva', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/meal-heals-real-hero.png', alt: 'Meal Heals', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/circle-of-love-hero.jpg', alt: 'Circle of Love', span: 'col-span-3 sm:col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/in-person-seva-hero.jpg', alt: 'In-Person Seva', span: 'col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/healing-prayer-hero.jpg', alt: 'Healing Prayer Circle', span: 'col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                  { src: '/images/impact-calculator-hero.jpg', alt: 'Sacred Impact Calculator', span: 'col-span-2 h-[82px] sm:h-[92px] lg:h-[96px]' },
                ].map((tile) => (
                  <div
                    key={tile.alt}
                    className={`relative ${tile.span} rounded-lg overflow-hidden bg-slate-100 group shadow-xs`}
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001a4d]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2 left-2.5 right-2 text-[11px] font-bold text-white leading-tight drop-shadow-xs truncate font-sans">
                      {tile.alt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Get in touch with our seva team — Uniform 4-Column Info Strip */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Get in touch
                <span className="block text-[#64748b] font-light">
                  with our seva team
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-[15px] sm:text-base leading-relaxed max-w-md m-0 font-sans">
                Connect directly with our Vrindavan ashram coordinators or New Delhi administrative office.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.95fr_1.25fr_0.85fr_0.95fr] border border-[#eab308] rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#0f172a]/15 bg-[#facc15] shadow-sm">
            {/* Head office (Vrindavan) */}
            <div className="px-4 py-6 sm:px-5 sm:py-7 flex flex-col justify-between space-y-4 hover:bg-[#fde047] transition-colors duration-200">
              <div className="space-y-3">
                <MapPin className="w-6 h-6 text-[#0f172a]" strokeWidth={1.75} />
                <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] font-heading leading-snug m-0">
                  Head office (Vrindavan)
                </h3>
                <p className="text-sm sm:text-[15px] text-[#0f172a]/85 leading-relaxed m-0 font-sans tabular-nums">
                  235 Radha Niwas, Near Old Bus Stand, Vrindavan – 281121
                </p>
              </div>
              <a
                href="https://www.google.com/maps/place/Radha+Niwas,+Mathura+-+Vrindavan+Marg,+Gaura+Nagar+Colony,+Vrindavan,+Uttar+Pradesh+281121/@27.5756659,77.6936576,17z"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f172a] hover:underline no-underline font-sans"
              >
                <span>View On Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email us */}
            <div className="px-4 py-6 sm:px-5 sm:py-7 flex flex-col justify-between space-y-4 hover:bg-[#fde047] transition-colors duration-200">
              <div className="space-y-3">
                <Mail className="w-6 h-6 text-[#0f172a]" strokeWidth={1.75} />
                <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] font-heading leading-snug m-0">
                  Email us
                </h3>
                <p className="text-sm sm:text-[15px] text-[#0f172a]/85 leading-relaxed m-0 font-sans">
                  Write to our team for donation inquiries, 80G receipts, or general questions.
                </p>
              </div>
              <a
                href="mailto:communication@yoganandatrust.org"
                className="text-sm font-bold text-[#0f172a] whitespace-nowrap hover:underline no-underline font-sans"
              >
                communication@yoganandatrust.org
              </a>
            </div>

            {/* Phone & helpline */}
            <div className="px-4 py-6 sm:px-5 sm:py-7 flex flex-col justify-between space-y-4 hover:bg-[#fde047] transition-colors duration-200">
              <div className="space-y-3">
                <Phone className="w-6 h-6 text-[#0f172a]" strokeWidth={1.75} />
                <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] font-heading leading-snug m-0">
                  Phone &amp; helpline
                </h3>
                <p className="text-sm sm:text-[15px] text-[#0f172a]/85 leading-relaxed m-0 font-sans">
                  Direct helpline for assistance and ashram coordination.
                </p>
              </div>
              <div className="flex flex-col gap-1 text-sm font-bold text-[#0f172a] font-sans tabular-nums">
                <a href="tel:+918433147393" className="hover:underline no-underline text-[#0f172a]">
                  +91 84331 47393
                </a>
                <a href="tel:+918650911000" className="hover:underline no-underline text-[#0f172a]">
                  +91 86509 11000
                </a>
              </div>
            </div>

            {/* Volunteering */}
            <div className="px-4 py-6 sm:px-5 sm:py-7 flex flex-col justify-between space-y-4 hover:bg-[#fde047] transition-colors duration-200">
              <div className="space-y-3">
                <Users className="w-6 h-6 text-[#0f172a]" strokeWidth={1.75} />
                <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] font-heading leading-snug m-0">
                  Volunteering (Circle of Love &amp; In-Person Seva)
                </h3>
                <p className="text-sm sm:text-[15px] text-[#0f172a]/85 leading-relaxed m-0 font-sans">
                  Contact <strong className="font-bold text-[#0f172a]">Divisha</strong> for online or on-ground seva.
                </p>
              </div>
              <div className="space-y-1 text-sm font-bold text-[#0f172a] font-sans tabular-nums">
                <a href="tel:+919967970630" className="block hover:underline no-underline text-[#0f172a]">
                  +91 99679 70630
                </a>
                <a href="mailto:divisha@anandaindia.org" className="block whitespace-nowrap hover:underline no-underline text-[#0f172a]">
                  divisha@anandaindia.org
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Message Form + Registered Centers & Credentials */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 Cols: Send us a message Form */}
            <div
              id="contact-form"
              className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-xs space-y-6 scroll-mt-28"
            >
              <div className="space-y-2">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  Send us a message
                </h2>
                <p className="text-[#475569] text-[15px] sm:text-base m-0 font-sans leading-relaxed">
                  Have a question about volunteering, seva sponsorships, or 80G tax receipts? Write to us directly.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#F4F6FA] border border-[#003896]/20 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#003896] mx-auto" />
                  <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                    Message Delivered Successfully
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] font-sans m-0">
                    Thank you, <strong className="text-[#0f172a]">{formData.name}</strong>. Our seva coordination team will respond to <em>{formData.email}</em> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', message: '' });
                    }}
                    className="mt-2 text-sm text-[#003896] underline font-bold cursor-pointer font-sans bg-transparent border-0"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5 font-sans">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm text-[#0f172a] placeholder:text-slate-400 font-sans focus:outline-none focus:border-[#003896] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5 font-sans">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm text-[#0f172a] placeholder:text-slate-400 font-sans focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5 font-sans">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 Phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm text-[#0f172a] placeholder:text-slate-400 font-sans tabular-nums focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#334155] mb-1.5 font-sans">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Your message or query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm text-[#0f172a] placeholder:text-slate-400 font-sans focus:outline-none focus:border-[#003896] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#003896] hover:bg-[#002878] text-white font-bold rounded-xl text-sm font-sans shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer border-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right 5 Cols: Registered Centers Switcher & Statutory Credentials */}
            <div id="office-locator" className="lg:col-span-5 space-y-6 scroll-mt-24">
              <div className="bg-[#003896] text-white rounded-3xl p-6 sm:p-7 border border-[#002878] shadow-md space-y-5">
                <div className="flex flex-wrap gap-2 p-1 bg-white/10 rounded-xl border border-white/15 font-sans">
                  <button
                    type="button"
                    onClick={() => setActiveOffice('vrindavan')}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border-0 ${
                      activeOffice === 'vrindavan'
                        ? 'bg-[#facc15] text-[#0f172a] shadow-xs'
                        : 'text-white/85 hover:text-white bg-transparent'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Vrindavan Office</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveOffice('delhi')}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border-0 ${
                      activeOffice === 'delhi'
                        ? 'bg-[#facc15] text-[#0f172a] shadow-xs'
                        : 'text-white/85 hover:text-white bg-transparent'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Delhi Office</span>
                  </button>
                </div>

                <h3 className="text-base sm:text-[17px] font-bold text-white font-heading m-0">
                  {currentOffice.title}
                </h3>

                <div className="space-y-3 text-sm sm:text-[15px] text-white font-sans tabular-nums">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <p className="text-blue-50 leading-relaxed m-0">{currentOffice.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <p className="text-white leading-relaxed font-semibold m-0">{currentOffice.phone}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#facc15] shrink-0 mt-1" />
                    <p className="text-blue-100 leading-relaxed m-0">{currentOffice.hours}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#003896] text-white rounded-3xl p-6 sm:p-7 border border-[#002878] shadow-md space-y-3.5">
                <h3 className="text-base sm:text-[17px] font-bold text-white font-heading m-0">
                  Statutory Registrations &amp; Certifications
                </h3>
                <div className="space-y-1 text-sm font-sans tabular-nums">
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/15">
                    <span className="text-blue-100">Trust Deed:</span>
                    <span className="font-bold text-white">Book No. 4, Vol 1289</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/15">
                    <span className="text-blue-100">Income Tax 80G:</span>
                    <span className="font-bold text-white">CIT(E)/DELHI/80G/2016-17</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2 border-b border-white/15">
                    <span className="text-blue-100">FCRA Reg No:</span>
                    <span className="font-bold text-white">231661842 (MHA)</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <span className="text-blue-100">Trust PAN:</span>
                    <span className="font-bold text-[#facc15]">AAATP9021E</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Direct Bank Transfer Details + Newsletter CTA */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 sm:pb-6 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Direct Bank Transfer
                <span className="block text-[#64748b] font-light">
                  Indian 80G &amp; Foreign FCRA accounts
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-[15px] sm:text-base leading-relaxed max-w-md m-0 font-sans">
                NEFT, RTGS, IMPS, and international wire transfer details for direct seva contributions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#fbfaf8] p-6 sm:p-7 rounded-2xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                <h3 className="text-base sm:text-[17px] font-bold text-[#003896] font-heading m-0">
                  Indian donations (80G)
                </h3>
                <ShieldCheck className="w-5 h-5 text-[#003896]" />
              </div>
              <ul className="space-y-2.5 text-sm sm:text-[15px] font-sans m-0 p-0 list-none">
                {[
                  'Account name',
                  'Account number',
                  'Bank',
                  'Branch',
                  'IFSC',
                ].map((label) => (
                  <li key={label} className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#003896]/60 shrink-0" />
                      <span>{label}:</span>
                    </span>
                    <span className="font-semibold text-[#0f172a]">[to come from the Trust]</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#fbfaf8] p-6 sm:p-7 rounded-2xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                <h3 className="text-base sm:text-[17px] font-bold text-[#003896] font-heading m-0">
                  Foreign donations (FCRA)
                </h3>
                <Building2 className="w-5 h-5 text-[#003896]" />
              </div>
              <ul className="space-y-2.5 text-sm sm:text-[15px] font-sans m-0 p-0 list-none">
                {[
                  'Account name',
                  'Account number',
                  'Bank',
                  'Branch',
                  'IFSC',
                  'SWIFT',
                ].map((label) => (
                  <li key={label} className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#003896]/60 shrink-0" />
                      <span>{label}:</span>
                    </span>
                    <span className="font-semibold text-[#0f172a]">[to come from the Trust]</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f4f8fe] border border-blue-100 px-6 py-4 text-sm sm:text-[15px] text-[#334155] font-sans leading-relaxed">
            After a bank transfer, please email your name, address, PAN and transfer details to{' '}
            <a
              href="mailto:communication@yoganandatrust.org"
              className="text-[#003896] font-bold underline hover:text-[#002878]"
            >
              communication@yoganandatrust.org
            </a>{' '}
            so we can send your receipt.
          </div>

          {/* Newsletter CTA */}
          <div className="bg-gradient-to-r from-[#002878] via-[#003896] to-[#002878] text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="!text-2xl sm:!text-[28px] !font-bold !text-white font-heading leading-tight tracking-[-0.015em] m-0">
                Subscribe to our Seva Newsletters
              </h2>
              <p className="text-sm sm:text-[15px] text-blue-100 leading-relaxed font-sans m-0">
                A joyful look at the lives of our mothers and everything happening in Vrindavan, sent to your inbox.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[360px]">
              {newsletterSubscribed ? (
                <div className="flex items-center gap-2.5 py-3 px-4 rounded-xl bg-white/15 border border-white/25 text-white text-sm font-medium font-sans">
                  <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
                  <span>You are successfully subscribed to our mailing list.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 font-sans">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 py-3 px-4 rounded-xl bg-white/15 border border-white/30 text-white placeholder:text-blue-200/80 text-sm focus:outline-none focus:border-amber-300 transition-colors"
                  />
                  <button
                    type="submit"
                    className="py-3 px-5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm shrink-0 border-0"
                  >
                    <span>Subscribe</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
