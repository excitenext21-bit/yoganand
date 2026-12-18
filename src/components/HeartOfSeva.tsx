import React, { useState } from 'react';
import { 
  ArrowUpRight
} from 'lucide-react';

interface HeartOfSevaProps {
  onOpenDonate: (portalType: 'indian' | 'foreign', programName?: string) => void;
}

interface SevaOption {
  id: string;
  name: string;
  desc: string;
  fullDesc: string;
  amount: number | null;
  amountLabel: string;
}

const SEVA_OPTIONS: SevaOption[] = [
  { id: 'adopt', name: 'Adopt a Mother', desc: 'everything one mother needs for a month', fullDesc: 'Everything one mother needs for a month: wholesome meals, daily milk, medical care, clothing, and loving shelter.', amount: 10000, amountLabel: '₹10,000' },
  { id: 'nitya-aahar', name: 'Nitya Aahar Seva', desc: 'daily milk and vegetables', fullDesc: 'Daily fresh A2 cow milk and seasonal vegetables delivered to elderly mothers across Vrindavan and Radhakund.', amount: 5000, amountLabel: '₹5,000' },
  { id: 'anna', name: 'Anna Seva', desc: 'monthly ration', fullDesc: 'Complete monthly ration kit including wheat flour, rice, lentils, cooking oil, and essential groceries.', amount: 7500, amountLabel: '₹7,500' },
  { id: 'vastra', name: 'Vastra Seva', desc: 'clothing', fullDesc: 'Clean sarees, blouses, petticoats, and warm seasonal clothing for elderly mothers.', amount: 5000, amountLabel: '₹5,000' },
  { id: 'shayan', name: 'Shayan Seva', desc: 'bedding', fullDesc: 'Clean, comfortable mattresses, sheets, and warm winter blankets for restful sleep.', amount: 2000, amountLabel: '₹2,000' },
  { id: 'paduka', name: 'Paduka Seva', desc: 'footwear', fullDesc: 'Comfortable, supportive footwear to protect elderly mothers as they walk.', amount: 1500, amountLabel: '₹1,500' },
  { id: 'aarogyavardhan', name: 'Aarogyavardhan Seva', desc: 'medical care', fullDesc: 'Free OPD consultations, chronic prescriptions, diagnostic tests, surgeries, and hospital care.', amount: 2000, amountLabel: '₹2,000' },
  { id: 'pashu', name: 'Pashu Seva', desc: 'feed the animals', fullDesc: "Two nutritious meals every day for Vrindavan's street dogs, cows, bulls, and monkeys.", amount: null, amountLabel: 'Any amount' },
];

export const HeartOfSeva: React.FC<HeartOfSevaProps> = ({ onOpenDonate }) => {
  const [selectedSevaId, setSelectedSevaId] = useState<string>('adopt');

  const selectedSeva = SEVA_OPTIONS.find(s => s.id === selectedSevaId) || SEVA_OPTIONS[0];

  return (
    <section id="heart-of-seva" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-slate-50/60 to-white border-b border-slate-200">
      {/* Fit to screen container with generous padding */}
      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Hero Calculator Section matching reference image - Center Aligned & Fit to Screen */}
        <div className="w-full bg-[#eef3ea] p-3 sm:p-5 lg:p-7 rounded-[32px] sm:rounded-[44px] shadow-xs">
          
          <div className="w-full bg-white rounded-[24px] sm:rounded-[36px] shadow-xl border border-slate-200/70 p-5 sm:p-8 lg:p-12">
            
            {/* Main 2-Column Bento Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading, Subtext, Calculator Tier & Controls, Action Buttons, Stats */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-5 sm:space-y-6">
                
                {/* Section Headline matching standardized font properties */}
                <div className="space-y-2">
                  <h2
                    style={{ fontSize: '24px', color: '#18181b' }}
                    className="!text-[24px] sm:!text-[26px] font-normal tracking-[-0.02em] !text-[#18181b] leading-snug m-0 font-heading"
                  >
                    A sacred way to serve &amp; restore dignity
                  </h2>
                  <p className="text-slate-600 text-[16px] font-sans font-normal leading-relaxed m-0 max-w-lg">
                    Help us extend care and expand our services. Choose a seva:
                  </p>
                </div>

                {/* Active Tier Dynamic Card */}
                <div className="bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-100 space-y-3">
                  
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-[24px] sm:text-[29px] font-extrabold font-heading tracking-tight leading-none text-[#003896]">
                      {selectedSeva.amountLabel}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#003896] font-heading m-0 leading-snug">
                    {selectedSeva.name}
                  </h3>

                  <p className="text-[#444444] text-[16px] leading-relaxed font-sans m-0">
                    {selectedSeva.fullDesc}
                  </p>

                  {/* Direct Seva Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200/60">
                    {SEVA_OPTIONS.map((seva) => {
                      const isSevaActive = selectedSevaId === seva.id;
                      return (
                        <button
                          key={seva.id}
                          type="button"
                          onClick={() => setSelectedSevaId(seva.id)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            isSevaActive
                              ? 'bg-[#003896] text-white border-[#003896] shadow-xs'
                              : 'bg-white hover:bg-[#F4F6FA] text-[#18181b] border-slate-200/80'
                          }`}
                        >
                          <span className={`text-[16px] font-semibold font-sans truncate ${isSevaActive ? 'text-white' : 'text-[#18181b]'}`}>
                            {seva.name}
                          </span>
                          <span className={`text-xs font-bold font-sans shrink-0 px-2 py-0.5 rounded-md ${
                            isSevaActive
                              ? 'bg-[#FACC15] text-[#18181b]'
                              : 'bg-[#F4F6FA] text-[#003896]'
                          }`}>
                            {seva.amountLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                </div>

                {/* Donate Now Button (same style as Hero section, right-aligned) */}
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenDonate('indian', `${selectedSeva.name} (${selectedSeva.desc})`)}
                    className="btn-donate text-[13px] font-semibold cursor-pointer"
                  >
                    <span>Donate Now</span>
                  </button>
                </div>

              </div>

              {/* Right Column: The 3-Photo Bento Collage from the Reference Image */}
              <div className="lg:col-span-5 relative w-full max-w-[460px] mx-auto min-h-[440px] sm:min-h-[480px]">
                
                {/* Floating Cyan Circle with Diagonal Arrow */}
                <div className="w-11 h-11 rounded-full bg-[#89d0ec] text-white flex items-center justify-center shadow-lg absolute -top-3 left-[46%] z-20 hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-5 h-5 stroke-[1]" />
                </div>

                {/* Floating Sparkles & Accent Dots */}
                <span className="absolute top-28 right-[48%] text-[#003896] text-base font-bold select-none z-20">✦</span>
                <span className="absolute bottom-24 right-[42%] text-[#003896] text-sm font-bold select-none z-20">✦</span>
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/80 absolute bottom-16 right-16 z-20"></div>
                <div className="w-2 h-2 rounded-full bg-purple-400/80 absolute top-8 right-12 z-20"></div>

                {/* Bento Card 1: Top-Left (Pastel Sky Blue Background) */}
                <div className="absolute top-2 left-0 w-[52%] aspect-4/5 rounded-[28px] overflow-hidden bg-[#89d0ec] shadow-md border-2 border-white z-10 group">
                  <img 
                    src="/images/in-person-seva-card.jpg" 
                    alt="Mother in Vrindavan" 
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Bento Card 2: Top-Right (Pastel Lilac Background, Shifted Lower) */}
                <div className="absolute top-14 right-0 w-[47%] aspect-4/5 rounded-[28px] overflow-hidden bg-[#b8a5ea] shadow-md border-2 border-white z-10 group">
                  <img 
                    src="/images/fb-mothers-prayer-circle.jpg" 
                    alt="Mothers gathered in daily prayer" 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Bento Card 3: Bottom-Left (Pastel Sage Green Background) */}
                <div className="absolute bottom-0 left-6 w-[52%] aspect-4/3 rounded-[28px] overflow-hidden bg-[#77a884] shadow-md border-2 border-white z-10 group">
                  <img 
                    src="/images/heart-of-seva-fb-source.jpg" 
                    alt="Mother smiling with loving volunteers" 
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
