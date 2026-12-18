import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProgramItem } from '../data/mockCmsData';
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Home,
  Users,
  Stethoscope,
  Utensils,
  Shield,
  Flame
} from 'lucide-react';

interface ProgramsPortfolioProps {
  programs: ProgramItem[];
  onSelectProgramDonate: (programTitle: string) => void;
}

interface ProgramColorTheme {
  tabActive: string;
  tabInactive: string;
  iconActive: string;
  iconInactive: string;
  amountActive: string;
  amountPopularText: string;
  ctaButton: string;
  progressBar: string;
  boxBorder: string;
  heartIcon: string;
}

const UNIFIED_BRAND_THEME: ProgramColorTheme = {
  tabActive: 'bg-[#003896] text-white border-[#003896] shadow-md font-bold scale-[1.02]',
  tabInactive: 'bg-[#F4F6FA] hover:bg-white text-[#003896] border-[#003896]/20 hover:border-[#003896] font-semibold',
  iconActive: 'text-white',
  iconInactive: 'text-[#003896]',
  amountActive: 'bg-[#003896] text-white border-[#003896] shadow-sm',
  amountPopularText: 'text-[#003896]',
  ctaButton: 'bg-[#003896] hover:bg-[#002878] text-white shadow-[#003896]/20',
  progressBar: 'from-[#003896] via-[#003896] to-[#FACC15]',
  boxBorder: 'border-[#003896]/20 bg-[#F4F6FA]',
  heartIcon: 'text-[#003896]',
};

const PROGRAM_COLOR_THEMES: Record<string, ProgramColorTheme> = {
  'prog-1': UNIFIED_BRAND_THEME,
  'prog-2': UNIFIED_BRAND_THEME,
  'prog-3': UNIFIED_BRAND_THEME,
  'prog-4': UNIFIED_BRAND_THEME,
  'prog-5': UNIFIED_BRAND_THEME,
  'prog-6': UNIFIED_BRAND_THEME,
};

const getProgramIcon = (category: string) => {
  switch (category) {
    case 'Matri Seva':
      return Home;
    case 'Healthcare':
      return Stethoscope;
    case 'Animal Welfare':
      return Shield;
    case 'Nutrition':
      return Utensils;
    case 'Heart Of Seva':
      return Flame;
    default:
      return Users;
  }
};

const PROGRAM_ROUTES: Record<string, string> = {
  'matri-seva-ashram': '/work/matri-seva-ashram',
  'matri-seva-community': '/work/matri-seva-community',
  'aarogyavardhan': '/work/aarogyavardhan',
  'meal-heals': '/work/meal-heals',
  'pashu-seva': '/pashu-seva'
};

export const ProgramsPortfolio: React.FC<ProgramsPortfolioProps> = ({
  programs,
  onSelectProgramDonate
}) => {
  const navigate = useNavigate();
  const [activeProgramId, setActiveProgramId] = useState<string>(programs[0]?.id || 'prog-1');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const activeProgram =
    programs.find(p => p.id === activeProgramId) || programs[0];

  const activeIndex = programs.findIndex(p => p.id === activeProgram?.id);

  const activeTheme =
    PROGRAM_COLOR_THEMES[activeProgram.id] || PROGRAM_COLOR_THEMES['prog-1'];

  const handleProgramSelect = (prog: ProgramItem) => {
    if (prog.id === activeProgramId || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveProgramId(prog.id);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 40);
    }, 180);
  };

  const handlePrev = () => {
    if (programs.length <= 1 || isTransitioning) return;
    const nextIdx = (activeIndex - 1 + programs.length) % programs.length;
    handleProgramSelect(programs[nextIdx]);
  };

  const handleNext = () => {
    if (programs.length <= 1 || isTransitioning) return;
    const nextIdx = (activeIndex + 1) % programs.length;
    handleProgramSelect(programs[nextIdx]);
  };

  return (
    <section id="programs" className="py-8 sm:py-10 lg:py-12 bg-[#fafbfc] border-b border-slate-200">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 space-y-5 sm:space-y-6">

        {/* Section Header: Clean, Compact, No Eyebrow */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2
            style={{ fontSize: '24px', color: '#18181b' }}
            className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] leading-snug font-heading m-0"
          >
            Comprehensive lifelong care for Vrindavan's vulnerable
          </h2>

          <p className="text-slate-600 text-[16px] font-sans font-normal leading-relaxed m-0 max-w-2xl mx-auto">
            Every Maa and sacred living being is sustained through direct citizen sponsorships. Select an initiative below to witness the exact tangible transformation of your gift.
          </p>
        </div>

        {/* =========================================================================
            PROGRAM SELECTOR TABS: 6 High-Visibility Four-Side Bordered Tabs
            ========================================================================= */}
        <div className="w-full max-w-[1400px] mx-auto overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center justify-start xl:justify-center flex-nowrap whitespace-nowrap gap-2.5 sm:gap-3 min-w-max mx-auto px-2">
            {programs.map((prog) => {
              const isActive = prog.id === activeProgram.id;
              const Icon = getProgramIcon(prog.category);
              const tabTheme = PROGRAM_COLOR_THEMES[prog.id] || PROGRAM_COLOR_THEMES['prog-1'];

              // Exact titles as requested by user
              let displayTitle = prog.title.split('(')[0].trim();
              if (prog.id === 'prog-1') displayTitle = 'Matri Seva Ashram';
              if (prog.id === 'prog-2') displayTitle = 'Matri Seva Community';
              if (prog.id === 'prog-3') displayTitle = 'Aarogyavardhan';
              if (prog.id === 'prog-4') displayTitle = 'Pashu Seva';
              if (prog.id === 'prog-5') displayTitle = 'Meal Heals';
              if (prog.id === 'prog-6') displayTitle = 'Circle of Love & Emotional Well-Being';

              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => handleProgramSelect(prog)}
                  className={`group relative py-2.5 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 text-center shrink-0 border ${isActive ? tabTheme.tabActive : tabTheme.tabInactive
                    }`}
                >
                  <Icon className={`w-[18.5px] h-[18.5px] shrink-0 transition-colors ${isActive ? tabTheme.iconActive : tabTheme.iconInactive
                    }`} />
                  <span className="text-xs sm:text-[13px] leading-tight whitespace-nowrap">
                    {displayTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            THE SEVA GIVING CONSOLE (Pure Unobstructed Visual + Compact Giving Suite)
            ========================================================================= */}
        <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">

          {/* Left Wing (5 cols): Full-Bleed Unobstructed Photography with Smooth Cross-Fade */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[330px] lg:min-h-[360px] overflow-hidden bg-[#F4F6FA] flex flex-col justify-end p-4 group">

            <div className={`absolute inset-0 w-full h-full transition-all duration-300 ease-out ${isTransitioning ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
              }`}>
              <img
                src={activeProgram.image}
                alt={activeProgram.title}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] brightness-[1.03] contrast-[1.04] saturate-[1.08] ${
                  activeProgram.slug === 'aarogyavardhan'
                    ? 'object-[center_35%]'
                    : activeProgram.slug === 'pashu-seva'
                    ? 'object-[center_12%]'
                    : 'object-[center_10%]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Subtle Prev / Next Navigation Controls Only */}
            <div className="relative z-10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Seva Initiative"
                className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer border border-white/20"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Seva Initiative"
                className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer border border-white/20"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Wing (7 cols): Clean, Uncongested Giving Suite with Smooth Fade */}
          <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 flex flex-col justify-center space-y-6">

            <div className={`space-y-3 transition-all duration-300 ease-out ${isTransitioning ? 'opacity-0 translate-y-1.5' : 'opacity-100 translate-y-0'
              }`}>

              {/* Program Header */}
              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-[#18181b] font-heading m-0 leading-snug">
                  {activeProgram.title}
                </h3>
              </div>

              {/* Narrative Story (16px) */}
              <p className="text-[#444444] text-[16px] leading-relaxed font-sans m-0">
                {activeProgram.description}
              </p>

            </div>

            {/* Direct Action Suite: Read More & Donate */}
            <div className="pt-1 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate(PROGRAM_ROUTES[activeProgram.slug] || `/programs/${activeProgram.slug}`)}
                className="w-full py-3 px-5 bg-white hover:bg-[#F4F6FA] text-[#003896] border border-[#003896]/25 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onSelectProgramDonate(activeProgram.title)}
                className={`w-full py-3 px-5 ${activeTheme.ctaButton} text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:scale-[1.005] active:scale-[0.99]`}
              >
                <Heart className="w-4 h-4 fill-white shrink-0" />
                <span>Donate</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
