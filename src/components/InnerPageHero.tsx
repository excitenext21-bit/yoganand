import React from 'react';

export interface InnerPageHeroProps {
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  logoSrc?: string;
  showLogo?: boolean;
  eyebrow?: string;
  titlePrefix?: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  donateButtonText?: string;
  onDonate: () => void;
  minHeightClass?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export const InnerPageHero: React.FC<InnerPageHeroProps> = ({
  imageSrc,
  imageAlt = 'Vrindavan sacred seva',
  imagePosition = 'object-[center_35%]',
  logoSrc,
  showLogo = true,
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  donateButtonText = 'Donate Now (80G)',
  onDonate,
  minHeightClass = 'min-h-[50vh]',
  align = 'left',
  theme = 'light',
}) => {
  const isLeft = align === 'left';
  const isLight = theme === 'light';

  // Automatically select the optimal transparent logo if not explicitly overridden:
  // for light theme: /images/mainlogo-transparent.png (blue text without background)
  // for dark theme: /images/footer-logo.png (white text without background)
  const resolvedLogo =
    logoSrc ||
    (isLight ? '/images/mainlogo-transparent.png' : '/images/footer-logo.png');

  return (
    <section
      className={`relative w-full ${minHeightClass} flex items-center overflow-hidden ${
        isLight ? 'text-[#18181b] bg-[#fbfaf8]' : 'text-white'
      } pt-32 sm:pt-36 lg:pt-40 pb-14 sm:pb-16 px-4 select-none`}
    >
      {/* Full Background Photograph */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className={`absolute inset-0 w-full h-full object-cover ${imagePosition} scale-[1.02] transform transition-transform duration-1000 ease-out`}
      />

      {/* Atmospheric Overlays based on Light or Dark theme */}
      {isLight ? (
        <>
          {/* Light Theme: Radiant Ivory & Soft Stone Gradient Wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#fbfaf8]/70 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#fbfaf8] via-[#fbfaf8]/95 sm:via-[#fbfaf8]/90 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#fbfaf8] via-transparent to-white/60 pointer-events-none"
          />
        </>
      ) : (
        <>
          {/* Dark Theme: Atmospheric Cinematic Navy / Slate Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/70 to-[#0a0f1d]/80 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0a0f1d]/95 via-[#0a0f1d]/75 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(0,0,0,0.1)_0%,rgba(10,15,29,0.75)_100%)] pointer-events-none"
          />
        </>
      )}

      {/* Editorial Content */}
      <div
        className={`relative z-10 site-container max-w-5xl w-full ${
          isLeft ? 'text-left' : 'text-center mx-auto'
        } space-y-5 sm:space-y-6`}
      >
        {/* Top Heading Logo without background */}
        {showLogo && resolvedLogo && (
          <div className={isLeft ? 'flex justify-start' : 'flex justify-center'}>
            <img
              src={resolvedLogo}
              alt="Paramhansa Yogananda Public Charitable Trust"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
        )}

        {/* Subtle Eyebrow Tag (rendered only when provided) */}
        {eyebrow && (
          <div className={isLeft ? 'flex justify-start' : 'flex justify-center'}>
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase font-sans shadow-xs ${
                isLight
                  ? 'bg-[#003896]/10 border border-[#003896]/20 text-[#003896]'
                  : 'bg-white/10 backdrop-blur-md border border-white/20 text-[#facc15]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  isLight ? 'bg-[#003896]' : 'bg-[#facc15]'
                }`}
              />
              <span>{eyebrow}</span>
            </div>
          </div>
        )}

        {/* Display Headline: Mix of Clean Modern Sans & Expressive Italic Serif */}
        <h1
          className={`text-[32px] sm:text-[42px] lg:text-[50px] font-light tracking-[-0.025em] leading-[1.15] max-w-3xl m-0 font-sans ${
            isLight ? 'text-[#18181b]' : 'text-white'
          } ${isLeft ? '' : 'mx-auto'}`}
        >
          {titlePrefix && `${titlePrefix} `}
          <span
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            className={`italic font-normal ${
              isLight ? 'text-[#003896]' : 'text-[#facc15]'
            }`}
          >
            {titleHighlight}
          </span>
          {titleSuffix && ` ${titleSuffix}`}
        </h1>

        {/* Concise, Poignant Subtext */}
        <p
          className={`text-sm sm:text-base lg:text-[16.5px] leading-relaxed max-w-2xl font-sans m-0 ${
            isLight ? 'text-[#444444]' : 'text-white/85 font-light'
          } ${isLeft ? '' : 'mx-auto'}`}
        >
          {description}
        </p>

        {/* Single Primary Action: Donate Button Only */}
        <div className={`pt-2 sm:pt-3 flex ${isLeft ? 'justify-start' : 'justify-center'}`}>
          <button
            type="button"
            onClick={onDonate}
            className="btn-donate text-sm sm:text-[15px] font-semibold py-3.5 px-8 shadow-[0_10px_25px_rgba(250,204,21,0.35)] hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <span>{donateButtonText}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
