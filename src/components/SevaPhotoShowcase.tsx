import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ShowcaseSlide {
  image: string;
  caption: string;
  pos?: string;
}

interface SevaPhotoShowcaseProps {
  slides: ShowcaseSlide[];
  label?: string;
}

/**
 * Editorial natural-aspect filmstrip gallery: displays landscape, square, and
 * portrait photos side-by-side in their true proportions with zero cropping,
 * drag scrolling, click-to-focus, and non-intrusive auto-advance.
 */
export const SevaPhotoShowcase: React.FC<SevaPhotoShowcaseProps> = ({
  slides,
  label = 'Photo',
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const safeIndex = slideIndex % slides.length;
  const activeSlide = slides[safeIndex];

  const centerSlideInTrack = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.children[idx] as HTMLElement | undefined;
    if (!item) return;
    const targetLeft = item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  const selectSlide = useCallback(
    (idx: number) => {
      const normalized = ((idx % slides.length) + slides.length) % slides.length;
      setSlideIndex(normalized);
      centerSlideInTrack(normalized);
    },
    [slides.length, centerSlideInTrack]
  );

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => {
        const next = (prev + 1) % slides.length;
        centerSlideInTrack(next);
        return next;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length, centerSlideInTrack]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsPaused(true);
    dragRef.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.pageX - dragRef.current.startX;
    if (Math.abs(dx) > 5) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      e.preventDefault();
      trackRef.current.scrollLeft = dragRef.current.scrollLeft - dx * 1.15;
    }
  };

  const stopDrag = () => {
    dragRef.current.active = false;
    setIsPaused(false);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={stopDrag}
      className="space-y-4"
    >
      {/* Draggable Natural-Aspect Filmstrip */}
      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => {
          dragRef.current.active = false;
        }}
        className="flex items-center gap-6 sm:gap-8 overflow-x-auto py-8 sm:py-10 px-6 sm:px-12 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={`${slide.image}-${idx}`}
              type="button"
              onClick={() => {
                if (dragRef.current.moved) return;
                selectSlide(idx);
              }}
              aria-label={`View ${label} ${idx + 1}: ${slide.caption}`}
              className={`group relative shrink-0 w-[260px] sm:w-[320px] lg:w-[360px] h-[200px] sm:h-[240px] lg:h-[270px] rounded-lg overflow-hidden p-0.5 bg-white border border-slate-200/70 cursor-pointer origin-center transition-all duration-500 ease-out text-left ${
                isActive
                  ? 'scale-[1.2] z-20 shadow-2xl opacity-100'
                  : 'scale-100 z-10 shadow-xs opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.caption}
                draggable={false}
                className={`w-full h-full object-cover ${slide.pos || 'object-[center_8%]'} rounded-[6px] block pointer-events-none brightness-[1.03] contrast-[1.04] saturate-[1.08]`}
              />
            </button>
          );
        })}
      </div>

      {/* Sleek Editorial Caption + Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 px-1 border-t border-slate-200/70">
        <div className="flex items-baseline gap-3 min-w-0 pt-2">
          <span className="text-xs font-bold tracking-[0.18em] text-[#003896] font-sans shrink-0">
            {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <p className="text-sm sm:text-[15.5px] text-[#18181b] font-sans font-normal leading-snug m-0">
            {activeSlide.caption}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3.5 shrink-0 pt-2">
          <div className="flex items-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={`dot-${s.image}-${idx}`}
                type="button"
                onClick={() => selectSlide(idx)}
                aria-label={`Jump to ${label} ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer border-0 p-0 ${
                  idx === safeIndex
                    ? 'w-6 bg-[#003896]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectSlide(safeIndex - 1)}
              aria-label={`Previous ${label}`}
              className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#003896] hover:bg-[#003896] text-[#0f172a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectSlide(safeIndex + 1)}
              aria-label={`Next ${label}`}
              className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:border-[#003896] hover:bg-[#003896] text-[#0f172a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
