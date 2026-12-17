import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { X, ArrowRight, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { TEAM_CATEGORIES, MANAGEMENT_SLIDES, type TeamMember } from '../data/teamData';

const STORYLINE_MILESTONES = [
  {
    year: '2015',
    title: 'Founding & First Care Homes',
    description:
      'Opened 4 care homes and our first distribution centre for milk, vegetables and rations. Began free treatment for all the destitute.',
    image: '/images/matriseva-ashram-hero-new.jpg',
    alt: 'First care homes and ration distribution in Vrindavan (2015)',
    position: 'top' as const,
    aspect: 'xMidYMin slice',
    imgDx: 0,
    imgDy: -6,
  },
  {
    year: '2016',
    title: 'Expanding Reach & Ambulances',
    description:
      'Opened 4 more distribution centres. Bought 2 ambulances. Started scholarships for underprivileged students.',
    image: '/images/aarogyavardhan-impact.jpg',
    alt: 'Ambulance and healthcare expansion (2016)',
    position: 'bottom' as const,
    aspect: 'xMidYMin slice',
    imgDx: 0,
    imgDy: -8,
  },
  {
    year: '2017',
    title: 'Physiotherapy Unit',
    description:
      'Set up a physiotherapy unit for community and ashram mothers.',
    image: '/images/impact-calculator-hero.jpg',
    alt: 'Physiotherapy unit for community and ashram mothers (2017)',
    position: 'top' as const,
    aspect: 'xMaxYMin slice',
    imgDx: 8,
    imgDy: -6,
  },
  {
    year: '2020',
    title: 'Pashu Seva & COVID-19 Safety',
    description:
      'Introduced a 15-minute daily massage for every ashram mother, active ageing and group volunteering. Started Pashu Seva. COVID vaccinations and safety protocols kept every mother safe through the pandemic.',
    image: '/images/hero-pashu-fed.jpg',
    alt: 'Trust staff member feeding Vrindavan street monkeys in Pashu Seva (2020)',
    position: 'bottom' as const,
    aspect: 'xMaxYMid slice',
    imgDx: 0,
    imgDy: 0,
  },
  {
    year: '2021',
    title: 'Circle of Love & Home Visits',
    description:
      'Launched Circle of Love, our online volunteering programme. The community team grew from 6 to 28 members, visiting mothers twice a week. Started Hindi and English classes for all staff.',
    image: '/images/circle-of-love-hero.jpg',
    alt: 'Circle of Love community and volunteering (2021)',
    position: 'top' as const,
    aspect: 'xMidYMin slice',
    imgDx: 0,
    imgDy: -6,
  },
  {
    year: '2022',
    title: 'Seva Pilgrimages & Digital App',
    description:
      'Launched Seva Pilgrimages and International Exchange Volunteering, and our mobile app. Built a record of every beneficiary and the help each receives. Began helping mothers get government pensions.',
    image: '/images/fb-mother-blessing.jpg',
    alt: 'Seva Pilgrimages and digital outreach (2022)',
    objectPosition: 'center 18%',
  },
  {
    year: '2025',
    title: 'Meal Heals at AIIMS, New Delhi',
    description:
      'Launched Meal Heals outside AIIMS, New Delhi, on Akshay Tritiya, 30 April 2025.',
    image: '/images/hero-meal-heals-aiims.jpg',
    alt: 'Meal Heals serving hot meals outside AIIMS New Delhi (2025)',
    objectPosition: '70% 25%',
  },
];

interface TeamMemberCardProps {
  member: TeamMember;
  paletteIndex: number;
  onSelectMember: (member: TeamMember) => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const canFlip = Boolean(member.bio);

  const frontContent = (
    <>
      <div className="relative flex-1 w-full rounded-xl overflow-hidden bg-white mb-3">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className={`w-full h-full object-cover ${member.imageClass || 'object-top'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="w-full h-full bg-[#003896] text-white font-bold text-3xl flex items-center justify-center">
            {member.initials}
          </div>
        )}
      </div>

      <div className="px-1 pb-0.5 min-h-[68px] flex items-end justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <h4
            style={{ fontWeight: 400 }}
            className="font-heading font-normal text-[17px] sm:text-[18px] text-[#18181b] leading-snug tracking-tight m-0"
          >
            {member.name}
          </h4>
          <p className="text-[13px] font-medium text-[#003896] font-sans m-0 leading-snug">
            {member.role}
          </p>
        </div>
        {canFlip && <RotateCw className="w-4 h-4 text-[#003896]/60 shrink-0 mb-0.5" />}
      </div>
    </>
  );

  if (!canFlip) {
    return (
      <div className="group h-[495px] sm:h-[525px] rounded-2xl bg-[#F4F6FA] border border-[#003896]/10 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
        {frontContent}
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsFlipped((prev) => !prev)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      className="group h-[495px] sm:h-[525px] cursor-pointer select-none"
      style={{ perspective: '1400px' }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT: Clean Uniform Photo + Name & Title */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#F4F6FA] border border-[#003896]/10 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          {frontContent}
        </div>

        {/* BACK: Full Member Information */}
        <div
          className="absolute inset-0 rounded-2xl bg-[#F4F6FA] border border-[#003896]/20 shadow-xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#003896]/15">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FACC15] text-[#18181b] text-[11px] font-semibold truncate">
              {member.role}
            </span>
            <RotateCw className="w-4 h-4 text-[#003896] shrink-0" />
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
            <h4
              style={{ fontWeight: 400 }}
              className="font-heading font-normal text-[19px] sm:text-[20px] text-[#003896] leading-snug m-0"
            >
              {member.name}
            </h4>
            <p className="text-[14px] sm:text-[15px] text-slate-700 font-sans leading-relaxed m-0">
              {member.bio}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ManagementCarouselProps {
  members: TeamMember[];
  onSelectMember: (member: TeamMember) => void;
  startIndex: number;
}

const ManagementCarousel: React.FC<ManagementCarouselProps> = ({
  members,
  onSelectMember,
  startIndex,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = MANAGEMENT_SLIDES[slideIdx];
  const slideMembers = members.filter((m) => m.slideGroup === currentSlide.slideNumber);

  return (
    <div className="space-y-5">
      {/* Slide Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F4F6FA] rounded-2xl px-5 py-3.5 border border-slate-200/80">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-full bg-[#003896] text-white text-[11px] font-bold uppercase tracking-wider font-sans">
            Slide {slideIdx + 1} of {MANAGEMENT_SLIDES.length}
          </span>
          <span className="text-sm font-semibold text-[#18181b] font-sans">
            {currentSlide.heading}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => (prev === 0 ? MANAGEMENT_SLIDES.length - 1 : prev - 1))}
            aria-label="Previous management slide"
            className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#003896] text-[#18181b] hover:text-[#003896] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => (prev + 1) % MANAGEMENT_SLIDES.length)}
            aria-label="Next management slide"
            className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#003896] text-[#18181b] hover:text-[#003896] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Single-Pass Slide Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 ${
          slideMembers.length >= 4 ? 'xl:grid-cols-4' : ''
        }`}
      >
        {slideMembers.map((member, idx) => (
          <TeamMemberCard
            key={member.id}
            member={member}
            paletteIndex={startIndex + slideIdx * 3 + idx}
            onSelectMember={onSelectMember}
          />
        ))}
      </div>

      {/* Slide Dots */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {MANAGEMENT_SLIDES.map((s, idx) => (
          <button
            key={s.slideNumber}
            type="button"
            onClick={() => setSlideIdx(idx)}
            aria-label={`Go to Slide ${s.slideNumber}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer border-0 ${
              slideIdx === idx ? 'w-7 bg-[#003896]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

interface AboutPageProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenDonate }) => {
  const location = useLocation();
  const [activeMilestone, setActiveMilestone] = useState<number>(0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isTimelinePaused, setIsTimelinePaused] = useState<boolean>(false);

  // Lock body scroll and listen for Escape when modal is open
  useEffect(() => {
    if (!selectedMember) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMember]);

  // Auto-rotate timeline every 4.5 seconds unless hovered
  useEffect(() => {
    if (isTimelinePaused) return;
    const timer = setInterval(() => {
      setActiveMilestone((prev) => (prev + 1) % STORYLINE_MILESTONES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isTimelinePaused]);

  useEffect(() => {
    if (location.pathname === '/need-and-urgency' || location.hash === '#need-and-urgency') {
      const timer = setTimeout(() => {
        const el = document.getElementById('need-and-urgency');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
    if (location.hash === '#team') {
      const timer = setTimeout(() => {
        const el = document.getElementById('team');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);
  return (
    <div className="bg-white min-h-screen">
      {/* Top Page Hero Section — Compact Modern Editorial Style */}
      <section className="w-full bg-gradient-to-br from-[#f4f8fe] via-[#fffdf7] to-[#fef3c7]/60 text-[#18181b] relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center border-b border-blue-100/80">
        <h1 className="sr-only">About Paramhansa Yogananda Public Charitable Trust</h1>

        {/* Low-opacity Facebook community photo background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/images/about-hero-fb.jpg"
            alt=""
            className="w-full h-full object-cover object-[center_30%] opacity-[0.18]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#f4f8fe]/65 via-[#fffdf7]/55 to-[#fef3c7]/65" />
        </div>

        {/* Subtle Ambient Theme Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#003896]/6 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl" />

        {/* Subtle Low-Opacity Background Decorative Swirl / Sacred Geometry */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
          <svg className="w-full h-full" viewBox="0 0 800 800" fill="none" stroke="currentColor">
            <circle cx="400" cy="400" r="320" strokeWidth="2" strokeDasharray="8 8" />
            <circle cx="400" cy="400" r="230" strokeWidth="2" />
            <circle cx="400" cy="400" r="140" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M400,80 L400,720 M80,400 L720,400" strokeWidth="1.5" />
            <circle cx="400" cy="400" r="60" strokeWidth="2" />
          </svg>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">

              {/* Left Column (Content & Typography) */}
              <div className="lg:col-span-5 xl:col-span-5 space-y-6">

                {/* Main Headline (Bigger in 2 lines) */}
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Dedicated to sacred care,
                  <span className="block text-[#003896]">one mother at a time</span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans m-0 max-w-xl">
                  With our team of caregivers, doctors and volunteers, we turn abandoned lives into a cherished family, with loving attention for every mother.
                </p>

                {/* Action CTA Button — Matching Home Page Button exactly without Learn More */}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian')}
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md hover:scale-105 transition-all"
                  >
                    <span>Support Our Mothers</span>
                  </button>
                </div>

              </div>

              {/* Right Column (Hero Visual with exact ProStruct Overlaid Cards from Reference) */}
              <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-center lg:items-end">
                <div className="w-full max-w-[620px] relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 flex flex-col">

                  {/* Upper Section: Image with Docked Bottom Overlays */}
                  <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[400px]">
                    {/* Gentle, Serene Maa & Caregiver (about-hero-care.jpg) */}
                    <img
                      src="/images/about-hero-care.jpg"
                      alt="Sacred Maa and volunteer smiling warmly in Vrindavan"
                      className="w-full h-full object-cover object-top"
                    />

                    {/* Overlaid Cards directly touching the bottom of the photo */}
                    <div className="absolute bottom-0 right-0 z-20 flex items-stretch">
                      {/* Yellow Box: 3,100+ Mothers in Our Care */}
                      <div className="bg-[#facc15] text-[#18181b] p-4 sm:p-5 min-w-[145px] sm:min-w-[170px] flex flex-col justify-center">
                        <div className="text-2xl sm:text-3xl font-black leading-none font-sans">
                          3,100+
                        </div>
                        <div className="text-xs sm:text-[13px] text-[#18181b] font-bold mt-1.5 leading-tight font-sans">
                          Mothers in Our Care
                        </div>
                      </div>

                      {/* Frosted Glass Box: 4 Ashrams */}
                      <div className="backdrop-blur-md bg-white/25 sm:bg-white/30 text-white p-4 sm:p-5 min-w-[145px] sm:min-w-[170px] flex flex-col justify-center">
                        <div className="text-2xl sm:text-3xl font-extrabold leading-none font-sans drop-shadow-sm">
                          4 Ashrams
                        </div>
                        <div className="text-xs sm:text-[13px] text-white/95 font-semibold mt-1.5 leading-tight font-sans">
                          In Vrindavan
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lower Section (Directly underneath the photo): Navy Box + White Card */}
                  <div className="grid grid-cols-12 w-full z-20 shadow-md">
                    {/* Left: Website Royal Blue Box */}
                    <div className="col-span-5 sm:col-span-4 bg-[#003896] text-white p-4 sm:p-5 flex flex-col justify-center">
                      <div className="text-xl sm:text-2xl font-extrabold leading-none font-sans">
                        Aug 2015
                      </div>
                      <div className="text-xs sm:text-[13px] text-white/95 mt-1.5 font-medium leading-tight font-sans">
                        Serving Since
                      </div>
                    </div>

                    {/* Right: Clean White Card with Text & Circular Arrow Button */}
                    <div className="col-span-7 sm:col-span-8 bg-white text-slate-800 p-4 sm:p-5 flex items-center justify-between gap-3 border-t sm:border-t-0 sm:border-l border-slate-100">
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-snug m-0 font-medium font-sans">
                        Our dedicated caregivers provide 24/7 loving shelter, nutrition &amp; healthcare.
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenDonate('indian')}
                        className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-900 hover:bg-[#18181b] hover:text-white text-slate-700 flex items-center justify-center shrink-0 transition-all cursor-pointer group shadow-xs"
                        aria-label="Support Our Mission"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section — Inspired by Editorial Reference */}
      <section id="who-we-are" className="bg-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="site-container space-y-8 sm:space-y-10">

          {/* Top Row: Unified Two-Tone Editorial Header + Right Summary & Trust Badge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 sm:pb-8 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Sacred care, dignity &amp; love
                <span className="block text-[#64748b] font-light">
                  for Vrindavan’s destitute mothers
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end space-y-3">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                Founded in August 2015, Paramhansa Yogananda Public Charitable Trust provides 100% free food, medical care, shelter, and lifelong companionship.
              </p>
            </div>
          </div>

          {/* Bottom 4-Column Metric Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-4">
            {/* Stat 1 */}
            <div className="group space-y-3.5 pt-2">
              <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#003896] to-[#38bdf8] transition-all duration-300 group-hover:w-full" />
              <div className="main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading text-[#003896]">
                Aug 2015
              </div>
              <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                Since August 2015
              </p>
            </div>

            {/* Stat 2 */}
            <div className="group space-y-3.5 pt-2">
              <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#e65100] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              <div className="main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading text-[#e65100]">
                3,100+
              </div>
              <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                3,100+ mothers in our care
              </p>
            </div>

            {/* Stat 3 */}
            <div className="group space-y-3.5 pt-2">
              <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#002878] to-[#0d4cb5] transition-all duration-300 group-hover:w-full" />
              <div className="main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading text-[#002878]">
                4
              </div>
              <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                4 ashrams
              </p>
            </div>

            {/* Stat 4 */}
            <div className="group space-y-3.5 pt-2">
              <div className="h-[1.5px] w-16 rounded-full bg-gradient-to-r from-[#c89317] to-[#facc15] transition-all duration-300 group-hover:w-full" />
              <div className="main-heading !font-normal tracking-[-0.02em] leading-[1.2] font-heading text-[#c89317]">
                1.10 Lacs
              </div>
              <p className="text-sm text-[#475569] leading-relaxed font-sans m-0">
                free surgeries and hospitalisations
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Vision, Mission & Inspiration Section */}
      <section className="py-10 sm:py-12 px-4 bg-white">
        <div className="site-container space-y-6">
          {/* Top Row: Our Vision (Yellow) + Our Mission (Soft Stone) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Our Vision Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#002878] via-[#003896] to-[#002878] text-white p-7 sm:p-10 flex flex-col justify-center">
              {/* Background Watermark: VISION */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-3 right-5 text-right leading-[0.88] text-white/[0.12] font-sans uppercase tracking-[-0.03em]"
              >
                <span className="block text-[64px] sm:text-[80px] lg:text-[92px] font-black">
                  VISION
                </span>
              </div>

              <div className="relative z-10 flex-1 flex items-center py-4">
                <p
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  className="text-[24px] sm:text-[28px] lg:text-[30px] font-normal leading-[1.3] tracking-[-0.015em] text-white m-0"
                >
                  “All aged, abandoned and destitute people are enabled and empowered to live a life of dignity and self-respect.”
                </p>
              </div>
            </div>

            {/* Our Mission Card */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#f6f4f0] border border-slate-200/70 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              {/* Background Watermark: MISSION */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-4 right-6 text-right leading-[0.88] text-[#003896]/[0.09] font-sans uppercase tracking-[-0.03em]"
              >
                <span className="block text-[60px] sm:text-[78px] lg:text-[90px] font-black">
                  MISSION
                </span>
              </div>

              <div className="relative z-10">
                <h2 className="!text-[24px] sm:!text-[28px] font-medium tracking-[-0.02em] text-[#18181b] font-heading leading-snug m-0">
                  Serving with love, shelter &amp; free medical care
                </h2>
              </div>

              <div className="relative z-10 space-y-3">
                {[
                  'Provide a home to all abandoned, aged and destitute women, mainly widows.',
                  'Serve with love and compassion, and become a family to the abandoned elderly.',
                  'Make free or subsidised medical treatment available to all destitute people, including surgeries, transplants and treatment for life-threatening diseases.',
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-slate-200/70"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#facc15] text-[#18181b] text-xs font-bold flex items-center justify-center shrink-0 font-sans">
                      0{index + 1}
                    </span>
                    <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: Paramhansa Yogananda */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#F4F1EA] border border-slate-200/70 p-7 sm:p-10 lg:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-full max-w-[300px] flex items-center justify-center">
                  <img
                    src="/images/paramhansa-yogananda.png"
                    alt="Paramhansa Yogananda (1893–1952)"
                    style={{
                      maskImage: 'radial-gradient(ellipse 78% 82% at 50% 48%, #000 52%, transparent 98%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 78% 82% at 50% 48%, #000 52%, transparent 98%)',
                    }}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <h2
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  className="!text-[28px] sm:!text-[34px] font-normal tracking-[-0.02em] text-[#18181b] leading-tight m-0"
                >
                  Paramhansa Yogananda (1893–1952)
                </h2>

                <p className="text-slate-700 text-[16px] leading-relaxed m-0 font-sans">
                  Paramhansa Yogananda was the first yoga master of India to make his permanent home in the West. His <em>Autobiography of a Yogi</em>, the most-read spiritual classic, has inspired millions to realise their own inner divinity.
                </p>

                <div className="!mt-8 sm:!mt-10 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-3">
                  <div className="w-10 h-1 bg-[#facc15] rounded-full" />
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#003896] m-0 font-sans">
                    Of selfless service he said:
                  </p>
                  <blockquote
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-[18px] sm:text-[20px] italic font-normal leading-[1.45] text-[#18181b] m-0"
                  >
                    “As you forget self in service to others, you will find that, without seeking it, your own cup of happiness will be full.”
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Storyline (2015–2025) — Expanding Accordion Showcase (Fit to Screen) */}
      <section
        className="bg-[#F4F6FA] text-[#18181b] min-h-[calc(100vh-76px)] lg:h-[calc(100vh-76px)] flex items-center py-4 sm:py-6 px-4 sm:px-6 lg:px-8 overflow-hidden select-none border-y border-slate-200"
        onMouseEnter={() => setIsTimelinePaused(true)}
        onMouseLeave={() => setIsTimelinePaused(false)}
      >
        <div className="site-container max-w-6xl mx-auto w-full h-full flex items-center">
          {(() => {
            const current = STORYLINE_MILESTONES[activeMilestone];
            return (
              <div className="w-full lg:h-full max-h-[660px] flex flex-col rounded-3xl overflow-hidden bg-[#FACC15] border border-[#eab308] shadow-xl">
                {/* Upper Side: Expanding Accordion Photo Panels (fills remaining viewport height) */}
                <div className="flex flex-col md:flex-row h-[380px] md:h-auto md:flex-1 md:min-h-[260px] w-full divide-y md:divide-y-0 md:divide-x divide-white/10">
                  {STORYLINE_MILESTONES.map((item, idx) => {
                    const isActive = idx === activeMilestone;
                    const objPos =
                      item.year === '2017'
                        ? '75% 18%'
                        : item.year === '2020'
                          ? '72% 55%'
                          : item.year === '2025'
                            ? '70% 25%'
                            : 'center 18%';
                    return (
                      <div
                        key={item.year}
                        onClick={() => setActiveMilestone(idx)}
                        className={`relative overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                          ? 'flex-[6] md:flex-[5.5]'
                          : 'flex-[0.65] md:flex-[0.65] min-h-[42px] md:min-w-[54px] hover:flex-[0.95]'
                          }`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          style={{ objectPosition: objPos }}
                          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${isActive
                            ? 'scale-100 grayscale-0 brightness-100'
                            : 'scale-105 grayscale brightness-[0.45] hover:brightness-[0.7]'
                            }`}
                        />
                        <div
                          className={`absolute inset-0 transition-opacity duration-500 ${isActive
                            ? 'bg-gradient-to-t from-black/85 via-black/25 to-transparent'
                            : 'bg-black/35'
                            }`}
                        />

                        {/* Active Panel: Year + Uppercase Heading at Bottom-Left */}
                        {isActive ? (
                          <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8 space-y-1.5 animate-[fadeIn_0.45s_ease-out]">
                            <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#facc15] font-sans">
                              {item.year}
                            </span>
                            <h3
                              style={{ fontWeight: 300 }}
                              className="!text-base sm:!text-[19px] lg:!text-2xl !font-light uppercase tracking-wide text-white leading-tight m-0 font-heading"
                            >
                              {item.title}
                            </h3>
                          </div>
                        ) : (
                          /* Collapsed Strip: Year Label */
                          <div className="relative z-10 h-full flex items-center md:items-end justify-between md:justify-center px-4 md:px-0 md:pb-6">
                            <span className="text-xs sm:text-sm font-bold tracking-[0.18em] text-white/80 font-sans md:-rotate-90 md:origin-center whitespace-nowrap">
                              {item.year}
                            </span>
                            <span className="md:hidden text-xs font-medium text-white/60 truncate ml-3">
                              {item.title}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Side: Active Year, Description, Year Track & Prev — Next Control */}
                <div className="bg-[#FACC15] px-6 sm:px-8 py-4 sm:py-5 border-t border-[#eab308] space-y-3.5 shrink-0">
                  <div
                    key={current.year}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end animate-[fadeIn_0.35s_ease-out]"
                  >
                    <div className="lg:col-span-3 space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#003896] block">
                        Our Storyline
                      </span>
                      <div className="text-3xl sm:text-4xl font-black text-[#003896] tracking-tight font-heading leading-none">
                        {current.year}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-1.5">
                      <h4 className="text-base sm:text-lg font-bold text-[#18181b] m-0 font-heading">
                        {current.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#18181b]/90 leading-relaxed m-0 font-sans">
                        {current.description}
                      </p>
                    </div>

                    {/* Signature Prev — Next Control */}
                    <div className="lg:col-span-3 flex items-center lg:justify-end gap-3 text-xs font-bold tracking-wider uppercase">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMilestone((prev) =>
                            prev === 0 ? STORYLINE_MILESTONES.length - 1 : prev - 1
                          )
                        }
                        className="text-[#18181b]/70 hover:text-[#003896] transition-colors cursor-pointer bg-transparent border-0 p-0"
                      >
                        Prev
                      </button>
                      <span className="w-8 h-[1px] bg-[#18181b]/30" />
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMilestone((prev) => (prev + 1) % STORYLINE_MILESTONES.length)
                        }
                        className="text-[#18181b] hover:text-[#003896] transition-colors cursor-pointer bg-transparent border-0 p-0"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  {/* Interactive 2015 – 2025 Year Selector (Bottom Border Only) */}
                  <div className="flex items-center gap-4 pt-3 border-t border-[#18181b]/15 overflow-x-auto scrollbar-none">
                    {STORYLINE_MILESTONES.map((item, idx) => {
                      const active = idx === activeMilestone;
                      return (
                        <button
                          key={item.year}
                          type="button"
                          onClick={() => setActiveMilestone(idx)}
                          className={`px-1 py-1.5 bg-transparent rounded-none text-xs sm:text-sm font-bold transition-all cursor-pointer border-0 border-b-[1.5px] shrink-0 ${active
                            ? 'border-[#003896] text-[#003896]'
                            : 'border-[#18181b]/20 text-[#18181b]/70 hover:text-[#18181b] hover:border-[#18181b]/50'
                            }`}
                        >
                          {item.year}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Main Narrative & History */}
      <section className="py-10 sm:py-12 px-4">
        <div className="site-container space-y-10">

          {/* Row 4: Leadership & Seva Stewards — Artistic Brush-Stroke Card Style */}
          <div id="team" className="space-y-8 scroll-mt-28">
            {/* Section Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 sm:pb-8 border-b border-slate-200/80">
              <div className="lg:col-span-6">
                <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                  Meet our team
                  <span className="block text-[#64748b] font-light">
                    of Sacred Stewards
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-6 lg:flex lg:justify-end">
                <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                  Spiritual guides, trustees, and dedicated ground stewards serving Vrindavan’s elderly Mothers with transparent governance, selfless love, and lifelong devotion.
                </p>
              </div>
            </div>

            {/* Sticky Category Filter Bar: 100% opaque solid white with ample padding and z-index so content scrolling under never overlaps */}
            <div className="sticky top-[72px] sm:top-[82px] z-40 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300">
              <div className="flex items-center justify-center gap-2 sm:gap-8 max-w-5xl mx-auto overflow-x-auto scrollbar-none py-1 sm:py-1.5">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`relative py-3 px-3 sm:px-4 text-xs sm:text-sm font-sans transition-colors cursor-pointer bg-transparent border-0 shrink-0 ${activeCategory === 'all'
                    ? 'text-[#18181b] font-bold'
                    : 'text-slate-500 hover:text-slate-900 font-medium'
                    }`}
                >
                  <span>All</span>
                  {activeCategory === 'all' && (
                    <span className="absolute bottom-0 inset-x-1 sm:inset-x-2 h-[3.5px] bg-[#18181b] rounded-t-sm" />
                  )}
                </button>
                {TEAM_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`relative py-3 px-3 sm:px-4 text-xs sm:text-sm font-sans transition-colors cursor-pointer bg-transparent border-0 shrink-0 ${isActive
                        ? 'text-[#18181b] font-bold'
                        : 'text-slate-500 hover:text-slate-900 font-medium'
                        }`}
                    >
                      <span>
                        {cat.title} {cat.accentWord}
                      </span>
                      {isActive && (
                        <span className="absolute bottom-0 inset-x-1 sm:inset-x-2 h-[3.5px] bg-[#18181b] rounded-t-sm" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Team Members Grid & Carousels by Category with Generous Top Padding */}
            <div className="space-y-14 pt-8 sm:pt-12">
              {TEAM_CATEGORIES.filter((category) =>
                activeCategory === 'all' ? true : category.id === activeCategory
              ).map((category, catIdx) => (
                <div key={category.id} className="space-y-6">
                  {/* Category Title & Subtitle */}
                  <div className="border-b border-slate-200/80 pb-3">
                    <h3 className="!text-[22px] sm:!text-[25px] font-medium tracking-[-0.015em] text-[#18181b] font-heading m-0">
                      {category.title}{' '}
                      <span className="text-[#003896]">{category.accentWord}</span>
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed m-0 font-sans mt-1">
                      {category.subtitle}
                    </p>
                  </div>

                  {/* For Our Management: 3-Slide View */}
                  {category.id === 'our-management' ? (
                    <ManagementCarousel
                      members={category.members}
                      onSelectMember={setSelectedMember}
                      startIndex={catIdx * 4}
                    />
                  ) : (
                    /* Clean Uniform Cards Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                      {category.members.map((member, memberIdx) => (
                        <TeamMemberCard
                          key={member.id}
                          member={member}
                          paletteIndex={catIdx * 4 + memberIdx}
                          onSelectMember={setSelectedMember}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Member Full Bio Modal - Portalled directly to document.body so it is always centered in current viewport */}
          {selectedMember && typeof document !== 'undefined' && createPortal(
            <div
              className="fixed inset-0 z-[9999] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setSelectedMember(null)}
              style={{ minHeight: '100vh', width: '100vw' }}
            >
              <div
                className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-5 my-auto max-h-[85vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close biography"
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer border-0"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 pr-10">
                  {selectedMember.image ? (
                    <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl overflow-hidden shrink-0 shadow-md bg-slate-100">
                      <img
                        src={selectedMember.image}
                        alt={selectedMember.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-gradient-to-br ${selectedMember.avatarBg} text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-md`}
                    >
                      {selectedMember.initials}
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#18181b] m-0 font-heading">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#003896] m-0 font-sans">
                      {selectedMember.role}
                    </p>
                  </div>
                </div>

                <div className="h-[1px] bg-slate-200" />

                <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed m-0 font-sans">
                  {selectedMember.bio}
                </p>
              </div>
            </div>,
            document.body
          )}

          {/* Row 5: Governance & Legal Integrity */}
        </div>
      </section>
    </div>
  );
};

