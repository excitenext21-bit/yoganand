import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Heart,
  CheckCircle2,
  Download,
  Lock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  UtensilsCrossed,
  PawPrint,
  Sparkles,
  Globe,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { DonorRecord } from '../data/mockCmsData';
import { initiateRazorpayCheckout } from '../utils/razorpay';

interface DonatePageProps {
  onAddDonorRecord: (record: DonorRecord) => void;
}

type ProgramTab = 'matri-seva' | 'aarogyavardhan' | 'pashu-seva' | 'meal-heals' | 'general';

interface DonationOption {
  id: string;
  title: string;
  amount: number;
  usdAmount: number;
  subtitle: string;
  isAnyAmount?: boolean;
}

const MATRI_SEVA_OPTIONS: DonationOption[] = [
  { id: 'ms-adopt', title: 'Adopt a Mother', amount: 10000, usdAmount: 125, subtitle: 'Everything one ashram mother needs for a month' },
  { id: 'ms-nitya', title: 'Nitya Aahar Seva', amount: 5000, usdAmount: 65, subtitle: 'Daily milk and vegetables for mothers' },
  { id: 'ms-anna', title: 'Anna Seva', amount: 7500, usdAmount: 95, subtitle: 'Monthly ration for mothers' },
  { id: 'ms-vastra', title: 'Vastra Seva', amount: 5000, usdAmount: 65, subtitle: 'Clothing for a mother' },
  { id: 'ms-shayan', title: 'Shayan Seva', amount: 2000, usdAmount: 25, subtitle: 'Bedding for an ashram mother' },
  { id: 'ms-paduka', title: 'Paduka Seva', amount: 1500, usdAmount: 20, subtitle: 'Footwear for ashram mothers' },
  { id: 'ms-vrat', title: 'Vrat Seva', amount: 1100, usdAmount: 15, subtitle: 'Fruit, snacks, sweets and milk on fasting days' },
];

const AAROGYA_OPTIONS: DonationOption[] = [
  { id: 'aa-meds', title: 'Aarogyavardhan — Medicines', amount: 2000, usdAmount: 25, subtitle: 'Medicines and regular follow-up care' },
  { id: 'aa-inv', title: 'Aarogyavardhan — Tests', amount: 5000, usdAmount: 65, subtitle: 'Medical tests and diagnostic scans' },
  { id: 'aa-hosp', title: 'Aarogyavardhan — Hospitalisation', amount: 10000, usdAmount: 125, subtitle: 'Hospital stays and 24-hour bedside attendants' },
  { id: 'aa-surg', title: 'Aarogyavardhan — Surgeries', amount: 12000, usdAmount: 150, subtitle: 'Critical care and life-saving surgeries' },
];

const PASHU_OPTIONS: DonationOption[] = [
  { id: 'ps-500', title: 'Pashu Seva', amount: 500, usdAmount: 10, subtitle: "Two meals a day for Vrindavan's animals", isAnyAmount: true },
  { id: 'ps-1100', title: 'Pashu Seva — Daily Feeding', amount: 1100, usdAmount: 15, subtitle: 'Feed street dogs, cows, bulls and monkeys', isAnyAmount: true },
  { id: 'ps-2500', title: 'Pashu Seva — Full Day Rounds', amount: 2500, usdAmount: 35, subtitle: 'Support daily ambulance feeding rounds', isAnyAmount: true },
  { id: 'ps-5000', title: 'Pashu Seva — Monthly Care', amount: 5000, usdAmount: 65, subtitle: 'Sustained nourishment across Vrindavan', isAnyAmount: true },
];

const MEAL_HEALS_OPTIONS: DonationOption[] = [
  { id: 'mh-500', title: 'Meal Heals', amount: 500, usdAmount: 10, subtitle: 'Meals for patients and caregivers outside AIIMS, New Delhi', isAnyAmount: true },
  { id: 'mh-1000', title: 'Meal Heals — 25 Plates', amount: 1000, usdAmount: 15, subtitle: 'Warm nutritious prasad & healing prayer outside AIIMS', isAnyAmount: true },
  { id: 'mh-2500', title: 'Meal Heals — 60+ Plates', amount: 2500, usdAmount: 35, subtitle: 'Daily meals for rural families waiting at AIIMS', isAnyAmount: true },
  { id: 'mh-5000', title: 'Meal Heals — Full Day Seva', amount: 5000, usdAmount: 65, subtitle: 'Support a full day of AIIMS meals', isAnyAmount: true },
];

const GENERAL_OPTIONS: DonationOption[] = [
  { id: 'gen-1100', title: 'General donation', amount: 1100, usdAmount: 15, subtitle: 'Used where the need is greatest', isAnyAmount: true },
  { id: 'gen-2500', title: 'General donation', amount: 2500, usdAmount: 35, subtitle: 'Used where the need is greatest', isAnyAmount: true },
  { id: 'gen-5000', title: 'General donation', amount: 5000, usdAmount: 65, subtitle: 'Used where the need is greatest', isAnyAmount: true },
  { id: 'gen-10000', title: 'General donation', amount: 10000, usdAmount: 125, subtitle: 'Used where the need is greatest', isAnyAmount: true },
];

interface ProgramDirectoryCard {
  title: string;
  desc: string;
  tab: ProgramTab;
  amount: number | null;
  usdAmount: number | null;
  priceLabel: string;
  image: string;
}

const ALL_DONATION_PROGRAMS: ProgramDirectoryCard[] = [
  {
    title: 'Adopt a Mother',
    desc: 'Everything one ashram mother needs for a month',
    tab: 'matri-seva',
    amount: 10000,
    usdAmount: 125,
    priceLabel: '₹10,000',
    image: '/images/fb-ashram-smiling.jpg',
  },
  {
    title: 'Nitya Aahar Seva',
    desc: 'Daily milk and vegetables for mothers',
    tab: 'matri-seva',
    amount: 5000,
    usdAmount: 65,
    priceLabel: '₹5,000',
    image: '/images/portfolio-community.jpg',
  },
  {
    title: 'Anna Seva',
    desc: 'Monthly ration for mothers',
    tab: 'matri-seva',
    amount: 7500,
    usdAmount: 95,
    priceLabel: '₹7,500',
    image: '/images/fb-ration-white-saree.jpg',
  },
  {
    title: 'Vastra Seva',
    desc: 'Clothing for a mother',
    tab: 'matri-seva',
    amount: 5000,
    usdAmount: 65,
    priceLabel: '₹5,000',
    image: '/images/fb-bedding-clothing-seva.jpg',
  },
  {
    title: 'Shayan Seva',
    desc: 'Bedding for an ashram mother',
    tab: 'matri-seva',
    amount: 2000,
    usdAmount: 25,
    priceLabel: '₹2,000',
    image: '/images/fb-bedside-care.jpg',
  },
  {
    title: 'Paduka Seva',
    desc: 'Footwear for ashram mothers',
    tab: 'matri-seva',
    amount: 1500,
    usdAmount: 20,
    priceLabel: '₹1,500',
    image: '/images/fb-vrindavan-lane.jpg',
  },
  {
    title: 'Vrat Seva',
    desc: 'Fruit, snacks, sweets and milk on fasting days',
    tab: 'matri-seva',
    amount: 1100,
    usdAmount: 15,
    priceLabel: '₹1,100',
    image: '/images/fb-fruit-prasad-seva.jpg',
  },
  {
    title: 'Aarogyavardhan',
    desc: 'Medicines, tests, hospital stays and surgeries',
    tab: 'aarogyavardhan',
    amount: 12000,
    usdAmount: 150,
    priceLabel: '₹12,000',
    image: '/images/need-healthcare.jpg',
  },
  {
    title: 'Pashu Seva',
    desc: "Two meals a day for Vrindavan's animals",
    tab: 'pashu-seva',
    amount: null,
    usdAmount: null,
    priceLabel: 'Any amount',
    image: '/images/pashu-real-hero.png',
  },
  {
    title: 'Meal Heals',
    desc: 'Meals for patients and caregivers outside AIIMS, New Delhi',
    tab: 'meal-heals',
    amount: null,
    usdAmount: null,
    priceLabel: 'Any amount',
    image: '/images/meal-heals-real-serving.png',
  },
  {
    title: 'General donation',
    desc: 'Any amount, used where the need is greatest',
    tab: 'general',
    amount: null,
    usdAmount: null,
    priceLabel: 'Any amount',
    image: '/images/circle-of-love-hero.jpg',
  },
];

const FAQS = [
  {
    q: 'Will I get a tax rebate?',
    a: 'Yes. Donations from India are tax-exempt under Section 80G of the Income Tax Act. We send your receipt by email.',
  },
  {
    q: 'How do I know my money goes to the right cause?',
    a: 'Every distribution is recorded on QR-code ID cards, and we keep a record of every beneficiary and the help each receives. You are welcome to visit Vrindavan and see the work yourself.',
  },
  {
    q: 'What are the other ways I can help?',
    a: 'Volunteer through Circle of Love or In-Person Seva, send a healing prayer request, or share our work with your friends and family.',
  },
];

export const DonatePage: React.FC<DonatePageProps> = ({ onAddDonorRecord }) => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<ProgramTab>('matri-seva');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedProgramLabel, setSelectedProgramLabel] = useState<string>('Adopt a Mother');
  const [amount, setAmount] = useState<number>(10000);
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nationality, setNationality] = useState<'Indian' | 'Non-Indian'>(
    searchParams.get('portal') === 'foreign' ? 'Non-Indian' : 'Indian'
  );
  const [panNumber, setPanNumber] = useState('');
  const [address, setAddress] = useState('');
  const [country, setCountry] = useState('United States');

  const isForeign = nationality === 'Non-Indian';
  const currencySymbol = isForeign ? '$' : '₹';
  const minCustomAmount = isForeign ? 10 : 500;

  const [wizardStep, setWizardStep] = useState<1 | 2>(1);
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [generatedReceipt, setGeneratedReceipt] = useState<DonorRecord | null>(null);
  const [isProgramsPaused, setIsProgramsPaused] = useState(false);

  const programsScrollRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const el = programsScrollRef.current;
    if (!el) return;
    let rafId: number;
    const stepScroll = () => {
      if (!isProgramsPaused && !dragStateRef.current.isDown) {
        el.scrollLeft += 0.6;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(stepScroll);
    };
    rafId = requestAnimationFrame(stepScroll);
    return () => cancelAnimationFrame(rafId);
  }, [isProgramsPaused]);

  const handleProgramsMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = programsScrollRef.current;
    if (!el) return;
    setIsProgramsPaused(true);
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleProgramsMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = programsScrollRef.current;
    if (!el || !dragStateRef.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.3;
    if (Math.abs(x - dragStateRef.current.startX) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const handleProgramsMouseUp = () => {
    dragStateRef.current.isDown = false;
    setIsProgramsPaused(false);
  };

  const scrollProgramsBy = (direction: 'left' | 'right') => {
    const el = programsScrollRef.current;
    if (!el) return;
    const distance = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  const getTabOptions = (tab: ProgramTab): DonationOption[] => {
    switch (tab) {
      case 'matri-seva':
        return MATRI_SEVA_OPTIONS;
      case 'aarogyavardhan':
        return AAROGYA_OPTIONS;
      case 'pashu-seva':
        return PASHU_OPTIONS;
      case 'meal-heals':
        return MEAL_HEALS_OPTIONS;
      case 'general':
        return GENERAL_OPTIONS;
    }
  };

  useEffect(() => {
    const p = searchParams.get('portal');
    if (p === 'foreign') {
      setNationality('Non-Indian');
      setAmount(125);
    } else if (p === 'indian') {
      setNationality('Indian');
      setAmount(10000);
    }
  }, [searchParams]);

  const handlePortalSwitch = (nextNationality: 'Indian' | 'Non-Indian') => {
    setNationality(nextNationality);
    setIsCustomAmount(false);
    setCustomInput('');
    const first = getTabOptions(activeTab)[0];
    setAmount(nextNationality === 'Non-Indian' ? first.usdAmount : first.amount);
    setSelectedProgramLabel(first.title);
  };

  const activeOptions = getTabOptions(activeTab);

  const handleTabChange = (tab: ProgramTab) => {
    setActiveTab(tab);
    setIsCustomAmount(false);
    setCustomInput('');
    const first = getTabOptions(tab)[0];
    setAmount(isForeign ? first.usdAmount : first.amount);
    setSelectedProgramLabel(first.title);
  };

  const handleSelectOption = (opt: DonationOption) => {
    setIsCustomAmount(false);
    setCustomInput('');
    setAmount(isForeign ? opt.usdAmount : opt.amount);
    setSelectedProgramLabel(opt.title);
  };

  const handleSelectProgramCard = (card: ProgramDirectoryCard) => {
    setActiveTab(card.tab);
    setSelectedProgramLabel(card.title);
    if (card.amount === null || card.usdAmount === null) {
      const def = isForeign ? 25 : 1100;
      setIsCustomAmount(true);
      setCustomInput(String(def));
      setAmount(def);
    } else {
      setIsCustomAmount(false);
      setCustomInput('');
      setAmount(isForeign ? card.usdAmount : card.amount);
    }
    setStep('form');
    setWizardStep(2);
    document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = Math.max(minCustomAmount, amount);
    setStep('processing');

    const serial = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const isIndian = nationality === 'Indian';
    const receiptNo = isIndian ? `PYT/80G/${year}/${serial}` : `PYT/FCRA/${year}/${serial}`;
    const freqLabel = frequency === 'monthly' ? ' (Monthly)' : ' (One-time)';

    const newRecord: DonorRecord = {
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      donorName: name,
      email,
      phone,
      panNumber: panNumber.toUpperCase(),
      amount: finalAmount,
      currency: isIndian ? 'INR' : 'USD',
      program: `${selectedProgramLabel}${freqLabel}`,
      paymentMode: isIndian ? 'Razorpay (UPI/Cards)' : 'Razorpay International',
      receipt80GNumber: receiptNo,
      status: 'Captured',
    };

    initiateRazorpayCheckout({
      amount: finalAmount * 100,
      currency: isIndian ? 'INR' : 'USD',
      name: 'Paramhansa Yogananda Public Charitable Trust',
      description: `Donation: ${selectedProgramLabel}${freqLabel}`,
      image: '/images/mainlogo.jpg',
      prefill: { name, email, contact: phone },
      handler: (response) => {
        newRecord.id = response.razorpay_payment_id || newRecord.id;
        setGeneratedReceipt(newRecord);
        onAddDonorRecord(newRecord);
        setStep('success');
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      },
      modal: {
        ondismiss: () => setStep('form'),
      },
    });
  };

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Hero Section — Seamless Editorial Banner with High-Res Trust Facebook Photo */}
      <section className="relative w-full bg-[#F4F6FA] text-[#0f172a] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center border-b border-blue-100/70">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 75% at 15% 20%, rgba(250, 204, 21, 0.24), transparent 65%), radial-gradient(ellipse 55% 70% at 45% 88%, rgba(0, 56, 150, 0.10), transparent 60%)',
          }}
        />

        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[56%] pointer-events-none overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.92) 38%, black 56%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,0.92) 38%, black 56%)',
          }}
        >
          <img
            src="/images/donate-hero-fb.jpg"
            alt="Smiling Vrindavan mother receiving monthly seva ration from Yogananda Trust sevak"
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-5 max-w-xl">
                <h1 className="wonder-load-1 text-3xl sm:text-5xl lg:text-[44px] xl:text-[48px] font-black tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
                  Donate with love,
                  <span className="block text-[#003896]">serve a mother today</span>
                </h1>

                <p className="wonder-load-2 text-[#475569] text-sm sm:text-[16px] leading-relaxed max-w-2xl m-0 font-sans">
                  Every gift brings food, care and dignity to an elderly mother
                  <br className="hidden sm:inline" /> in Vrindavan. All donations are tax-exempt under Section 80G.
                </p>

                <div className="wonder-load-3 pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="btn-donate text-sm sm:text-base font-semibold cursor-pointer shadow-md"
                  >
                    <span>Contribute Now (80G)</span>
                  </button>
                </div>
              </div>

              <div className="lg:hidden relative rounded-2xl overflow-hidden shadow-xl h-[300px] sm:h-[360px] border-2 border-white">
                <img
                  src="/images/donate-hero-fb.jpg"
                  alt="Smiling Vrindavan mother receiving monthly seva ration from Yogananda Trust sevak"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Guided 2-Step Donation Wizard */}
      <section id="donate-form" className="py-12 sm:py-16 px-4 bg-white scroll-mt-20">
        <div className="site-container max-w-5xl mx-auto space-y-6">
          {/* Clean 2-Step Progress Bar */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => {
                setStep('form');
                setWizardStep(1);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                wizardStep === 1
                  ? 'bg-[#003896] text-white border-[#003896] shadow-xs'
                  : 'bg-[#f4f8fe] text-[#003896] border-blue-200 hover:bg-blue-50'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                  wizardStep === 1 ? 'bg-[#facc15] text-[#0f172a]' : 'bg-[#003896] text-white'
                }`}
              >
                {wizardStep > 1 ? '✓' : '1'}
              </span>
              <span>Choose Seva &amp; Amount</span>
            </button>

            <div className="w-8 sm:w-14 h-[2px] bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full bg-[#003896] transition-all duration-300 ${
                  wizardStep === 2 ? 'w-full' : 'w-0'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('form');
                setWizardStep(2);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                wizardStep === 2
                  ? 'bg-[#003896] text-white border-[#003896] shadow-xs'
                  : 'bg-white text-slate-500 border-slate-200 hover:text-[#003896]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                  wizardStep === 2 ? 'bg-[#facc15] text-[#0f172a]' : 'bg-slate-200 text-slate-600'
                }`}
              >
                2
              </span>
              <span>Your Details &amp; Payment</span>
            </button>
          </div>

          {wizardStep === 1 ? (
            /* STEP 1: Focused Seva & Amount Selection */
            <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
              {/* Row 1: Unified Compact Bar — Portal (Indian 80G / Foreign USD) + Frequency (One-time / Monthly) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-1.5 rounded-2xl bg-[#fbfaf8] border border-slate-200/80">
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white border border-slate-200/60 flex-1">
                  <button
                    type="button"
                    onClick={() => handlePortalSwitch('Indian')}
                    className={`py-2 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      !isForeign
                        ? 'bg-[#003896] text-white shadow-2xs'
                        : 'bg-transparent text-slate-600 hover:text-[#003896]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Indian (80G · ₹)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePortalSwitch('Non-Indian')}
                    className={`py-2 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      isForeign
                        ? 'bg-[#003896] text-white shadow-2xs'
                        : 'bg-transparent text-slate-600 hover:text-[#003896]'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>Foreign ($ USD)</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white border border-slate-200/60 shrink-0">
                  <button
                    type="button"
                    onClick={() => setFrequency('one-time')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer border-0 transition-all whitespace-nowrap ${
                      frequency === 'one-time'
                        ? 'bg-[#003896] text-white shadow-2xs'
                        : 'bg-transparent text-slate-600 hover:text-[#003896]'
                    }`}
                  >
                    One-time
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer border-0 transition-all whitespace-nowrap ${
                      frequency === 'monthly'
                        ? 'bg-[#003896] text-white shadow-2xs'
                        : 'bg-transparent text-slate-600 hover:text-[#003896]'
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              {/* Row 2: Seamless Single-Line Seva Program Rail */}
              <div className="grid grid-cols-2 sm:flex sm:flex-nowrap sm:items-center gap-1 p-1.5 rounded-2xl bg-[#fbfaf8] border border-slate-200/80">
                {[
                  { id: 'matri-seva' as const, label: 'Matri Seva', Icon: Heart },
                  { id: 'aarogyavardhan' as const, label: 'Aarogyavardhan', Icon: HeartPulse },
                  { id: 'pashu-seva' as const, label: 'Pashu Seva', Icon: PawPrint },
                  { id: 'meal-heals' as const, label: 'Meal Heals', Icon: UtensilsCrossed },
                  { id: 'general' as const, label: 'General', Icon: Sparkles },
                ].map(({ id, label, Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleTabChange(id)}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] xl:text-xs font-bold whitespace-nowrap sm:flex-1 transition-all cursor-pointer border-0 ${
                        active
                          ? 'bg-[#facc15] text-[#0f172a] shadow-2xs'
                          : 'bg-transparent text-slate-600 hover:text-[#0f172a] hover:bg-white/70'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h2 className="!text-base font-bold text-[#0f172a] font-heading m-0 pb-1">
                  {activeTab === 'matri-seva'
                    ? 'Donate towards Matri Seva (widow welfare)'
                    : activeTab === 'aarogyavardhan'
                      ? 'Donate towards Aarogyavardhan'
                      : activeTab === 'pashu-seva'
                        ? 'Donate towards Pashu Seva'
                        : activeTab === 'meal-heals'
                          ? 'Donate towards Meal Heals'
                          : 'General Donation (Where Need Is Greatest)'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {activeOptions.map((opt) => {
                    const displayAmt = isForeign ? opt.usdAmount : opt.amount;
                    const isSelected =
                      !isCustomAmount &&
                      selectedProgramLabel === opt.title &&
                      amount === displayAmt;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer space-y-1.5 flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#fefce8] border-[#facc15] ring-1 ring-[#facc15]/60'
                            : 'bg-[#fbfaf8] border-slate-200/70 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-bold text-[#0f172a] font-heading leading-snug">
                            {opt.title}
                          </span>
                          <span className="text-sm font-bold text-[#003896] font-heading shrink-0">
                            {currencySymbol}{displayAmt.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] leading-relaxed m-0 font-sans">
                          {opt.subtitle}
                        </p>
                      </button>
                    );
                  })}

                  {/* Custom Any-Amount Tile spanning remaining 2 columns cleanly */}
                  <div
                    className={`sm:col-span-2 p-3.5 rounded-lg border space-y-2 transition-all flex flex-col justify-center ${
                      isCustomAmount
                        ? 'bg-[#fefce8] border-[#facc15] ring-1 ring-[#facc15]/60'
                        : 'bg-[#fbfaf8] border-slate-200/70'
                    }`}
                  >
                    <label className="block text-xs font-bold text-[#0f172a] font-heading">
                      Or Enter Any Custom Amount ({currencySymbol}{minCustomAmount} Min.)
                    </label>
                    <input
                      type="number"
                      min={minCustomAmount}
                      placeholder={`${currencySymbol} ${minCustomAmount} Minimum Amount`}
                      value={customInput}
                      onChange={(e) => {
                        setIsCustomAmount(true);
                        setCustomInput(e.target.value);
                        setAmount(Number(e.target.value) || minCustomAmount);
                      }}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#003896]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200/80">
                <div>
                  <div className="text-xs text-[#475569] font-sans">Selected Seva</div>
                  <div className="text-base font-bold text-[#0f172a] font-heading">
                    {selectedProgramLabel} ·{' '}
                    <span className="text-[#003896]">
                      {currencySymbol}{Math.max(minCustomAmount, amount).toLocaleString()}
                    </span>{' '}
                    <span className="text-xs font-normal text-[#475569]">
                      ({frequency === 'monthly' ? 'Monthly' : 'One-time'})
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep('form');
                    setWizardStep(2);
                    document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-sm font-bold shadow-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer border-0 shrink-0"
                >
                  <span>Continue to Donor Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* STEP 2: Focused Donor Details & Payment Form */
            <div className="bg-[#fbfaf8] rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
              {step === 'success' && generatedReceipt ? (
                <div className="text-center space-y-4 py-4">
                  <CheckCircle2 className="w-12 h-12 text-[#003896] mx-auto" />
                  <h3 className="text-2xl font-bold text-[#0f172a] font-heading m-0">
                    Thank You for Your Seva!
                  </h3>
                  <p className="text-sm text-[#475569] m-0 font-sans">
                    Receipt <strong>{generatedReceipt.receipt80GNumber}</strong> issued for{' '}
                    <strong>
                      {generatedReceipt.currency === 'USD' ? '$' : '₹'}
                      {generatedReceipt.amount.toLocaleString()}
                    </strong>{' '}
                    toward <em>{generatedReceipt.program}</em>. Your official receipt will also be sent by email.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-brand-outline text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4" /> Print / Save{' '}
                      {generatedReceipt.currency === 'USD' ? 'FCRA' : '80G'} Receipt
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('form');
                        setWizardStep(1);
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] text-xs font-bold cursor-pointer border-0"
                    >
                      Donate Again
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-200 gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => setWizardStep(1)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#003896] hover:underline bg-transparent border-0 p-0 mb-1 cursor-pointer font-sans"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Change Seva / Amount</span>
                      </button>
                      <div className="text-base font-bold text-[#0f172a] font-heading">
                        {selectedProgramLabel}
                      </div>
                      <span className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider font-sans">
                        {frequency === 'monthly' ? 'Monthly Seva' : 'One-time Gift'} ·{' '}
                        {isForeign ? 'Foreign (FCRA)' : 'Indian (80G)'}
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#003896] font-heading shrink-0">
                      {currencySymbol}{Math.max(minCustomAmount, amount).toLocaleString()}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                    {isForeign ? (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Country *
                        </label>
                        <input
                          type="text"
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          PAN (for 80G tax receipt) *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={10}
                          value={panNumber}
                          onChange={(e) => setPanNumber(e.target.value)}
                          className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm uppercase focus:outline-none focus:border-[#003896] transition-colors"
                        />
                      </div>
                    )}
                  </div>

                  {isForeign && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Passport / Tax ID (Optional)
                      </label>
                      <input
                        type="text"
                        value={panNumber}
                        onChange={(e) => setPanNumber(e.target.value)}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm uppercase focus:outline-none focus:border-[#003896] transition-colors"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Address (for {isForeign ? 'FCRA' : '80G'} receipt) *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors resize-none"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#f4f8fe] border border-blue-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#003896] font-sans">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <ShieldCheck className="w-4 h-4" />{' '}
                      {isForeign ? 'FCRA Compliant Foreign Portal' : 'Tax Exempt under Section 80G'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Lock className="w-4 h-4" />{' '}
                      {isForeign ? 'International Cards Accepted' : 'UPI, Cards & NetBanking'}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={step === 'processing'}
                    className="w-full py-3.5 px-6 bg-[#facc15] hover:bg-[#eab308] text-[#0f172a] font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer border-0"
                  >
                    <Heart className="w-4 h-4 fill-[#0f172a]" />
                    <span>
                      {step === 'processing'
                        ? 'Processing...'
                        : `Donate ${frequency === 'monthly' ? 'Monthly · ' : ''}${currencySymbol}${Math.max(minCustomAmount, amount).toLocaleString()}`}
                    </span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Programs You Can Donate To (Theme Blue, Auto-Scrolling & Draggable) */}
      <section className="py-12 sm:py-16 px-4 bg-[#003896] text-white">
        <div className="site-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/15">
            <div>
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-white font-heading leading-[1.2] m-0">
                Programs you can donate to
              </h2>
              <p className="text-sm text-blue-100 m-0 mt-1 font-sans">
                Select any seva below to donate toward it in the form above — drag or scroll to explore.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollProgramsBy('left')}
                aria-label="Scroll programs left"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#facc15] border border-white/25 text-white hover:text-[#0f172a] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollProgramsBy('right')}
                aria-label="Scroll programs right"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#facc15] border border-white/25 text-white hover:text-[#0f172a] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={programsScrollRef}
            onMouseEnter={() => setIsProgramsPaused(true)}
            onMouseLeave={handleProgramsMouseUp}
            onMouseDown={handleProgramsMouseDown}
            onMouseMove={handleProgramsMouseMove}
            onMouseUp={handleProgramsMouseUp}
            className="flex gap-5 overflow-x-auto pb-2 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[...ALL_DONATION_PROGRAMS, ...ALL_DONATION_PROGRAMS].map((card, idx) => (
              <div
                key={`${card.title}-${idx}`}
                onClick={() => {
                  if (dragStateRef.current.moved) return;
                  handleSelectProgramCard(card);
                }}
                className="w-[270px] sm:w-[290px] shrink-0 bg-white rounded-lg border border-white/10 overflow-hidden hover:shadow-xl hover:ring-1 hover:ring-[#facc15] transition-all cursor-pointer flex flex-col justify-between p-1"
              >
                <div className="space-y-2">
                  <div className="aspect-[16/10] rounded-md overflow-hidden bg-slate-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      draggable={false}
                      className="w-full h-full object-cover object-[center_20%] pointer-events-none"
                    />
                  </div>
                  <div className="px-2 space-y-1">
                    <h3 className="text-sm font-bold text-[#0f172a] font-heading m-0 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed m-0 font-sans">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-2 pt-2.5 mt-2.5 pb-1.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#003896] font-heading">
                    {card.usdAmount !== null && isForeign
                      ? `$${card.usdAmount}`
                      : card.priceLabel}
                  </span>
                  <span className="text-xs font-bold text-[#003896]">Select →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="max-w-4xl space-y-6">
            <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
              FAQs
            </h2>
            <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0f172a] font-heading">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#334155] leading-relaxed font-sans">
                        {faq.a}{' '}
                        {idx === 0 && (
                          <Link to="/contact" className="text-[#003896] font-semibold underline">
                            Contact us
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
