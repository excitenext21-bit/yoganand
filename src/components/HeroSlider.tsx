import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, ChevronRight, ChevronLeft, Stethoscope, Eye } from 'lucide-react';

interface HeroSliderProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
  onExplorePrograms: () => void;
  onSlideChange?: (slideIndex: number) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onOpenDonate,
  onExplorePrograms,
  onSlideChange
}) => {
  const TOTAL_SLIDES = 4;
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef1 = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(currentSlide);
    }
  }, [currentSlide, onSlideChange]);

  // Play/pause video based on active slide
  useEffect(() => {
    if (videoRef1.current) {
      if (currentSlide === 0) {
        videoRef1.current.currentTime = 0;
        videoRef1.current.play().catch(() => { });
      } else {
        videoRef1.current.pause();
      }
    }
  }, [currentSlide]);

  // Auto-advance image slides every 7 seconds unless paused; Slide 0 advances on video completion
  useEffect(() => {
    if (isPaused || currentSlide === 0) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 7000);
    return () => clearTimeout(timer);
  }, [isPaused, currentSlide]);

  const handleScrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-[100dvh] min-h-[660px] flex items-center overflow-hidden bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* =========================================================================
          SLIDE 1: "GRATEFUL FOR THE CHANGE IN HER LIFE."
          Video Background of the Mothers + "Meet the Mothers" Profile Feature
          ========================================================================= */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ${currentSlide === 0
          ? 'opacity-100 z-10 pointer-events-auto visible'
          : 'opacity-0 z-0 pointer-events-none invisible'
          }`}
      >
        {/* Background Video of Mothers */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-950">
          <video
            ref={videoRef1}
            src="/videos/yoganand.mp4"
            poster="/images/hero-aarogyavardhan-mothers.jpg?v=3"
            preload="auto"
            autoPlay
            muted
            playsInline
            onEnded={() => setCurrentSlide(1)}
            className="w-full h-full object-cover object-[center_top] scale-100 brightness-[1.16] contrast-[1.03]"
          />
        </div>

        {/* Soft Localized Left Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent lg:from-black/55 lg:via-black/15 lg:to-transparent" />

        {/* Content Container: Left Uplifting Headline | Right "Meet the Mothers" Feature Card */}
        <div className="site-container relative z-10 h-full flex items-center pt-20 sm:pt-24 pb-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full">

            {/* Left Column (7 cols): "GRATEFUL FOR THE CHANGE IN HER LIFE." */}
            <div className="lg:col-span-7 text-white space-y-3.5 max-w-xl">
              <div className="space-y-1">
                <h1 className="hero-heading !text-[22px] sm:!text-[30px] lg:!text-[38px] font-black text-white uppercase tracking-[0.18em] leading-none m-0">
                  GRATEFUL
                </h1>
                <div className="hero-eyebrow-shadow text-[11px] sm:text-xs uppercase tracking-[0.25em] text-amber-300 font-extrabold py-1">
                  FOR THE CHANGE IN HER
                </div>
                <div className="hero-heading !text-[22px] sm:!text-[30px] lg:!text-[38px] font-black uppercase tracking-[0.18em] leading-none m-0 text-[#e65100] font-destitute-stamp">
                  LIFE.
                </div>
              </div>

              <div className="w-full max-w-md h-[1px] bg-white/50 my-2" />

              <p className="hero-subtext text-sm sm:text-base md:text-[17px] !text-white font-sans leading-relaxed max-w-lg text-left m-0">
                Elderly Matas in Vrindavan wake up to warm sattvic meals, clean sunlit rooms, loving medical care, and joyful devotional sisterhood every single day.
              </p>

              <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onOpenDonate('indian', 'Matri Seva Ashram (Shelter & Care)')}
                  className="btn-donate text-sm font-semibold cursor-pointer"
                >
                  <span>Donate Now (80G)</span>
                </button>

                <button
                  onClick={onExplorePrograms}
                  className="py-2.5 px-5 text-sm font-semibold text-[#facc15] bg-[#facc15]/15 hover:bg-[#facc15]/25 border border-[#facc15]/60 rounded-full backdrop-blur-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="w-4 h-4 text-[#facc15]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* =========================================================================
          SLIDE 2: "HEALED WITH SACRED CARE & COMPASSION — AAROGYAVARDHAN"
          ========================================================================= */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ${currentSlide === 1
          ? 'opacity-100 z-10 pointer-events-auto visible'
          : 'opacity-0 z-0 pointer-events-none invisible'
          }`}
      >
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-[position:right_center] bg-no-repeat scale-100 contrast-[1.08] saturate-[1.06]"
          style={{ backgroundImage: "url('/images/hero-aarogyavardhan-mothers.jpg?v=3')" }}
        />

        {/* Natural Sky-Blue Tint + Realistic Atmospheric Drifting Clouds */}
        <div
          className="absolute top-0 inset-x-0 h-[44%] pointer-events-none overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0369a1]/40 via-[#38bdf8]/20 to-transparent mix-blend-multiply" />

          {/* Soft Blurred Organic Cloud Wisps (No hard cartoon edges) */}
          <div
            className="animate-cloud-drift absolute -top-4 -left-[15%] w-[130%] h-full opacity-75 blur-[22px]"
            style={{
              background:
                'radial-gradient(ellipse 24% 38% at 18% 36%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0) 75%), radial-gradient(ellipse 30% 42% at 54% 26%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0) 76%), radial-gradient(ellipse 26% 36% at 86% 40%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.38) 46%, rgba(255,255,255,0) 75%)',
            }}
          />
          <div
            className="animate-cloud-drift-slow absolute top-3 -left-[15%] w-[130%] h-full opacity-60 blur-[28px]"
            style={{
              background:
                'radial-gradient(ellipse 28% 34% at 34% 48%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 78%), radial-gradient(ellipse 25% 32% at 72% 30%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.3) 48%, rgba(255,255,255,0) 76%)',
            }}
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent lg:from-black/55 lg:via-black/15 lg:to-transparent" />

        <div className="site-container relative z-10 h-full flex items-center justify-start pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-xl flex flex-col items-start text-left space-y-3 sm:space-y-4">
            <div className="space-y-1 w-full text-left">
              <h1 className="hero-heading !text-[21px] sm:!text-[32px] lg:!text-[40px] font-black text-white uppercase tracking-[0.2em] leading-none m-0 p-0 text-left">
                HEALED
              </h1>
              <div className="hero-eyebrow-shadow text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-amber-300 py-0.5 text-left">
                WITH SACRED CARE &amp; COMPASSION
              </div>
              <div className="hero-heading !text-[19px] sm:!text-[27px] lg:!text-[35px] font-black uppercase tracking-[0.14em] leading-none m-0 p-0 text-left text-[#e65100] font-destitute-stamp">
                Aarogyavardhan
              </div>
            </div>

            <div className="w-full max-w-sm sm:max-w-md h-[1px] bg-white/50 my-1.5" />

            <p className="hero-subtext text-sm sm:text-base md:text-[17px] !text-white font-sans leading-relaxed max-w-lg text-left m-0">
              Aarogyavardhan provides free cataract surgeries &amp; doorstep medicines restoring vision and joyful mobility for 1,500+ Matas in Vrindavan.
            </p>

            <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-start gap-3 w-full sm:w-auto">
              <button
                onClick={() => onOpenDonate('indian', 'Aarogyavardhan (Free Eye & Hospital Surgeries)')}
                className="w-full sm:w-auto btn-donate text-sm font-semibold cursor-pointer"
              >
                <span>Sponsor Aarogyavardhan (₹1,500)</span>
              </button>

              <button
                onClick={onExplorePrograms}
                className="w-full sm:w-auto py-2.5 px-5 text-sm font-semibold text-[#facc15] bg-[#facc15]/15 hover:bg-[#facc15]/25 border border-[#facc15]/60 rounded-full backdrop-blur-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Aarogyavardhan Clinic</span>
                <ArrowRight className="w-4 h-4 text-[#facc15]" />
              </button>
            </div>

            <div className="pt-2 border-t border-white/20 flex flex-wrap items-center justify-start gap-3 text-xs text-slate-100">
              <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                <Eye className="w-4 h-4" /> 5,000+ Cataracts Restored
              </span>
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1.5 text-cyan-200 font-semibold">
                <Stethoscope className="w-4 h-4" /> 100% Free Medicines
              </span>
              <span className="text-white/40">•</span>
              <span className="text-slate-100 font-medium">80G Tax-Exempt</span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SLIDE 3: "SACRED & DIGNIFIED" (MATRI SEVA BANNER)
          ========================================================================= */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ${currentSlide === 2
          ? 'opacity-100 z-10 pointer-events-auto visible'
          : 'opacity-0 z-0 pointer-events-none invisible'
          }`}
      >
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-[position:25%_top] sm:bg-[position:30%_top] lg:bg-[position:center_20%] bg-no-repeat scale-100 transition-transform duration-10000 brightness-[1.08] contrast-[1.02]"
          style={{ backgroundImage: "url('/images/hero-sacred-dignified.jpg')" }}
        />

        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent lg:from-black/65 lg:via-black/25 lg:to-transparent pointer-events-none" />

        <div className="site-container relative z-10 h-full flex items-center justify-end pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-xl flex flex-col items-end text-right space-y-3 sm:space-y-4">
            <div className="space-y-1.5 w-full text-right">
              <h1 className="hero-heading !text-[21px] sm:!text-[32px] lg:!text-[40px] font-black text-white uppercase tracking-[0.2em] leading-none m-0 p-0 text-right">
                SACRED <span style={{ color: '#FACC15' }} className="tracking-normal font-sans font-black">&amp;</span>
              </h1>
              <div className="hero-heading !text-[21px] sm:!text-[32px] lg:!text-[40px] font-black uppercase tracking-[0.2em] leading-none m-0 p-0 text-right text-[#e65100] font-destitute-stamp">
                DIGNIFIED
              </div>
            </div>

            <div className="w-full max-w-sm sm:max-w-md h-[1px] bg-white/50 my-1.5" />

            <p className="hero-subtext text-sm sm:text-base md:text-[17px] !text-white font-sans leading-relaxed max-w-lg text-right m-0">
              Serving hot nutritious sattvic meals, daily fresh cow milk, and compassionate care to over 1,500 beloved Matas across Vrindavan every single day.
            </p>

            <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-end gap-3 w-full sm:w-auto">
              <button
                onClick={() => onOpenDonate('indian', 'Vrindavan Matri Seva & Daily Sustenance')}
                className="w-full sm:w-auto btn-donate text-sm font-semibold cursor-pointer"
              >
                <span>Sponsor Matri Seva (80G)</span>
              </button>

              <button
                onClick={onExplorePrograms}
                className="w-full sm:w-auto py-2.5 px-5 text-sm font-semibold text-[#facc15] bg-[#facc15]/15 hover:bg-[#facc15]/25 border border-[#facc15]/60 rounded-full backdrop-blur-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>View Our Sevas</span>
                <ArrowRight className="w-4 h-4 text-[#facc15]" />
              </button>
            </div>

            <div className="pt-2 border-t border-white/20 flex flex-wrap items-center justify-end gap-3 text-xs text-slate-100">
              <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                <ShieldCheck className="w-4 h-4" /> 100% Direct Seva
              </span>
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1.5 text-amber-200 font-semibold">
                1,500+ Matas Daily
              </span>
              <span className="text-white/40">•</span>
              <span className="text-slate-100 font-medium">80G &amp; FCRA Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SLIDE 4: MATRI SEVA DOCUMENTARY VIDEO BANNER (98JraIjdDoU)
          ========================================================================= */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ${currentSlide === 3
          ? 'opacity-100 z-10 pointer-events-auto visible'
          : 'opacity-0 z-0 pointer-events-none invisible'
          }`}
      >
        {/* Background Documentary Video: Full screen cover, scaled to eliminate all YouTube UI/elements */}
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-900 pointer-events-none">
          {currentSlide === 3 ? (
            <iframe
              src="https://www.youtube-nocookie.com/embed/98JraIjdDoU?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&loop=1&playlist=98JraIjdDoU&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&enablejsapi=1"
              title="Founded on the sacred principle of divine Matri Seva - Vrindavan Seva Documentary"
              allow="autoplay; encrypted-media"
              className="absolute top-1/2 left-1/2 w-[130vw] min-w-[130vh] h-[130vh] min-h-[130vw] -translate-x-1/2 -translate-y-1/2 border-0 pointer-events-none brightness-[1.12] contrast-[1.03]"
            />
          ) : (
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-[position:center_20%] bg-no-repeat brightness-[1.12]"
              style={{ backgroundImage: "url('/images/vision-impact-mata.jpg')" }}
            />
          )}
        </div>

        {/* Localized Left Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent lg:from-black/60 lg:via-black/20 lg:to-transparent pointer-events-none" />

        <div className="site-container relative z-10 h-full flex items-center justify-start pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-xl flex flex-col items-start text-left space-y-3 sm:space-y-4">
            <div className="space-y-1.5 w-full text-left">
              <h1 className="hero-heading !text-[21px] sm:!text-[32px] lg:!text-[40px] font-black text-white uppercase tracking-[0.2em] leading-none m-0 p-0 text-left">
                DIVINE <span style={{ color: '#FACC15' }} className="tracking-normal font-sans font-black">&amp;</span>
              </h1>
              <div className="hero-heading !text-[21px] sm:!text-[32px] lg:!text-[40px] font-black uppercase tracking-[0.2em] leading-none m-0 p-0 text-left text-[#e65100] font-destitute-stamp">
                COMPASSIONATE
              </div>
            </div>

            <div className="w-full max-w-sm sm:max-w-md h-[1px] bg-white/50 my-1.5" />

            <p className="hero-subtext text-sm sm:text-base md:text-[17px] !text-white font-sans leading-relaxed max-w-lg text-left m-0">
              Witness how Paramhansa Yogananda Trust restores shelter, dignity, and joyful spiritual community to elderly Matas in Holy Vrindavan.
            </p>

            <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-start gap-3 w-full sm:w-auto">
              <button
                onClick={() => onOpenDonate('indian', 'Vrindavan Matri Seva & Daily Sustenance')}
                className="w-full sm:w-auto btn-donate text-sm font-semibold cursor-pointer"
              >
                <span>Donate Now (80G)</span>
              </button>

              <button
                onClick={onExplorePrograms}
                className="w-full sm:w-auto py-2.5 px-5 text-sm font-semibold text-[#facc15] bg-[#facc15]/15 hover:bg-[#facc15]/25 border border-[#facc15]/60 rounded-full backdrop-blur-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 text-[#facc15]" />
              </button>
            </div>

            <div className="pt-2 border-t border-white/20 flex flex-wrap items-center justify-start gap-3 text-xs text-slate-100">
              <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                <ShieldCheck className="w-4 h-4" /> Vrindavan Ashram Documentary
              </span>
              <span className="text-white/40">•</span>
              <span className="text-slate-100 font-medium">80G &amp; FCRA Verified</span>
            </div>
          </div>
        </div>
      </div>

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

      {/* Scroll Indicator */}
      <button
        onClick={handleScrollToAbout}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group bg-transparent border-none p-0 focus:outline-none"
        aria-label="Scroll to About Section"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90 group-hover:text-amber-300 transition-colors mb-2 font-sans">
          SCROLL
        </span>
        <div className="relative w-[1px] h-[30px] bg-white/30 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 w-[1px] h-3 bg-gradient-to-b from-amber-300 via-amber-400 to-[#e65100] rounded-full animate-hero-scroll" />
        </div>
      </button>
    </section>
  );
};
