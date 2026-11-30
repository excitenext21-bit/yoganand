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
  Copy,
  Check,
  BellRing,
  ExternalLink,
} from 'lucide-react';
import { officeLocations } from '../data/mockCmsData';

export const ContactPage: React.FC = () => {
  const [activeOffice, setActiveOffice] = useState<'vrindavan' | 'delhi'>('vrindavan');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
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
    location: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(label);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  const currentOffice = officeLocations[activeOffice];

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Redesigned Hero Section — Editorial Intro + Asymmetric 9-Tile Seva Bento Collage */}
      <section className="relative w-full bg-gradient-to-br from-[#f4f8fe] via-white to-[#fff8eb] text-[#0f172a] overflow-hidden pt-28 sm:pt-32 pb-14 sm:pb-16 px-4 border-b border-blue-100/80">
        {/* Subtle Ambient Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#003896]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="site-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 Cols: Editorial Headline, Office Pills & Quick Touchpoints */}
            <div className="lg:col-span-5 space-y-6">
              <div className="wonder-load-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-100 shadow-2xs text-[11px] font-bold uppercase tracking-wider text-[#003896]">
                <span className="w-2 h-2 rounded-full bg-[#e65100]" />
                <span>Vrindavan &amp; New Delhi</span>
              </div>

              <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.06] font-heading m-0">
                Connect With
                <span className="block text-[#003896]">Our Seva Teams</span>
              </h1>

              <p className="wonder-load-2 text-[#475569] text-sm sm:text-[15.5px] leading-relaxed font-sans m-0">
                Reach out to our operational headquarters in Vrindavan or our registered office in New Delhi for seva sponsorships, 80G tax receipts, CSR partnerships, and ashram visits.
              </p>

              {/* Interactive Office Jump Pills */}
              <div className="wonder-load-3 pt-2 flex flex-wrap items-center gap-2.5 text-xs font-bold font-sans">
                <button
                  type="button"
                  onClick={() => {
                    setActiveOffice('vrindavan');
                    document.getElementById('office-locator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#003896] text-white px-4 py-2 rounded-full shadow-sm hover:bg-[#002878] transition-colors cursor-pointer border-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300" /> Vrindavan Head Office
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveOffice('delhi');
                    document.getElementById('office-locator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 bg-white text-[#003896] px-4 py-2 rounded-full border border-blue-200 shadow-2xs hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#e65100]" /> New Delhi Registered Office
                </button>
              </div>

              {/* Compact Quick Contact Strip */}
              <div className="wonder-load-4 pt-2 border-t border-blue-100/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#334155] font-sans">
                <a
                  href="tel:+919967970630"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0f172a] hover:text-[#003896] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e65100]" /> +91 99679 70630
                </a>
                <a
                  href="mailto:communication@yoganandatrust.org"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0f172a] hover:text-[#003896] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#003896]" /> communication@yoganandatrust.org
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Asymmetric Bento Collage of All 9 Our Work & Heart of Seva Heroes */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-6 gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-3xl bg-white/90 backdrop-blur-xs border border-blue-100 shadow-xl shadow-blue-950/10">
                {[
                  { src: '/images/matriseva-ashram-hero-new.jpg', alt: 'Matri Seva Ashram', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/matriseva-community-hero.jpg', alt: 'Matri Seva Community', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/aarogyavardhan-hero.jpg', alt: 'Aarogyavardhan', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/pashu-seva-hero.jpg', alt: 'Pashu Seva', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/meal-heals-hero.jpg', alt: 'Meal Heals', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/circle-of-love-hero.jpg', alt: 'Circle of Love', span: 'col-span-3 sm:col-span-2 aspect-[4/3]' },
                  { src: '/images/in-person-seva-hero.jpg', alt: 'In-Person Seva', span: 'col-span-2 aspect-[4/3]' },
                  { src: '/images/healing-prayer-hero.jpg', alt: 'Healing Prayer Circle', span: 'col-span-2 aspect-[4/3]' },
                  { src: '/images/impact-calculator-hero.jpg', alt: 'Sacred Impact Calculator', span: 'col-span-2 aspect-[4/3]' },
                ].map((tile) => (
                  <div
                    key={tile.alt}
                    className={`relative ${tile.span} rounded-2xl overflow-hidden bg-slate-100 group shadow-xs`}
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001a4d]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute bottom-2 left-2.5 right-2 text-[10px] sm:text-[11px] font-bold text-white leading-tight drop-shadow-xs truncate">
                      {tile.alt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Direct Touchpoints — Joined 3-Column Architectural Grid */}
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
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Connect directly with our Vrindavan ashram coordinators or New Delhi administrative office.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#003896]/15 rounded-t-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#003896]/15 bg-[#fbfaf8]/70">
            {/* Head Office */}
            <div className="px-6 py-8 sm:px-8 sm:py-10 flex flex-col justify-between space-y-4 hover:bg-white transition-colors duration-200">
              <div className="space-y-3">
                <MapPin className="w-7 h-7 text-[#003896]" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Head Office (Vrindavan)
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  235 Radha Niwas, Near Old Bus Stand, Vrindavan - 281121
                </p>
              </div>
              <a
                href="https://www.google.com/maps/place/Radha+Niwas,+Mathura+-+Vrindavan+Marg,+Gaura+Nagar+Colony,+Vrindavan,+Uttar+Pradesh+281121/@27.5756659,77.6936576,17z"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003896] hover:underline no-underline"
              >
                <span>View On Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Email */}
            <div className="px-6 py-8 sm:px-8 sm:py-10 flex flex-col justify-between space-y-4 hover:bg-white transition-colors duration-200">
              <div className="space-y-3">
                <Mail className="w-7 h-7 text-[#e65100]" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Email Us
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Write to our team for donation inquiries, 80G receipts, or volunteering.
                </p>
              </div>
              <a
                href="mailto:communication@yoganandatrust.org"
                className="text-sm font-bold text-[#003896] break-all hover:underline no-underline"
              >
                communication@yoganandatrust.org
              </a>
            </div>

            {/* Phone */}
            <div className="px-6 py-8 sm:px-8 sm:py-10 flex flex-col justify-between space-y-4 hover:bg-white transition-colors duration-200">
              <div className="space-y-3">
                <Phone className="w-7 h-7 text-[#c89317]" strokeWidth={1.5} />
                <h3 className="text-base font-bold text-[#0f172a] font-heading m-0">
                  Phone &amp; Helpline
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed m-0 font-sans">
                  Monday to Sunday from 8:00 AM – 7:00 PM IST
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#003896]">
                <a href="tel:+918433147393" className="hover:underline no-underline">
                  +91 8433147393
                </a>
                <span className="text-slate-300">•</span>
                <a href="tel:+918650911000" className="hover:underline no-underline">
                  +91 86509 11000
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Message Form (Left 7) + Registered Centers & Credentials (Right 5) */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 Cols: Send Us a Message Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-xs space-y-6">
              <div className="space-y-2">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  Send us a message
                </h2>
                <p className="text-[#475569] text-sm m-0 font-sans">
                  Have a question about volunteering, seva sponsorships, or 80G tax receipts? Write to us directly.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-bold text-slate-900">Message Delivered Successfully</h3>
                  <p className="text-xs sm:text-sm text-[#444444]">
                    Thank you, <strong>{formData.name}</strong>. Our seva coordination team will respond to <em>{formData.email}</em> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', location: '', subject: '', message: '' });
                    }}
                    className="mt-2 text-xs text-[#003896] underline font-bold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile No *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 Mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Location *</label>
                      <input
                        type="text"
                        required
                        placeholder="City / Country"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="Subject of your inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Your message or query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-xs sm:text-sm focus:outline-none focus:border-[#003896] transition-colors resize-none"
                    />
                  </div>

                  <p className="text-[11px] text-[#475569] leading-relaxed m-0">
                    By sharing your details, you agree to receive updates from Yogananda Trust. Write to{' '}
                    <a href="mailto:communication@yoganandatrust.org" className="text-[#003896] underline font-medium">
                      communication@yoganandatrust.org
                    </a>{' '}
                    anytime to opt out.
                  </p>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#003896] hover:bg-[#002878] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right 5 Cols: Registered Centers Switcher & Statutory Credentials */}
            <div id="office-locator" className="lg:col-span-5 space-y-6 scroll-mt-24">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
                <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveOffice('vrindavan')}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      activeOffice === 'vrindavan'
                        ? 'bg-[#003896] text-white shadow-xs'
                        : 'text-[#444444] hover:text-slate-900'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Vrindavan Office</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveOffice('delhi')}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      activeOffice === 'delhi'
                        ? 'bg-[#003896] text-white shadow-xs'
                        : 'text-[#444444] hover:text-slate-900'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Delhi Office</span>
                  </button>
                </div>

                <h3 className="text-lg font-bold text-[#0f172a] font-heading m-0">
                  {currentOffice.title}
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#003896] shrink-0 mt-0.5" />
                    <p className="text-[#475569] m-0">{currentOffice.address}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-[#475569] m-0">{currentOffice.phone}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <p className="text-[#475569] m-0">{currentOffice.hours}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0">
                  Statutory Registrations &amp; Certifications
                </h4>
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="font-medium text-slate-600">Trust Deed:</span>
                    <span className="font-bold text-[#002878]">Book No. 4, Vol 1289</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="font-medium text-slate-600">Income Tax 80G:</span>
                    <span className="font-bold text-emerald-700">CIT(E)/DELHI/80G/2016-17</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="font-medium text-slate-600">FCRA Reg No:</span>
                    <span className="font-bold text-blue-700">231661842 (MHA)</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-slate-600">Trust PAN:</span>
                    <span className="font-bold text-slate-900">AAATP9021E</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Direct Bank Transfer Details */}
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
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                NEFT, RTGS, IMPS, and international wire transfer details for direct seva contributions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Indian Account */}
            <div className="bg-[#fbfaf8] p-6 sm:p-7 rounded-2xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Indian Donors (80G Tax Exemption)
                </span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Account Name:</span>
                  <span className="font-bold">Paramhansa Yogananda Public Charitable Trust</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Bank Name:</span>
                  <span className="font-semibold">State Bank of India</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Account Number:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#003896]">38210928120</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('38210928120', 'inr')}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      title="Copy Account Number"
                    >
                      {copiedAccount === 'inr' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">IFSC Code:</span>
                  <span className="font-bold">SBIN0002502</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">Branch:</span>
                  <span>Vrindavan Main Branch, Mathura (UP)</span>
                </div>
              </div>
            </div>

            {/* Foreign Account */}
            <div className="bg-[#fbfaf8] p-6 sm:p-7 rounded-2xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  Foreign Donors (FCRA Dedicated Account)
                </span>
                <Building2 className="w-4 h-4 text-blue-600" />
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Account Name:</span>
                  <span className="font-bold">Paramhansa Yogananda Public Charitable Trust - FCRA</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Bank Name:</span>
                  <span className="font-semibold">State Bank of India, New Delhi Main Branch</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">Account Number:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#003896]">40192837461</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('40192837461', 'fcra')}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      title="Copy Account Number"
                    >
                      {copiedAccount === 'fcra' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-500">SWIFT / BIC Code:</span>
                  <span className="font-bold">SBININBB104</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">Branch Address:</span>
                  <span>11, Sansad Marg, New Delhi - 110001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="bg-gradient-to-r from-[#002878] via-[#003896] to-[#002878] text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300">
                <BellRing className="w-4 h-4" />
                <span>Monthly Seva Updates</span>
              </div>
              <h2 className="!text-[24px] sm:!text-[26px] font-medium !text-white tracking-tight m-0">
                Subscribe to Our Seva Newsletters
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed m-0">
                Receive monthly stories of Vrindavan’s Matas, ashram milestones, and impact chronicles directly in your inbox.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[360px]">
              {newsletterSubscribed ? (
                <div className="flex items-center gap-2.5 py-3 px-4 rounded-xl bg-white/15 border border-white/25 text-white text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
                  <span>Thank you for subscribing to our Seva Newsletters!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5">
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
                    className="py-3 px-5 rounded-xl bg-[#e65100] hover:bg-[#cf4500] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm shrink-0"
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
