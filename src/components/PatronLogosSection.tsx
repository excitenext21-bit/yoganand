import React, { useState, useEffect } from 'react';

interface PatronLogo {
  id: string;
  name: string;
  src: string;
}

const PATRON_SLOTS: PatronLogo[][] = [
  // Slot 1
  [
    { id: 'concor', name: 'CONCOR', src: '/images/patrons/extracted/logo-01.png' },
    { id: 'nbcc', name: 'NBCC', src: '/images/patrons/extracted/logo-04.png' },
    { id: 'icertis', name: 'Icertis', src: '/images/patrons/extracted/logo-22.png' },
    { id: 'virchow', name: 'Virchow Laboratories Limited', src: '/images/patrons/extracted/logo-27.png' },
    { id: 'vulkan', name: 'VULKAN', src: '/images/patrons/extracted/logo-16.png' },
    { id: 'trac1', name: 'TRAC1 Logistics', src: '/images/patrons/extracted/logo-34.png' },
  ],
  // Slot 2
  [
    { id: 'indianoil', name: 'IndianOil', src: '/images/patrons/extracted/logo-02.png' },
    { id: 'seci', name: 'SECI', src: '/images/patrons/extracted/logo-08.png' },
    { id: 'kama-ayurveda', name: 'Kama Ayurveda', src: '/images/patrons/extracted/logo-11.png' },
    { id: 'shamdasani', name: 'Shamdasani Foundation', src: '/images/patrons/extracted/logo-17.png' },
    { id: 'games2win', name: 'Games2Win', src: '/images/patrons/extracted/logo-28.png' },
    { id: 'cw-warranties', name: 'CW Corporate Warranties', src: '/images/patrons/extracted/logo-35.png' },
  ],
  // Slot 3
  [
    { id: 'ongc', name: 'ONGC', src: '/images/patrons/extracted/logo-03.png' },
    { id: 'dlf-brands', name: 'DLF Brands', src: '/images/patrons/extracted/logo-30.png' },
    { id: 'ais-glass', name: 'AIS Asahi India Glass', src: '/images/patrons/extracted/logo-14.png' },
    { id: 'pure-home', name: 'PURE Home + Living', src: '/images/patrons/extracted/logo-23.png' },
    { id: 'mahalaxmi', name: 'Mahalaxmi Foundation', src: '/images/patrons/extracted/logo-19.png' },
    { id: 'ongc-partner', name: 'ONGC', src: '/images/patrons/extracted/logo-03.png' },
  ],
  // Slot 4
  [
    { id: 'tata-steel', name: 'TATA Steel', src: '/images/patrons/extracted/logo-09.png' },
    { id: 'mcx', name: 'MCX', src: '/images/patrons/extracted/logo-15.png' },
    { id: 'ananda', name: 'Ananda', src: '/images/patrons/extracted/logo-12.png' },
    { id: 'enginetech', name: 'Enginetech Systems', src: '/images/patrons/extracted/logo-18.png' },
    { id: 'sedin', name: 'Sedin', src: '/images/patrons/extracted/logo-25.png' },
    { id: 'concor-partner', name: 'CONCOR', src: '/images/patrons/extracted/logo-01.png' },
  ],
  // Slot 5
  [
    { id: 'adobe', name: 'Adobe', src: '/images/patrons/extracted/logo-13.png' },
    { id: 'apollo', name: 'Apollo Foundation', src: '/images/patrons/extracted/logo-31.png' },
    { id: 'everest', name: 'Everest Industries', src: '/images/patrons/extracted/logo-05.png' },
    { id: '24-7-intouch', name: '24-7 InTouch', src: '/images/patrons/extracted/logo-21.png' },
    { id: 'guru-kripa', name: 'Guru Kripa Enterprises', src: '/images/patrons/extracted/logo-20.png' },
    { id: 'nirmal-trust', name: 'Nirmal Charitable Trust', src: '/images/patrons/extracted/logo-10.png' },
  ],
  // Slot 6
  [
    { id: 'dabur', name: 'Dabur', src: '/images/patrons/extracted/logo-29.png' },
    { id: 'billion-hearts', name: 'Billion Hearts Beating', src: '/images/patrons/extracted/logo-32.png' },
    { id: 'dixon', name: 'Dixon', src: '/images/patrons/extracted/logo-33.png' },
    { id: 'aerol', name: 'Aerol', src: '/images/patrons/extracted/logo-07.png' },
    { id: 'plaza-partners', name: 'Plaza Partners', src: '/images/patrons/extracted/logo-26.png' },
    { id: 'prem-traders', name: 'Prem Traders', src: '/images/patrons/extracted/logo-24.png' },
  ],
];

const TOTAL_SETS = 6;

export const PatronLogosSection: React.FC = () => {
  const [slotIndices, setSlotIndices] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [animatingSlots, setAnimatingSlots] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  const [activeSetIndex, setActiveSetIndex] = useState<number>(0);

  const triggerWaveTransition = (targetSet: number) => {
    setActiveSetIndex(targetSet);

    [0, 1, 2, 3, 4, 5].forEach((slotIndex) => {
      setTimeout(() => {
        setSlotIndices((prev) => {
          const next = [...prev];
          next[slotIndex] = targetSet;
          return next;
        });

        setAnimatingSlots((prev) => {
          const next = [...prev];
          next[slotIndex] = true;
          return next;
        });

        setTimeout(() => {
          setAnimatingSlots((prev) => {
            const next = [...prev];
            next[slotIndex] = false;
            return next;
          });
        }, 650);
      }, slotIndex * 75);
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSetIndex((current) => {
        const nextSet = (current + 1) % TOTAL_SETS;
        triggerWaveTransition(nextSet);
        return nextSet;
      });
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#002878] py-6 sm:py-8 border-b border-blue-900/60 text-white overflow-hidden relative select-none shadow-sm">
      <div className="site-container px-4 sm:px-6">
        {/* Left-Aligned Eyebrow Heading */}
        <div className="flex items-center gap-3 mb-5 sm:mb-6 text-left">
          <span
            style={{ color: '#ffffff' }}
            className="text-[11px] sm:text-[12px] uppercase tracking-[0.25em] font-bold !text-white font-sans opacity-95"
          >
            OUR PATRONS / DONORS
          </span>
          <div className="w-12 sm:w-16 h-[1.5px] bg-white/40" />
        </div>

        {/* 6 Real Patron Logo Slots */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-center justify-items-center">
          {PATRON_SLOTS.map((slotLogos, slotIndex) => {
            const currentLogoIndex = slotIndices[slotIndex];
            const activeLogo = slotLogos[currentLogoIndex];
            const isBouncing = animatingSlots[slotIndex];

            return (
              <button
                key={slotIndex}
                type="button"
                title={`${activeLogo.name} (Click to view next patron)`}
                onClick={() => {
                  setSlotIndices((prev) => {
                    const next = [...prev];
                    next[slotIndex] = (next[slotIndex] + 1) % slotLogos.length;
                    return next;
                  });
                  setAnimatingSlots((prev) => {
                    const next = [...prev];
                    next[slotIndex] = true;
                    return next;
                  });
                  setTimeout(() => {
                    setAnimatingSlots((prev) => {
                      const next = [...prev];
                      next[slotIndex] = false;
                      return next;
                    });
                  }, 750);
                }}
                className="w-full h-16 sm:h-[72px] rounded-xl bg-white px-4 py-2 flex items-center justify-center relative overflow-hidden cursor-pointer border border-white/15 shadow-sm hover:shadow-md hover:border-[#facc15] transition-all"
              >
                <div
                  key={`${slotIndex}-${activeLogo.id}`}
                  className={`w-full h-full flex items-center justify-center ${
                    isBouncing ? 'animate-drop-bounce' : ''
                  }`}
                  style={{ willChange: 'transform, opacity' }}
                >
                  <img
                    src={activeLogo.src}
                    alt={activeLogo.name}
                    draggable={false}
                    className="max-h-11 sm:max-h-12 max-w-[145px] w-auto h-auto object-contain select-none"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Progress Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-4 sm:mt-5">
          {[0, 1, 2, 3, 4, 5].map((setIdx) => (
            <button
              key={setIdx}
              type="button"
              onClick={() => triggerWaveTransition(setIdx)}
              className={`h-1 rounded-full transition-all duration-300 cursor-pointer border-0 p-0 ${
                activeSetIndex === setIdx
                  ? 'w-5 sm:w-6 bg-[#facc15]'
                  : 'w-1.5 bg-white/35 hover:bg-white/70'
              }`}
              aria-label={`View patrons group ${setIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
