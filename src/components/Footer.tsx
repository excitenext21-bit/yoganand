import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Globe, Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onOpenDonate: (portalType: 'indian' | 'foreign') => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDonate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative bg-[#002878] text-blue-100 border-t border-blue-900/60 overflow-hidden">
      <div className="site-container py-12 sm:py-14 space-y-10 relative z-10">

        {/* Subscribe Newsletter Section */}
        <div className="pb-9 border-b border-white/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3
              style={{ color: '#ffffff' }}
              className="text-lg sm:text-xl font-bold !text-white tracking-tight m-0"
            >
              Subscribe to our Seva Newsletter
            </h3>
            <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed m-0">
              A joyful look at the lives of our mothers and everything happening in Vrindavan, sent to your inbox.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[400px]">
            {subscribed ? (
              <div className="flex items-center gap-2.5 py-3 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>You are successfully subscribed to our mailing list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 border border-white/25 text-white placeholder:text-blue-200/70 text-xs sm:text-sm focus:outline-none focus:border-amber-300 transition-colors"
                />
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm shrink-0 border-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Top 4-Column Responsive Grid (12 Columns) with subtle vertical dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

          {/* Brand Info & Mission */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/footer-logo.png"
                alt="Paramhansa Yogananda Public Charitable Trust"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed max-w-sm">
              Paramhansa Yogananda Public Charitable Trust began in August 2015 with a vision that all aged, abandoned and destitute people can live a life of dignity and self-respect.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://facebook.com/YoganandaPublicCharitableTrust"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FACC15] text-white hover:text-[#18181b] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.5v8h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/paramhansayoganandatrust"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FACC15] text-white hover:text-[#18181b] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com/TrustYogananda"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FACC15] text-white hover:text-[#18181b] flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/yogananda-trust"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FACC15] text-white hover:text-[#18181b] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Our Work (Sevas) */}
          <div className="lg:col-span-3 space-y-3 lg:border-l lg:border-white/15 lg:pl-6">
            <h4
              style={{ color: '#ffffff' }}
              className="text-xs font-bold !text-white uppercase tracking-wider"
            >
              Our Work (Sevas)
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-blue-100/85">
              <li><Link to="/work/matri-seva-ashram" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Matri Seva (Ashram)</Link></li>
              <li><Link to="/work/matri-seva-community" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Matri Seva (Community)</Link></li>
              <li><Link to="/work/aarogyavardhan" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Aarogyavardhan</Link></li>
              <li><Link to="/pashu-seva" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Pashu Seva (Animal Care)</Link></li>
              <li><Link to="/work/meal-heals" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Meal Heals</Link></li>
            </ul>
          </div>

          {/* Column 3: Trust & Chronicles */}
          <div className="lg:col-span-3 space-y-3 lg:border-l lg:border-white/15 lg:pl-6">
            <h4
              style={{ color: '#ffffff' }}
              className="text-xs font-bold !text-white uppercase tracking-wider"
            >
              Trust &amp; Seva
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-blue-100/85">
              <li><Link to="/about" className="hover:text-amber-300 transition-colors whitespace-nowrap block">About Us &amp; Trustees</Link></li>
              <li><Link to="/heart-of-seva" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Heart of Seva</Link></li>
              <li><Link to="/donate" className="hover:text-amber-300 transition-colors font-bold text-amber-300 whitespace-nowrap block">Direct Donate &amp; QR Portals</Link></li>
              <li><Link to="/news" className="hover:text-amber-300 transition-colors whitespace-nowrap block">News &amp; Blogs</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors whitespace-nowrap block">Contact &amp; Centers</Link></li>
            </ul>
          </div>

          {/* Column 4: Dedicated Portals & Contact */}
          <div className="lg:col-span-3 space-y-3 lg:border-l lg:border-white/15 lg:pl-6">
            <h4
              style={{ color: '#ffffff' }}
              className="text-xs font-bold !text-white uppercase tracking-wider"
            >
              Donation Portals
            </h4>
            <div className="space-y-2.5">
              <button
                onClick={() => onOpenDonate('indian')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer shadow-sm border-0"
              >
                <span>Indian Portal (80G)</span>
                <ShieldCheck className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenDonate('foreign')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#003896] hover:bg-[#002878] text-white text-xs font-bold text-left flex items-center justify-between transition-colors cursor-pointer shadow-sm"
              >
                <span>Foreign Portal (FCRA)</span>
                <Globe className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-2 text-xs text-blue-100/85 space-y-1.5">
              <div className="flex items-start gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-0.5 text-xs">
                  <a href="tel:+918433147393" className="hover:text-amber-300 transition-colors whitespace-nowrap">+91 84331 47393</a>
                  <a href="tel:+918650911000" className="hover:text-amber-300 transition-colors whitespace-nowrap">+91 86509 11000</a>
                </div>
              </div>
              <div className="flex items-center gap-1.5 whitespace-nowrap text-xs">
                <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <a href="mailto:communication@yoganandatrust.org" className="hover:text-amber-300 transition-colors whitespace-nowrap text-xs">communication@yoganandatrust.org</a>
              </div>
              <div className="flex items-start gap-1.5 leading-snug text-xs">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                <span>235 Radha Niwas, Near Old Bus Stand, Vrindavan – 281121</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Compliance Strip */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/80">
          <div className="text-xs">© {new Date().getFullYear()} Paramhansa Yogananda Public Charitable Trust. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
            <span>•</span>
            <Link to="/refund-policy" className="hover:text-white">80G Refund Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
