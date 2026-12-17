import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';

interface HeroSliderProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
  onExplorePrograms: () => void;
  onSlideChange?: (slideIndex: number) => void;
}

interface HeroSlide {
  id: string;
  sevaName: string;
  highlightWord: string;
  restHeadline: string;
  restHeadlineLine2?: string;
  subtitle: string;
  subtitleLine2?: string;
  subtitleLine3?: string;
  image: string;
  imagePosition: string;
  youtubeId?: string;
  align?: 'left' | 'right';
  donateProgram: string;
  secondaryLabel: string;
  secondaryRoute?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'matri-seva-ashram',
    sevaName: 'Matri Seva Ashram',
    highlightWord: 'GRATEFUL',
    restHeadline: 'for the',
    restHeadlineLine2: 'change in her life',
    subtitle: 'In our 4 ashrams, elderly mothers who had no one',
    subtitleLine2: 'now live as one family, cared for day and night.',
    image: '/images/matriseva-ashram-hero-new.jpg',
    imagePosition: 'bg-[position:center_top]',
    youtubeId: '98JraIjdDoU',
    donateProgram: 'Matri Seva Ashram (Shelter & Care)',
    secondaryLabel: 'Explore Our Work'
  },
  {
    id: 'matri-seva-community',
    sevaName: 'Matri Seva Community',
    highlightWord: 'SACRED',
    restHeadline: '& dignified',
    subtitle: '3,100+ elderly mothers across Vrindavan and Radhakund',
    subtitleLine2: 'receive daily milk and vegetables, monthly rations,',
    subtitleLine3: 'home visits and free medical care.',
    image: '/images/hero-community-sacred.jpg',
    imagePosition: 'bg-[position:28%_22%]',
    align: 'right',
    donateProgram: 'Matri Seva Community',
    secondaryLabel: 'Read More',
    secondaryRoute: '/work/matri-seva-community'
  },
  {
    id: 'aarogyavardhan',
    sevaName: 'Aarogyavardhan',
    highlightWord: 'HEALED',
    restHeadline: 'with',
    restHeadlineLine2: 'care & compassion',
    subtitle: 'Free surgeries, hospital care, emergency services,',
    subtitleLine2: 'OPD and medicines for the destitute of all ages.',
    image: '/images/hero-aarogyavardhan-clinic.jpg',
    imagePosition: 'bg-[position:right_center]',
    donateProgram: 'Aarogyavardhan (Free Eye & Hospital Surgeries)',
    secondaryLabel: 'Read More',
    secondaryRoute: '/work/aarogyavardhan'
  },
  {
    id: 'pashu-seva',
    sevaName: 'Pashu Seva',
    highlightWord: 'FED',
    restHeadline: 'with love,',
    restHeadlineLine2: 'twice a day',
    subtitle: "Every day our team feeds Vrindavan's",
    subtitleLine2: 'street dogs, cows, bulls and monkeys.',
    image: '/images/hero-pashu-fed.jpg',
    imagePosition: 'bg-[position:65%_25%]',
    donateProgram: 'Pashu Seva',
    secondaryLabel: 'Read More',
    secondaryRoute: '/pashu-seva'
  },
  {
    id: 'meal-heals',
    sevaName: 'Meal Heals',
    highlightWord: 'ONE MEAL,',
    restHeadline: '',
    restHeadlineLine2: 'infinite healing',
    subtitle: 'Free, nutritious meals with healing prayers for',
    subtitleLine2: 'patients and their families outside AIIMS, New Delhi.',
    image: '/images/hero-meal-heals-aiims.jpg',
    imagePosition: 'bg-[position:65%_25%]',
    donateProgram: 'Meal Heals',
    secondaryLabel: 'Read More',
    secondaryRoute: '/work/meal-heals'
  }
];

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onOpenDonate,
  onExplorePrograms,
  onSlideChange
}) => {
  const navigate = useNavigate();
  const TOTAL_SLIDES = HERO_SLIDES.length;
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(currentSlide);
    }
  }, [currentSlide, onSlideChange]);

  // Auto-advance image slides every 7 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 7000);
    return () => clearTimeout(timer);
  }, [isPaused, currentSlide, TOTAL_SLIDES]);

  const handleScrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-[100dvh] min-h-[660px] flex items-center overflow-hidden bg-slate-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {HERO_SLIDES.map((slide, index) => {
        const isActive = currentSlide === index;
        const isRight = slide.align === 'right';
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-all duration-700 ${
              isActive
                ? 'opacity-100 z-10 pointer-events-auto visible'
                : 'opacity-0 z-0 pointer-events-none invisible'
            }`}
          >
            {/* Background Seva Video or Photo */}
            {slide.youtubeId && isActive ? (
              <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-950 pointer-events-none">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${slide.youtubeId}?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&loop=1&playlist=${slide.youtubeId}&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&enablejsapi=1`}
                  title={`${slide.sevaName} Background Video`}
                  allow="autoplay; encrypted-media"
                  className="absolute top-1/2 left-1/2 w-[130vw] min-w-[130vh] h-[130vh] min-h-[130vw] -translate-x-1/2 -translate-y-1/2 border-0 pointer-events-none brightness-[1.12] contrast-[1.03]"
                />
              </div>
            ) : (
              <div
                className={`absolute inset-0 w-full h-full bg-cover ${slide.imagePosition} bg-no-repeat scale-100 brightness-[1.08] contrast-[1.04]`}
                style={{ backgroundImage: `url('${slide.image}')` }}
              />
            )}

            {/* Localized Gradient for Text Readability */}
            <div
              className={`absolute inset-0 pointer-events-none ${
                isRight
                  ? 'bg-gradient-to-l from-black/75 via-black/35 to-transparent lg:from-black/70 lg:via-black/25 lg:to-transparent'
                  : 'bg-gradient-to-r from-black/70 via-black/35 to-transparent lg:from-black/65 lg:via-black/25 lg:to-transparent'
              }`}
            />

            {/* Content Container */}
            <div
              className={`site-container relative z-10 h-full flex items-center pt-20 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8 ${
                isRight ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`w-full max-w-2xl flex flex-col space-y-3.5 sm:space-y-4 ${
                  isRight ? 'items-end text-right' : 'items-start text-left'
                }`}
              >
                <div className={`inline-flex flex-col w-fit max-w-full ${isRight ? 'items-end' : 'items-start'}`}>
                  <h1
                    className={`hero-heading !text-[19px] sm:!text-[27px] lg:!text-[34px] font-black uppercase tracking-[0.12em] leading-[1.15] m-0 p-0 text-white ${
                      isRight ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="text-[#FACC15]">{slide.highlightWord}</span>
                    {slide.restHeadline && (
                      <>
                        {' '}
                        <span className="text-white">{slide.restHeadline}</span>
                      </>
                    )}
                    {slide.restHeadlineLine2 && (
                      <>
                        <br />
                        <span className="text-white">{slide.restHeadlineLine2}</span>
                      </>
                    )}
                  </h1>

                  <div className="w-full h-[1px] bg-white/50 mt-3 mb-1.5" />
                </div>

                <p
                  className={`hero-subtext text-[16px] !text-white font-sans leading-relaxed max-w-xl m-0 ${
                    isRight ? 'text-right' : 'text-left'
                  }`}
                >
                  {slide.subtitle}
                  {slide.subtitleLine2 && (
                    <>
                      <br className="hidden sm:inline" />{' '}
                      {slide.subtitleLine2}
                    </>
                  )}
                  {slide.subtitleLine3 && (
                    <>
                      <br className="hidden sm:inline" />{' '}
                      {slide.subtitleLine3}
                    </>
                  )}
                </p>

                <div
                  className={`pt-3 sm:pt-3.5 flex flex-wrap items-center gap-2.5 w-full sm:w-auto ${
                    isRight ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <button
                    onClick={() => onOpenDonate('indian', slide.donateProgram)}
                    className="btn-donate text-[13px] font-semibold cursor-pointer"
                  >
                    <span>Donate Now (80G)</span>
                  </button>

                  <button
                    onClick={() => {
                      if (slide.secondaryRoute) {
                        navigate(slide.secondaryRoute);
                      } else {
                        onExplorePrograms();
                      }
                    }}
                    className="h-[39px] px-4 text-[13px] font-semibold text-[#facc15] bg-black/30 hover:bg-[#facc15]/20 border border-[#facc15]/60 rounded-full backdrop-blur-md transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>{slide.secondaryLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#facc15]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Carousel Controls */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? TOTAL_SLIDES - 1 : prev - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/25 hover:bg-white/40 text-white border border-white/40 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-md"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/25 hover:bg-white/40 text-white border border-white/40 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-md"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to ${slide.sevaName} slide`}
            className={`h-2 rounded-full transition-all cursor-pointer border-none ${
              currentSlide === idx ? 'w-7 bg-[#FACC15]' : 'w-2 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={handleScrollToAbout}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group bg-transparent border-none p-0 focus:outline-none"
        aria-label="Scroll to About Section"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90 group-hover:text-amber-300 transition-colors mb-1.5 font-sans">
          SCROLL
        </span>
        <div className="relative w-[1px] h-[24px] bg-white/30 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 w-[1px] h-3 bg-gradient-to-b from-amber-300 via-amber-400 to-[#FACC15] rounded-full animate-hero-scroll" />
        </div>
      </button>
    </section>
  );
};
