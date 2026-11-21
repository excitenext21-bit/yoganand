import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Heart, X, Quote, ArrowRight } from 'lucide-react';
import { TEAM_CATEGORIES, type TeamMember } from '../data/teamData';

// Authentic jagged torn paper paths matching the home page ripped-photo silhouette
const TORN_PAPER_PATHS = [
  'M 14 11 L 24 14 L 33 15 L 43 18 L 53 13 L 62 14 L 72 15 L 81 16 L 91 18 L 101 12 L 110 14 L 120 16 L 130 10 L 139 17 L 149 15 L 159 13 L 168 14 L 178 13 L 187 15 L 197 17 L 207 16 L 216 12 L 226 16 L 231 14 L 232 23 L 224 33 L 224 42 L 225 51 L 230 61 L 221 70 L 230 80 L 229 89 L 227 98 L 228 108 L 226 117 L 225 126 L 231 136 L 231 145 L 226 154 L 227 164 L 222 173 L 228 182 L 228 192 L 222 201 L 221 211 L 228 220 L 232 229 L 223 239 L 226 248 L 231 257 L 224 267 L 224 276 L 226 276 L 216 274 L 207 274 L 197 271 L 187 277 L 178 274 L 168 277 L 159 276 L 149 275 L 139 273 L 130 272 L 120 279 L 110 272 L 101 277 L 91 271 L 81 273 L 72 279 L 62 278 L 53 280 L 43 271 L 33 281 L 24 274 L 14 276 L 14 276 L 18 267 L 12 257 L 18 248 L 10 239 L 15 229 L 10 220 L 13 211 L 20 201 L 13 192 L 16 182 L 20 173 L 12 164 L 15 154 L 11 145 L 11 136 L 17 126 L 18 117 L 16 108 L 20 98 L 16 89 L 9 80 L 14 70 L 15 61 L 15 51 L 20 42 L 13 33 L 12 23 L 20 14 Z',
  'M 14 14 L 24 13 L 33 9 L 43 19 L 53 10 L 62 12 L 72 15 L 81 18 L 91 10 L 101 17 L 110 17 L 120 18 L 130 16 L 139 15 L 149 15 L 159 14 L 168 12 L 178 15 L 187 14 L 197 9 L 207 13 L 216 18 L 226 12 L 230 14 L 221 23 L 223 33 L 220 42 L 226 51 L 222 61 L 225 70 L 220 80 L 231 89 L 229 98 L 222 108 L 220 117 L 223 126 L 223 136 L 230 145 L 228 154 L 225 164 L 230 173 L 229 182 L 221 192 L 226 201 L 228 211 L 221 220 L 230 229 L 231 239 L 229 248 L 230 257 L 220 267 L 229 276 L 226 271 L 216 274 L 207 271 L 197 271 L 187 271 L 178 272 L 168 276 L 159 276 L 149 279 L 139 271 L 130 280 L 120 272 L 110 279 L 101 274 L 91 271 L 81 274 L 72 272 L 62 278 L 53 279 L 43 273 L 33 274 L 24 273 L 14 277 L 13 276 L 10 267 L 11 257 L 11 248 L 11 239 L 12 229 L 18 220 L 9 211 L 12 201 L 19 192 L 14 182 L 11 173 L 15 164 L 19 154 L 11 145 L 19 136 L 10 126 L 12 117 L 10 108 L 18 98 L 18 89 L 20 80 L 17 70 L 12 61 L 16 51 L 11 42 L 19 33 L 10 23 L 14 14 Z',
  'M 14 17 L 24 12 L 33 16 L 43 10 L 53 9 L 62 20 L 72 14 L 81 20 L 91 12 L 101 12 L 110 11 L 120 15 L 130 12 L 139 14 L 149 18 L 159 15 L 168 16 L 178 19 L 187 18 L 197 15 L 207 15 L 216 10 L 226 17 L 228 14 L 227 23 L 222 33 L 221 42 L 221 51 L 224 61 L 231 70 L 222 80 L 225 89 L 228 98 L 223 108 L 232 117 L 226 126 L 226 136 L 230 145 L 225 154 L 223 164 L 222 173 L 232 182 L 231 192 L 221 201 L 221 211 L 225 220 L 231 229 L 223 239 L 227 248 L 230 257 L 220 267 L 225 276 L 226 280 L 216 279 L 207 271 L 197 273 L 187 274 L 178 279 L 168 279 L 159 277 L 149 275 L 139 276 L 130 275 L 120 277 L 110 271 L 101 278 L 91 272 L 81 278 L 72 280 L 62 271 L 53 271 L 43 275 L 33 275 L 24 271 L 14 273 L 19 276 L 18 267 L 14 257 L 15 248 L 16 239 L 9 229 L 14 220 L 13 211 L 18 201 L 17 192 L 19 182 L 14 173 L 17 164 L 10 154 L 13 145 L 19 136 L 14 126 L 14 117 L 15 108 L 11 98 L 16 89 L 15 80 L 18 70 L 18 61 L 19 51 L 14 42 L 10 33 L 11 23 L 19 14 Z',
  'M 14 14 L 24 16 L 33 12 L 43 18 L 53 19 L 62 18 L 72 13 L 81 11 L 91 17 L 101 14 L 110 11 L 120 20 L 130 12 L 139 19 L 149 14 L 159 10 L 168 19 L 178 12 L 187 14 L 197 17 L 207 18 L 216 11 L 226 13 L 224 14 L 224 23 L 223 33 L 220 42 L 221 51 L 226 61 L 231 70 L 232 80 L 221 89 L 222 98 L 230 108 L 231 117 L 226 126 L 230 136 L 228 145 L 225 154 L 226 164 L 228 173 L 222 182 L 228 192 L 231 201 L 222 211 L 228 220 L 231 229 L 223 239 L 228 248 L 226 257 L 227 267 L 231 276 L 226 273 L 216 280 L 207 279 L 197 272 L 187 277 L 178 271 L 168 279 L 159 273 L 149 277 L 139 278 L 130 272 L 120 271 L 110 275 L 101 271 L 91 272 L 81 275 L 72 273 L 62 275 L 53 279 L 43 273 L 33 279 L 24 277 L 14 274 L 14 276 L 17 267 L 17 257 L 17 248 L 12 239 L 13 229 L 18 220 L 11 211 L 14 201 L 12 192 L 12 182 L 18 173 L 11 164 L 10 154 L 13 145 L 18 136 L 13 126 L 12 117 L 9 108 L 11 98 L 18 89 L 17 80 L 14 70 L 15 61 L 13 51 L 11 42 L 11 33 L 18 23 L 18 14 Z',
];

// Pastel canvas card palettes matching the "Our Inspiring Mottoes" ethos style
const MOTTO_CARD_PALETTES = [
  { bg: '#dbeafe', textColor: '#1e3a8a', roleColor: '#1d4ed8' }, // Soft Blue
  { bg: '#dcfce7', textColor: '#14532d', roleColor: '#15803d' }, // Soft Mint
  { bg: '#fef9c3', textColor: '#713f12', roleColor: '#a16207' }, // Soft Warm Amber
  { bg: '#f3e8ff', textColor: '#581c87', roleColor: '#7e22ce' }, // Soft Lavender
  { bg: '#fef08a', textColor: '#854d0e', roleColor: '#ca8a04' }, // Soft Sunbeam
  { bg: '#ffe4e6', textColor: '#881337', roleColor: '#be123c' }, // Soft Rose
  { bg: '#ccfbf1', textColor: '#115e59', roleColor: '#0f766e' }, // Soft Turquoise
  { bg: '#ffedd5', textColor: '#9a3412', roleColor: '#c2410c' }, // Soft Peach/Terracotta
  { bg: '#e0e7ff', textColor: '#3730a3', roleColor: '#4338ca' }, // Soft Indigo
];

const STORYLINE_MILESTONES = [
  {
    year: '2015',
    title: 'Founding & First Care Homes',
    description:
      'Started 4 care homes, developed 1 distribution center for milk, vegetables & rations, and launched medical treatment for all destitute.',
    image: '/images/hero-seva.jpg',
    alt: 'First care homes and ration distribution in Vrindavan (2015)',
    position: 'top' as const,
  },
  {
    year: '2016',
    title: 'Expanding Reach & Ambulances',
    description:
      'Added 4 new distribution centers, acquired 2 newly purchased ambulances, and initiated scholarships for underprivileged students.',
    image: '/images/aarogyavardhan.jpg',
    alt: 'Ambulance and healthcare expansion (2016)',
    position: 'bottom' as const,
  },
  {
    year: '2017',
    title: 'Physiotherapy & Mobility Care',
    description:
      'A dedicated physiotherapy unit was established in 2017 for both community and ashram mothers.',
    image: '/images/mata-happy-2.jpg',
    alt: 'Physiotherapy unit for community and ashram mothers (2017)',
    position: 'top' as const,
  },
  {
    year: '2020',
    title: 'Pashu Seva & COVID-19 Safety',
    description:
      'Introduced 15-minute massages, active ageing & Pashu Seva; implemented full COVID vaccinations and safety protocols keeping all mothers safe.',
    image: '/images/pashu-seva.jpg',
    alt: 'Pashu Seva and holistic care (2020)',
    position: 'bottom' as const,
  },
  {
    year: '2021',
    title: 'Circle of Love & Home Visits',
    description:
      'Launched Circle of Love online volunteering, grew community home visits from 6 to 28 members twice weekly, and offered Hindi & English education for staff.',
    image: '/images/circle-of-love.jpg',
    alt: 'Circle of Love community and volunteering (2021)',
    position: 'top' as const,
  },
  {
    year: '2022',
    title: 'Seva Pilgrimages & Digital App',
    description:
      'Launched On-Site Seva Pilgrimages & International Exchange Volunteering, released our mobile application, and assisted mothers with government pensions.',
    image: '/images/matri-seva.jpg',
    alt: 'On-Site Seva Pilgrimages and digital outreach (2022)',
    position: 'bottom' as const,
  },
];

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
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const didDragRef = useRef(false);

  // Auto-scroll loop: continuous right-to-left motion
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animId: number;
    const speed = 0.85; // smooth speed ~50px/sec at 60fps

    const step = () => {
      if (!isHovered && !isDraggingRef.current && el) {
        el.scrollLeft += speed;
        // Seamless wrap when reaching half-point of duplicated members
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
    el.style.cursor = 'grabbing';
    el.style.userSelect = 'none';
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = containerRef.current;
    if (!el) return;
    const deltaX = e.clientX - startXRef.current;
    if (Math.abs(deltaX) > 4) {
      didDragRef.current = true;
    }
    el.scrollLeft = startScrollLeftRef.current - deltaX;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    const el = containerRef.current;
    if (el) {
      el.style.cursor = 'grab';
      el.style.removeProperty('user-select');
    }
  };

  // Duplicate items for infinite seamless scroll
  const displayMembers = [...members, ...members];

  return (
    <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          isDraggingRef.current = false;
        }}
        className="flex items-stretch gap-6 overflow-x-auto scrollbar-none py-4 cursor-grab select-none"
        style={{ scrollBehavior: 'auto', WebkitOverflowScrolling: 'touch' }}
      >
        {displayMembers.map((member, idx) => {
          const globalIdx = startIndex + idx;
          const tornPath = TORN_PAPER_PATHS[globalIdx % TORN_PAPER_PATHS.length];
          const palette = MOTTO_CARD_PALETTES[globalIdx % MOTTO_CARD_PALETTES.length];

          return (
            <div
              key={`${member.id}-${idx}`}
              onClick={() => {
                if (!didDragRef.current && member.bio) {
                  onSelectMember(member);
                }
              }}
              style={{ backgroundColor: palette.bg }}
              className={`w-[275px] sm:w-[300px] shrink-0 rounded-3xl p-6 sm:p-7 min-h-[480px] flex flex-col justify-between relative overflow-hidden group shadow-[0_2px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5 border-0 ${
                member.bio ? 'cursor-pointer' : ''
              }`}
            >
              {/* Top Row: Quote Icon */}
              <div className="flex justify-end items-center">
                <Quote className="w-4 h-4 opacity-50 group-hover:scale-110 group-hover:opacity-80 transition-all" />
              </div>

              {/* Center: Torn-Paper Photo Effect */}
              <div className="relative w-full max-w-[200px] aspect-[4/5] mx-auto my-3 flex items-center justify-center">
                {member.image ? (
                  <div className="relative w-full h-full flex items-center justify-center drop-shadow-md">
                    <svg
                      viewBox="0 0 240 290"
                      className="w-full h-full overflow-visible transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    >
                      <defs>
                        <clipPath id={`mgmt-torn-clip-${idx}`}>
                          <path d={tornPath} />
                        </clipPath>
                      </defs>
                      <path d={tornPath} fill="#ffffff" />
                      <image
                        href={member.image}
                        x="5"
                        y="5"
                        width="230"
                        height="280"
                        preserveAspectRatio="xMidYMin slice"
                        clipPath={`url(#mgmt-torn-clip-${idx})`}
                      />
                    </svg>
                  </div>
                ) : (
                  <div
                    className={`w-32 h-40 rounded-2xl bg-gradient-to-br ${member.avatarBg} text-white font-bold text-2xl flex items-center justify-center shadow-md`}
                  >
                    {member.initials}
                  </div>
                )}
              </div>

              {/* Bottom Member Identity */}
              <div className="space-y-1 pt-2">
                <h4
                  style={{ color: palette.textColor }}
                  className="font-serif text-[18px] sm:text-[19px] font-bold leading-snug tracking-[-0.01em] m-0 line-clamp-1"
                >
                  {member.name}
                </h4>
                <p
                  style={{ color: palette.roleColor }}
                  className="text-[11px] sm:text-xs font-bold uppercase tracking-wider font-sans m-0 line-clamp-1"
                >
                  {member.role}
                </p>
                <p className="text-xs sm:text-[13px] font-medium text-slate-700/85 font-sans leading-relaxed line-clamp-2 m-0 mt-1">
                  {member.bio ||
                    'Serving Vrindavan’s elderly mothers with love, dedication, and selfless daily care.'}
                </p>
                {member.bio && (
                  <span
                    style={{ color: palette.roleColor }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold underline underline-offset-4 mt-2 font-sans opacity-90 group-hover:opacity-100"
                  >
                    Read more &rarr;
                  </span>
                )}
              </div>
            </div>
          );
        })}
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
  const [dragDeltaY, setDragDeltaY] = useState<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartYRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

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

  // Auto-rotate timeline every 4.5 seconds unless hovered or dragging
  useEffect(() => {
    if (isTimelinePaused) return;
    const timer = setInterval(() => {
      setActiveMilestone((prev) => (prev + 1) % STORYLINE_MILESTONES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isTimelinePaused]);

  const handleTimelinePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartYRef.current = e.clientY;
    setIsTimelinePaused(true);
  };

  const handleTimelinePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const delta = e.clientY - dragStartYRef.current;
    if (Math.abs(delta) > 6) {
      if (!didDragRef.current) {
        didDragRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unavailable
        }
      }
      setDragDeltaY(delta);
    }
  };

  const handleTimelinePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
    const threshold = 40;
    if (dragDeltaY <= -threshold) {
      setActiveMilestone((prev) => (prev + 1) % STORYLINE_MILESTONES.length);
    } else if (dragDeltaY >= threshold) {
      setActiveMilestone((prev) =>
        prev === 0 ? STORYLINE_MILESTONES.length - 1 : prev - 1
      );
    }
    setDragDeltaY(0);
    setIsTimelinePaused(false);
  };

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
      <section className="w-full bg-[#faf9f6] text-[#18181b] relative overflow-hidden pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 border-b border-slate-200/60">
        <h1 className="sr-only">About Paramhansa Yogananda Public Charitable Trust</h1>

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
                <h1 className="text-3xl sm:text-5xl lg:text-[50px] xl:text-[56px] font-black tracking-[-0.035em] text-[#111827] leading-[1.08] font-sans m-0">
                  Dedicated to Sacred Care,
                  <br />
                  One Mata at a Time!
                </h1>

                <p className="text-slate-600 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans m-0 max-w-xl">
                  With our team of compassionate caregivers, doctors and volunteers, we transform abandoned lives into cherished family—paying loving attention to every Mata along the way.
                </p>

                {/* Action CTA Button — Matching Home Page Button exactly without Learn More */}
                <div className="pt-2">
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
                    {/* Gentle, Serene Smiling Mata (hero-slide2.jpg) */}
                    <img
                      src="/images/hero-slide2.jpg"
                      alt="Sacred Mata in Vrindavan smiling peacefully with folded hands"
                      className="w-full h-full object-cover object-top"
                    />

                    {/* Overlaid Cards directly touching the bottom of the photo */}
                    <div className="absolute bottom-0 right-0 z-20 flex items-stretch">
                      {/* Yellow Box: 1,500+ Mothers Supported Daily */}
                      <div className="bg-[#facc15] text-[#18181b] p-4 sm:p-5 min-w-[145px] sm:min-w-[170px] flex flex-col justify-center">
                        <div className="text-2xl sm:text-3xl font-black leading-none font-sans">
                          1,500+
                        </div>
                        <div className="text-xs sm:text-[13px] text-[#18181b] font-bold mt-1.5 leading-tight font-sans">
                          Mothers Supported Daily
                        </div>
                      </div>

                      {/* Frosted Glass Box: 10+ Years of Sacred Seva */}
                      <div className="backdrop-blur-md bg-white/25 sm:bg-white/30 text-white p-4 sm:p-5 min-w-[145px] sm:min-w-[170px] flex flex-col justify-center">
                        <div className="text-2xl sm:text-3xl font-extrabold leading-none font-sans drop-shadow-sm">
                          10+
                        </div>
                        <div className="text-xs sm:text-[13px] text-white/95 font-semibold mt-1.5 leading-tight font-sans">
                          Years of Sacred Seva
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lower Section (Directly underneath the photo): Taupe Box + White Card */}
                  <div className="grid grid-cols-12 w-full z-20 shadow-md">
                    {/* Left: Taupe / Earthy Sand Box (5,000+ Cataract Surgeries) */}
                    <div className="col-span-5 sm:col-span-4 bg-[#c5ad96] text-white p-4 sm:p-5 flex flex-col justify-center">
                      <div className="text-2xl sm:text-3xl font-extrabold leading-none font-sans">
                        5,000+
                      </div>
                      <div className="text-xs sm:text-[13px] text-white/95 mt-1.5 font-medium leading-tight font-sans">
                        Free Cataract Surgeries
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
      <section id="who-we-are" className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="site-container space-y-12 sm:space-y-16">
          
          {/* Top Row: Left Headline & Subtext + Right Star Rating Badge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-9 space-y-5">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-[#111827] tracking-[-0.03em] leading-[1.14] font-sans m-0">
                We are passionate about sacred care, dignity &amp; lifelong family for Vrindavan’s destitute mothers.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-3xl font-sans m-0">
                Founded in August 2015, Paramhansa Yogananda Public Charitable Trust is committed to providing 100% free food, round-the-clock medical care, shelter, and loving companionship—ensuring every abandoned Mata in holy Vrindavan and Radhakund is cherished as family.
              </p>
            </div>

            {/* Right Pill Badge (Rating / Trust) */}
            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-slate-200/80 text-xs sm:text-[13px] font-semibold text-slate-800 font-sans">
                <div className="flex text-amber-400 text-xs gap-0.5">
                  {'★★★★★'}
                </div>
                <span>4.97/5 trust rating</span>
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Metric Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pt-8 sm:pt-12 border-t border-slate-100">
            {/* Stat 1 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111827] tracking-tight leading-none font-sans">
                100%
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed font-sans m-0">
                Direct free Seva with zero administrative deduction on food &amp; healthcare.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111827] tracking-tight leading-none font-sans">
                10+
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed font-sans m-0">
                Years of continuous sacred service across Vrindavan &amp; Radhakund.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111827] tracking-tight leading-none font-sans">
                1,500+
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed font-sans m-0">
                Elderly, abandoned Matas supported daily with warm meals &amp; shelter.
              </p>
            </div>

            {/* Stat 4 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111827] tracking-tight leading-none font-sans">
                5,000+
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed font-sans m-0">
                Free cataract surgeries &amp; emergency hospital treatments completed.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Vision, Mission & Inspiration Section */}
      <section className="py-12 sm:py-16 px-4 bg-white">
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
                  “All aged, abandoned, destitute are enabled and empowered to live a life of dignity and self-respect.”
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
                  'Provide a home to all abandoned, aged, destitute women, mainly widows.',
                  'Serve with love and compassion and become a family to the abandoned elderly.',
                  'Make available free/subsidized medical treatment, including surgeries, transplants and treatment for life-threatening diseases, to all Destitute.',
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

          {/* Bottom Row: Inspiration — Paramhansa Yogananda */}
          <div className="rounded-2xl sm:rounded-3xl bg-[#F4F1EA] border border-slate-200/70 p-7 sm:p-10 lg:p-12 relative overflow-hidden">
            {/* Background Watermark: INSPIRATION */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-2 right-6 text-right leading-[0.88] text-[#18181b]/[0.06] font-sans uppercase tracking-[-0.03em]"
            >
              <span className="block text-[52px] sm:text-[74px] lg:text-[92px] font-black">
                INSPIRATION
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#e65100] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#18181b] font-sans">
                    INSPIRATION
                  </span>
                </div>

                <h2
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  className="!text-[28px] sm:!text-[34px] font-normal tracking-[-0.02em] text-[#18181b] leading-tight m-0"
                >
                  Paramhansa Yogananda (1893–1952)
                </h2>

                <p className="text-slate-700 text-sm sm:text-[15.5px] leading-relaxed m-0 font-sans">
                  Paramhansa Yogananda, 1893–1952, was the first yoga master of India to take up permanent residence in the West. Yogananda authored the <em>Autobiography of a Yogi</em>, the most-read spiritual masterpiece. The book has inspired and continues to inspire millions with a realization of their innate Divinity.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                  <div className="w-10 h-1 bg-[#facc15] rounded-full" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#003896] m-0 font-sans">
                    On selfless service, he said:
                  </p>
                  <blockquote
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                    className="text-[19px] sm:text-[22px] italic font-normal leading-[1.4] text-[#18181b] m-0"
                  >
                    “As you forget self in service to others, you will find that, without seeking it, your own cup of happiness will be full.”
                  </blockquote>
                  <div className="text-xs font-semibold text-slate-500 font-sans">
                    — Paramhansa Yogananda
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Storyline — 6-Blade Radial Pinwheel Collage Timeline (Fit to Screen) */}
      <section
        className="bg-[#405527] text-white min-h-[calc(100vh-68px)] sm:min-h-[calc(100vh-76px)] flex items-center justify-center py-8 sm:py-10 lg:py-12 overflow-hidden select-none border-y border-white/10 relative"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #49632d 0%, #405527 65%, #364820 100%)',
        }}
        onMouseEnter={() => setIsTimelinePaused(true)}
        onMouseLeave={() => {
          if (!isDraggingRef.current) setIsTimelinePaused(false);
        }}
      >
        {/* Visible Ornamental Sacred Pattern on Green Background */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
          {/* Repeating Sacred Jaali Lattice Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-85">
            <defs>
              <pattern id="storylineJaaliPattern" width="56" height="56" patternUnits="userSpaceOnUse">
                {/* Diagonal Diamond Lattice */}
                <path
                  d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1.2"
                />
                {/* Secondary Inset Diamond */}
                <path
                  d="M 28 8 L 48 28 L 28 48 L 8 28 Z"
                  fill="none"
                  stroke="rgba(250, 204, 21, 0.18)"
                  strokeWidth="0.9"
                  strokeDasharray="2 3"
                />
                {/* Corner Floral Rays */}
                <path
                  d="M 0 0 L 14 14 M 56 0 L 42 14 M 0 56 L 14 42 M 56 56 L 42 42"
                  stroke="rgba(255, 255, 255, 0.11)"
                  strokeWidth="1"
                />
                {/* Center Sacred Floret */}
                <circle cx="28" cy="28" r="5" fill="none" stroke="rgba(250, 204, 21, 0.35)" strokeWidth="1.2" />
                <circle cx="28" cy="28" r="1.8" fill="rgba(250, 204, 21, 0.45)" />

                {/* Corner Joint Nodes */}
                <circle cx="0" cy="0" r="3" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1" />
                <circle cx="56" cy="0" r="3" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1" />
                <circle cx="0" cy="56" r="3" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1" />
                <circle cx="56" cy="56" r="3" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#storylineJaaliPattern)" />
          </svg>

          {/* Large Concentric Sacred Mandala Aura behind the timeline pinwheel */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-[29%] w-[720px] h-[720px] pointer-events-none opacity-30">
            <svg viewBox="0 0 720 720" className="w-full h-full">
              <circle cx="360" cy="360" r="140" fill="none" stroke="#facc15" strokeWidth="1.2" strokeDasharray="4 6" />
              <circle cx="360" cy="360" r="190" fill="none" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
              <circle cx="360" cy="360" r="240" fill="none" stroke="#facc15" strokeWidth="1.4" strokeDasharray="6 8" />
              <circle cx="360" cy="360" r="290" fill="none" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 5" />
              <circle cx="360" cy="360" r="340" fill="none" stroke="#facc15" strokeWidth="1" strokeOpacity="0.3" />
            </svg>
          </div>

          {/* Subtle Radial Vignette to keep content readable */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(30, 42, 16, 0.5) 100%)',
            }}
          />
        </div>

        <div className="site-container px-4 sm:px-6 w-full relative z-10">
          {(() => {
            const current = STORYLINE_MILESTONES[activeMilestone];
            const cx = 300;
            const cy = 300;
            const rInner = 104;
            const rOuter = 262;
            const pinwheelShift = 15;

            const blades = STORYLINE_MILESTONES.map((item, idx) => {
              const startDeg = -90 + idx * 60 + 2.2;
              const endDeg = -90 + (idx + 1) * 60 - 2.2;
              const startRad = (startDeg * Math.PI) / 180;
              const endRad = (endDeg * Math.PI) / 180;
              const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;

              // Tangential offset creates the exact 6-fold stepped pinwheel silhouette
              const ocx = cx + Math.cos(startRad) * pinwheelShift;
              const ocy = cy + Math.sin(startRad) * pinwheelShift;

              const x1 = ocx + rOuter * Math.cos(startRad);
              const y1 = ocy + rOuter * Math.sin(startRad);
              const x2 = ocx + rOuter * Math.cos(endRad);
              const y2 = ocy + rOuter * Math.sin(endRad);
              const x3 = ocx + rInner * Math.cos(endRad);
              const y3 = ocy + rInner * Math.sin(endRad);
              const x4 = ocx + rInner * Math.cos(startRad);
              const y4 = ocy + rInner * Math.sin(startRad);

              const pathD = `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;

              const midR = (rInner + rOuter) / 2;
              const imgCx = ocx + midR * Math.cos(midRad);
              const imgCy = ocy + midR * Math.sin(midRad);

              const labelR = rOuter - 28;
              const labelX = ocx + labelR * Math.cos(midRad);
              const labelY = ocy + labelR * Math.sin(midRad);

              return { item, idx, pathD, imgCx, imgCy, labelX, labelY };
            });

            return (
              <div
                onPointerDown={handleTimelinePointerDown}
                onPointerMove={handleTimelinePointerMove}
                onPointerUp={handleTimelinePointerUp}
                onPointerCancel={handleTimelinePointerUp}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left/Center (7 cols): 6-Blade Radial Pinwheel Photo Collage */}
                <div className="lg:col-span-7 flex items-center justify-center">
                  <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] xl:max-w-[490px] aspect-square cursor-grab active:cursor-grabbing">
                    <svg
                      viewBox="0 0 600 600"
                      className="w-full h-full overflow-visible drop-shadow-lg"
                      role="img"
                      aria-label="Our Storyline 2015 to 2022 radial pinwheel timeline"
                    >
                      <defs>
                        {blades.map(({ idx, pathD }) => (
                          <clipPath key={`clip-${idx}`} id={`storyline-blade-${idx}`}>
                            <path d={pathD} />
                          </clipPath>
                        ))}
                      </defs>

                      {blades.map(({ item, idx, pathD, imgCx, imgCy, labelX, labelY }) => {
                        const isActive = idx === activeMilestone;
                        return (
                          <g
                            key={item.year}
                            onClick={() => {
                              if (!didDragRef.current) {
                                setActiveMilestone(idx);
                              }
                            }}
                            className="cursor-pointer transition-all duration-500"
                          >
                            {/* Dark olive blade base */}
                            <path d={pathD} fill="#2f3e1b" />

                            {/* Upright milestone photograph clipped to blade */}
                            <image
                              href={item.image}
                              x={imgCx - 135}
                              y={imgCy - 135}
                              width="270"
                              height="270"
                              preserveAspectRatio="xMidYMin slice"
                              clipPath={`url(#storyline-blade-${idx})`}
                              style={{
                                filter: isActive
                                  ? 'grayscale(0%) contrast(1.05)'
                                  : 'grayscale(100%) brightness(0.85) opacity(0.72)',
                                transition: 'filter 0.45s ease',
                              }}
                            />

                            {/* Year Pill on Each Blade */}
                            <g transform={`translate(${labelX}, ${labelY})`}>
                              <rect
                                x="-24"
                                y="-12"
                                width="48"
                                height="24"
                                rx="12"
                                fill={isActive ? '#facc15' : 'rgba(24,24,27,0.78)'}
                              />
                              <text
                                x="0"
                                y="4"
                                textAnchor="middle"
                                fontSize="11"
                                fontWeight="700"
                                fontFamily="Plus Jakarta Sans, sans-serif"
                                fill={isActive ? '#18181b' : '#ffffff'}
                              >
                                {item.year}
                              </text>
                            </g>
                          </g>
                        );
                      })}

                      {/* Perfect Center Circle */}
                      <circle cx={cx} cy={cy} r={116} fill="#3b4d24" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                    </svg>

                    {/* Center Pinwheel Eye — Editorial Quote / Active Year & Title */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="w-[170px] sm:w-[196px] text-center px-3 space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#facc15] font-sans">
                          {current.year}
                        </div>
                        <p
                          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                          className="text-[16px] sm:text-[19px] font-normal leading-[1.28] text-white m-0"
                        >
                          {current.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column (5 cols): Active Milestone Narrative & Year Selector */}
                <div key={current.year} className="lg:col-span-5 space-y-6 animate-[fadeIn_0.35s_ease-out]">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 bg-[#facc15] text-[#18181b] px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase font-sans">
                      Our Storyline • {current.year}
                    </div>
                    <h3
                      style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                      className="!text-[26px] sm:!text-[32px] font-normal tracking-[-0.015em] text-white leading-snug m-0"
                    >
                      {current.title}
                    </h3>
                    <p className="text-emerald-50/90 text-sm sm:text-[15px] lg:text-[15.5px] leading-relaxed font-sans m-0">
                      {current.description}
                    </p>
                  </div>

                  {/* Quick Year Selector Pills: Single-Line Low-to-High (2015 to 2022) */}
                  <div className="flex items-center gap-1.5 sm:gap-2 pt-2 overflow-x-auto scrollbar-none">
                    {STORYLINE_MILESTONES.map((item, idx) => {
                      const isActive = idx === activeMilestone;
                      return (
                        <button
                          key={item.year}
                          type="button"
                          onClick={() => setActiveMilestone(idx)}
                          className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold font-sans transition-all cursor-pointer border shrink-0 ${
                            isActive
                              ? 'bg-[#facc15] text-[#18181b] border-[#facc15] shadow-md font-bold'
                              : 'bg-white/10 text-white/90 border-white/20 hover:bg-white/20 hover:text-white'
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
      <section className="py-16 px-4">
        <div className="site-container space-y-16">

          {/* Row 4: Leadership & Seva Stewards — Artistic Brush-Stroke Card Style */}
          <div id="team" className="space-y-8 scroll-mt-28">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <h2 className="!text-[30px] sm:!text-[38px] lg:!text-[42px] font-medium tracking-[-0.02em] text-[#18181b] font-heading leading-tight m-0">
                Meet our team
              </h2>
              <p className="text-slate-600 text-sm sm:text-[16px] leading-relaxed max-w-2xl mx-auto font-sans m-0">
                Spiritual guides, trustees, and dedicated ground stewards serving Vrindavan’s elderly Matas with transparent governance, selfless love, and lifelong devotion.
              </p>
            </div>

            {/* Sticky Category Filter Bar: 100% opaque solid white with ample padding and z-index so content scrolling under never overlaps */}
            <div className="sticky top-[72px] sm:top-[82px] z-40 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300">
              <div className="flex items-center justify-center gap-2 sm:gap-8 max-w-5xl mx-auto overflow-x-auto scrollbar-none py-1 sm:py-1.5">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`relative py-3 px-3 sm:px-4 text-xs sm:text-sm font-sans transition-colors cursor-pointer bg-transparent border-0 shrink-0 ${
                    activeCategory === 'all'
                      ? 'text-[#18181b] font-bold'
                      : 'text-slate-500 hover:text-slate-900 font-medium'
                  }`}
                >
                  <span>All Stewards (18)</span>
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
                      className={`relative py-3 px-3 sm:px-4 text-xs sm:text-sm font-sans transition-colors cursor-pointer bg-transparent border-0 shrink-0 ${
                        isActive
                          ? 'text-[#18181b] font-bold'
                          : 'text-slate-500 hover:text-slate-900 font-medium'
                      }`}
                    >
                      <span>
                        {cat.title} {cat.accentWord} ({cat.members.length})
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
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 pb-3">
                    <div>
                      <h3 className="!text-[22px] sm:!text-[25px] font-medium tracking-[-0.015em] text-[#18181b] font-heading m-0">
                        {category.title}{' '}
                        <span className="text-[#003896]">{category.accentWord}</span>
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed m-0 font-sans mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans shrink-0">
                      {category.members.length} {category.members.length === 1 ? 'Leader' : 'Stewards'}
                    </span>
                  </div>

                  {/* For Our Management: Smooth Drag-Controllable Single-Line Marquee with Pause on Hover */}
                  {category.id === 'our-management' ? (
                    <ManagementCarousel
                      members={category.members}
                      onSelectMember={setSelectedMember}
                      startIndex={catIdx * 4}
                    />
                  ) : (
                    /* Cards Grid: Inspiring Motto Card Style with Home Page Torn-Photo Effect */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
                      {category.members.map((member, memberIdx) => {
                        const globalIdx = catIdx * 4 + memberIdx;
                        const tornPath = TORN_PAPER_PATHS[globalIdx % TORN_PAPER_PATHS.length];
                        const palette = MOTTO_CARD_PALETTES[globalIdx % MOTTO_CARD_PALETTES.length];

                        return (
                          <div
                            key={member.id}
                            onClick={() => {
                              if (member.bio) setSelectedMember(member);
                            }}
                            style={{ backgroundColor: palette.bg }}
                            className={`rounded-3xl p-6 sm:p-7 min-h-[480px] flex flex-col justify-between relative overflow-hidden group shadow-[0_2px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5 border-0 ${
                              member.bio ? 'cursor-pointer' : ''
                            }`}
                          >
                            {/* Top Row: Quote Icon */}
                            <div className="flex justify-end items-center">
                              <Quote className="w-4 h-4 opacity-50 group-hover:scale-110 group-hover:opacity-80 transition-all" />
                            </div>

                            {/* Center: Torn-Paper Photo Effect (Matching Home Page) */}
                            <div className="relative w-full max-w-[210px] sm:max-w-[220px] aspect-[4/5] mx-auto my-3 flex items-center justify-center">
                              <svg
                                viewBox="0 0 240 290"
                                className="w-full h-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.13)] group-hover:scale-[1.04] group-hover:-rotate-1 transition-transform duration-500 overflow-visible"
                              >
                                <defs>
                                  <clipPath id={`torn-clip-${member.id}`}>
                                    <path d={tornPath} />
                                  </clipPath>
                                </defs>

                                {/* Realistic Torn Paper White Deckled Edge Backing */}
                                <path
                                  d={tornPath}
                                  fill="#ffffff"
                                />

                                {/* Member Photograph with Torn-Paper Silhouette */}
                                {member.image ? (
                                  <image
                                    href={member.image}
                                    x="6"
                                    y="6"
                                    width="228"
                                    height="278"
                                    preserveAspectRatio="xMidYMin slice"
                                    clipPath={`url(#torn-clip-${member.id})`}
                                    className="transition-all duration-500"
                                  />
                                ) : (
                                  <g clipPath={`url(#torn-clip-${member.id})`}>
                                    <rect
                                      x="6"
                                      y="6"
                                      width="228"
                                      height="278"
                                      fill={palette.roleColor}
                                      opacity="0.9"
                                    />
                                    <text
                                      x="120"
                                      y="145"
                                      textAnchor="middle"
                                      fontSize="42"
                                      fontWeight="bold"
                                      fontFamily="Plus Jakarta Sans, sans-serif"
                                      fill="#ffffff"
                                    >
                                      {member.initials}
                                    </text>
                                    <text
                                      x="120"
                                      y="178"
                                      textAnchor="middle"
                                      fontSize="11"
                                      fontWeight="700"
                                      letterSpacing="2"
                                      fontFamily="Plus Jakarta Sans, sans-serif"
                                      fill="rgba(255,255,255,0.85)"
                                    >
                                      {member.role.includes('Trustee') ? 'TRUSTEE' : 'SEVA LEAD'}
                                    </text>
                                  </g>
                                )}

                                {/* Delicate Torn Paper Edge Fibers Highlight */}
                                <path
                                  d={tornPath}
                                  fill="none"
                                  stroke="rgba(255,255,255,0.7)"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            </div>

                            {/* Bottom: Bold Member Name, Role & Bio Snippet */}
                            <div className="space-y-1.5 z-10 w-full mt-2">
                              <h4
                                style={{ color: palette.textColor }}
                                className="font-heading font-bold text-[22px] sm:text-[24px] leading-tight tracking-tight m-0 group-hover:opacity-90 transition-opacity"
                              >
                                {member.name}
                              </h4>
                              <p
                                style={{ color: palette.roleColor }}
                                className="text-[11px] sm:text-xs font-bold uppercase tracking-wider font-sans m-0 line-clamp-1"
                              >
                                {member.role}
                              </p>
                              <p className="text-xs sm:text-[13px] font-medium text-slate-700/85 font-sans leading-relaxed line-clamp-2 m-0 mt-1">
                                {member.bio ||
                                  'Serving Vrindavan’s elderly mothers with love, dedication, and selfless daily care.'}
                              </p>
                              {member.bio && (
                                <span
                                  style={{ color: palette.roleColor }}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold underline underline-offset-4 mt-2 font-sans opacity-90 group-hover:opacity-100"
                                >
                                  Read more &rarr;
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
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
                    <div className="w-16 h-20 sm:w-20 sm:h-24 shrink-0 relative">
                      <svg viewBox="0 0 240 290" className="w-full h-full drop-shadow-md overflow-visible">
                        <defs>
                          <clipPath id="modal-torn-clip">
                            <path d={TORN_PAPER_PATHS[0]} />
                          </clipPath>
                        </defs>
                        <path d={TORN_PAPER_PATHS[0]} fill="#ffffff" />
                        <image
                          href={selectedMember.image}
                          x="6"
                          y="6"
                          width="228"
                          height="278"
                          preserveAspectRatio="xMidYMin slice"
                          clipPath="url(#modal-torn-clip)"
                        />
                      </svg>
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
          <div className="bg-gradient-to-r from-blue-900 via-[#002878] to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="!text-[24px] sm:!text-[28px] font-normal tracking-[-0.015em] text-white font-heading leading-snug m-0">
                Statutory governance & absolute transparency
              </h2>
              <p className="text-blue-100 text-sm sm:text-[15px] leading-relaxed m-0">
                Paramhansa Yogananda Public Charitable Trust operates under strict statutory standards, audited annually by reputed chartered accountants and governed by an independent Board of Trustees.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenDonate('indian')}
                className="btn-donate py-3.5 px-8 text-sm font-bold shadow-lg cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Support Our Mothers (80G Tax Exemption)</span>
              </button>
              <button
                onClick={() => onOpenDonate('foreign')}
                className="btn-brand-outline bg-white/10 text-white hover:bg-white hover:text-[#002878] py-3.5 px-6 text-sm font-semibold border-white/40 cursor-pointer"
              >
                <span>International Donors (FCRA)</span>
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
