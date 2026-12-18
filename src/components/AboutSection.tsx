import React from 'react';
import { Link } from 'react-router-dom';

interface AboutSectionProps {
  onOpenDonate?: (portalType: 'indian' | 'foreign') => void;
}

const SLIDING_MATA_IMAGES = [
  {
    src: '/images/fb-ashram-smiling.jpg',
    alt: 'Smiling mother cared for at Matri Seva Ashram in Vrindavan',
    caption: 'Matri Seva Ashram — Holy Vrindavan',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/fb-cabbage-milk.jpg',
    alt: 'Matri Seva Community doorstep care and monthly ration support',
    caption: 'Matri Seva Community Care',
    objectPosition: 'center 10%',
  },
  {
    src: '/images/fb-clinic-opd-aid.jpg',
    alt: 'Smiling elderly mothers healed and cared for under Aarogyavardhan',
    caption: 'Aarogyavardhan Free Healthcare & Eye Care',
    objectPosition: 'center 18%',
  },
  {
    src: '/images/meal-heals-real-launch.png',
    alt: 'Meal Heals hot Sattvic meal distribution outside AIIMS, New Delhi',
    caption: 'Meal Heals — Daily Hot Sattvic Prasad',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/heart-of-seva-fb-source.jpg',
    alt: 'Circle of Love compassionate fellowship with Vrindavan Mothers',
    caption: 'Circle of Love & Spiritual Fellowship',
    objectPosition: 'center 18%',
  },
  {
    src: '/images/in-person-seva-card.jpg',
    alt: 'In-Person Seva pilgrimage and devotional service in Vrindavan',
    caption: 'In-Person Seva Pilgrimage',
    objectPosition: 'center 25%',
  },
  {
    src: '/images/fb-mothers-prayer-circle.jpg',
    alt: 'Mothers gathered in daily healing prayer circle in Vrindavan',
    caption: 'Healing Prayer Circle',
    objectPosition: 'center 20%',
  },
  {
    src: '/images/impact-calculator-card.jpg',
    alt: 'Smiling mother supported by Yogananda Trust seva initiatives',
    caption: '100% Direct & Transparent Seva',
    objectPosition: 'center 25%',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = () => {
  // Duplicate list for seamless infinite right-to-left loop (0% -> -50%)
  const loopImages = [...SLIDING_MATA_IMAGES, ...SLIDING_MATA_IMAGES];

  return (
    <section id="about" className="bg-white text-slate-800 relative w-full pt-6 sm:pt-8 lg:pt-10 pb-8 sm:pb-10">

      {/* Top Overview: 2-Card Style matching reference image (Left = Right-to-Left Sliding Maa Images, Right = Previous About Contents) */}
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">

          {/* =================================================================
              LEFT CARD (5 cols):
              Rounded Card with Maa Images Sliding from Right to Left
              (Pauses on Hover) - Clean Drop Shadow matching calculator style
              ================================================================= */}
          <div className="lg:col-span-5 relative rounded-[28px] sm:rounded-[34px] bg-[#f5f5f2] p-2.5 sm:p-3 overflow-hidden min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-stretch hover-pause-slide-rtl select-none border border-slate-200/70 shadow-xl shadow-slate-300/40">
            <div className="relative w-full h-full rounded-[22px] sm:rounded-[26px] overflow-hidden flex items-stretch">
              <div className="animate-slide-rtl-about flex items-stretch gap-2.5 h-full w-max">
                {loopImages.map((img, index) => (
                  <div
                    key={`${img.src}-${index}`}
                    className="relative w-[280px] sm:w-[340px] lg:w-[380px] h-full min-h-[350px] sm:min-h-[410px] lg:min-h-[448px] rounded-[18px] sm:rounded-[22px] overflow-hidden shrink-0 shadow-sm border border-white/60 bg-slate-100"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      style={{ objectPosition: img.objectPosition || 'center 18%' }}
                      className="w-full h-full object-cover brightness-[1.06] contrast-[1.02]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />
                    <span className="absolute bottom-3 left-3.5 right-3.5 z-10 text-white text-xs sm:text-sm font-medium tracking-wide drop-shadow-md font-sans">
                      {img.caption}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================================
              RIGHT CARD (7 cols):
              Soft Warm Stone Card with Previous About Us Contents, Stats,
              White Pill Button & Yellow-Lime Starburst Circle (No Drop Shadow)
              ================================================================= */}
          <div className="lg:col-span-7 rounded-[28px] sm:rounded-[34px] bg-[#f5f5f2] p-6 sm:p-9 lg:p-12 flex flex-col justify-between space-y-5 sm:space-y-6 border border-slate-200/60">

            <div className="space-y-4 sm:space-y-5">
              {/* Header: 24px Normal Case, Strict Typography Standard */}
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-slate-800 font-sans">
                    OUR SACRED MANDATE
                  </span>
                  <div className="w-10 h-[1.5px] bg-slate-300"></div>
                </div>
                <h2
                  style={{ fontSize: '24px' }}
                  className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] text-[#18181b] leading-snug font-heading m-0"
                >
                  Founded on the sacred principle of Matri Seva
                </h2>
              </div>

              <p className="text-slate-700 text-[16px] leading-relaxed font-sans m-0">
                <strong>Paramhansa Yogananda Public Charitable Trust</strong> began in August 2015 with one vision: that every aged, abandoned and destitute person can live a life of dignity and self-respect. Since then we have given thousands of elderly women, mostly widows, a home, care and a family.
              </p>

              <blockquote className="border-l-[3px] border-[#FACC15] pl-4 py-1.5 my-5 text-slate-600 italic text-[16px] leading-relaxed font-sans">
                &ldquo;As you forget self in service to others, you will find that, without seeking it, your own cup of happiness will be full.&rdquo; &mdash; <strong className="font-bold text-slate-800">Paramhansa Yogananda</strong>
              </blockquote>

              {/* Inline Sleek Data Points */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-slate-200/90 items-center">
                <div className="space-y-0.5">
                  <span className="text-xl sm:text-2xl lg:text-[26px] font-normal tracking-tight text-[#18181b] font-heading block whitespace-nowrap">
                    August 2015
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-500 font-sans m-0 whitespace-nowrap">Founded in Holy Vrindavan</p>
                </div>
                <div className="space-y-0.5 border-l border-slate-200 pl-3 sm:pl-5">
                  <span className="text-xl sm:text-2xl lg:text-[26px] font-normal tracking-tight text-[#18181b] font-heading block whitespace-nowrap">
                    1,400+
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-500 font-sans m-0 whitespace-nowrap">Maa in Daily Care</p>
                </div>
                <div className="space-y-0.5 border-l border-slate-200 pl-3 sm:pl-5">
                  <span className="text-xl sm:text-2xl lg:text-[26px] font-normal tracking-tight text-[#18181b] font-heading block whitespace-nowrap">
                    100%
                  </span>
                  <p className="text-[11px] sm:text-xs text-slate-500 font-sans m-0 whitespace-nowrap">Free Dignified Seva</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="btn-donate text-[13px] font-semibold cursor-pointer"
                >
                  <span>Read More</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
