import React, { useState, useEffect } from 'react';
import { ArrowRight, Heart, Quote, X } from 'lucide-react';

interface HappyMatasShowcaseProps {
  onOpenDonate?: (portalType: 'indian' | 'foreign') => void;
  onExploreStories?: () => void;
}

interface RealMotherStory {
  id: string;
  name: string;
  image: string;
  imagePos: string;
  oneLine: string;
  fullStory: string;
}

const REAL_MOTHER_STORIES: RealMotherStory[] = [
  {
    id: 'bhakti-manaa-maa',
    name: 'Bhakti Manaa Maa',
    image: '/images/trust_matas/story-bhakti-manaa-maa.jpg?v=4',
    imagePos: 'object-center',
    oneLine: '“I am very happy here, and I am going to be here till I die.”',
    fullStory:
      "After my husband threw me out, my own community told me, 'This is not your home.' With the blessings of Guruji and Radha Rani, I came straight to the Yogananda Trust. I am very happy here, and I am going to be here till I die.",
  },
  {
    id: 'deepali-maa',
    name: 'Deepali Maa',
    image: '/images/trust_matas/story-deepali-maa.jpg?v=3',
    imagePos: 'object-center',
    oneLine: '“An ashram without walls is what I feel the Yogananda Trust is.”',
    fullStory:
      'An ashram without walls is what I feel the Yogananda Trust is. It feels like one big family. I am assured of my daily milk, vegetables and monthly ration, and they take me to the hospital and bring me medicines.',
  },
  {
    id: 'aalo-maa',
    name: 'Aalo Maa',
    image: '/images/trust_matas/story-aalo-maa.jpg?v=4',
    imagePos: 'object-center',
    oneLine: '“They are my mother, my father, my everything.”',
    fullStory:
      'I came to Vrindavan and lived under a neem tree. A sevak took me to the ashram, and they took me to a hospital in Gurgaon for treatment. I have no one else in the world except the staff of the Yogananda Trust. They are my mother, my father, my everything.',
  },
  {
    id: 'annapurna-maa',
    name: 'Annapurna Maa',
    image: '/images/trust_matas/story-annapurna-maa.jpg?v=4',
    imagePos: 'object-center',
    oneLine: '“I have found peace and happiness I never thought possible.”',
    fullStory:
      'My husband died early and I raised two children alone. When they grew up, they abused me. When I met the sevaks of the Yogananda Trust, I begged them to take me with them. I have found peace and happiness I never thought I could have in this lifetime.',
  },
];

export const HappyMatasShowcase: React.FC<HappyMatasShowcaseProps> = ({
  onOpenDonate,
}) => {
  const [selectedMother, setSelectedMother] = useState<RealMotherStory | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedMother) {
        setSelectedMother(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMother]);

  return (
    <section className="relative py-14 sm:py-18 bg-[#facc15] text-[#0f172a] overflow-hidden border-y border-[#eab308]/60">
      <div className="site-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2
            style={{ fontSize: '28px' }}
            className="!text-[24px] sm:!text-[28px] font-medium tracking-[-0.015em] text-[#0f172a] leading-snug m-0 font-heading"
          >
            Trusted by mothers from across the nation
          </h2>
          <p className="text-[#1e293b]/85 text-sm sm:text-[15.5px] leading-relaxed m-0 font-sans">
            Real stories of dignity, shelter, and loving family care in Vrindavan.
          </p>
        </div>

        {/* Single Row of 4 Real Mothers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REAL_MOTHER_STORIES.map((mother) => (
            <article
              key={mother.id}
              onClick={() => setSelectedMother(mother)}
              className="group bg-white rounded-2xl border border-[#eab308]/40 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  <img
                    src={mother.image}
                    alt={mother.name}
                    className={`w-full h-full object-cover ${mother.imagePos} transition-transform duration-500 group-hover:scale-105`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="p-5 pb-3 space-y-2">
                  <h3 className="!text-[18px] font-semibold text-[#003896] group-hover:text-[#002878] transition-colors font-heading m-0 leading-snug">
                    {mother.name}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed font-sans m-0 line-clamp-2">
                    {mother.oneLine}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMother(mother);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003896] hover:text-[#e65100] transition-colors cursor-pointer bg-transparent border-0 p-0 font-sans"
                >
                  <span>Read her story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Paramhansa Yogananda Quote */}
        <div className="max-w-3xl mx-auto text-center pt-2 px-2">
          <p
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            className="text-[16px] sm:text-[18px] italic text-[#0f172a] leading-relaxed m-0"
          >
            <span className="text-[#003896] font-bold not-italic mr-1">&ldquo;</span>
            This day I will establish goodness on the altar of my every activity. I will behold goodness enthroned on the altar of each soul.
            <span className="text-[#003896] font-bold not-italic ml-1">&rdquo;</span>
            <span className="block sm:inline sm:ml-2 not-italic text-sm sm:text-[15px] font-bold text-[#003896] font-sans mt-1.5 sm:mt-0">
              — Paramhansa Yogananda
            </span>
          </p>
        </div>
      </div>

      {/* Full Story Modal */}
      {selectedMother && (
        <div
          onClick={() => setSelectedMother(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001a4d]/75 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-blue-200 animate-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={() => setSelectedMother(null)}
              aria-label="Close story"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#003896] hover:bg-[#e65100] text-white flex items-center justify-center transition-colors cursor-pointer border-0 shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-[#facc15] shadow-sm bg-slate-100">
                  <img
                    src={selectedMother.image}
                    alt={selectedMother.name}
                    className={`w-full h-full object-cover ${selectedMother.imagePos}`}
                  />
                </div>
                <div className="space-y-1 pr-8">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#e65100] font-sans block">
                    In Her Own Words
                  </span>
                  <h3 className="!text-xl sm:!text-2xl font-bold text-[#003896] font-heading m-0">
                    {selectedMother.name}
                  </h3>
                </div>
              </div>

              <div className="bg-[#f4f8fe] rounded-2xl p-5 sm:p-6 border border-blue-100 relative space-y-3">
                <Quote className="w-6 h-6 text-[#facc15] fill-[#facc15]/30" />
                <p className="text-[#1e293b] text-base sm:text-[17px] leading-relaxed font-sans m-0">
                  &ldquo;{selectedMother.fullStory}&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedMother(null)}
                  className="px-4 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer bg-transparent border border-slate-200"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMother(null);
                    onOpenDonate?.('indian');
                  }}
                  className="btn-donate text-sm font-semibold cursor-pointer inline-flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Support Our Mothers (80G)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
