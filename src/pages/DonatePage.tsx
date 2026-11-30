import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Heart,
  CheckCircle2,
  Download,
  Lock,
  ChevronDown,
  HeartPulse,
  UtensilsCrossed,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import type { DonorRecord } from '../data/mockCmsData';
import { initiateRazorpayCheckout } from '../utils/razorpay';

interface DonatePageProps {
  onAddDonorRecord: (record: DonorRecord) => void;
}

type ProgramTab = 'matri-seva' | 'aarogyavardhan' | 'meal-heals';

interface DonationOption {
  id: string;
  title: string;
  amount: number;
  usdAmount: number;
  subtitle: string;
}

const MATRI_SEVA_OPTIONS: DonationOption[] = [
  { id: 'ms-adopt', title: 'Matri Seva', amount: 10000, usdAmount: 125, subtitle: 'Adopt a Mother (1 mother / month)' },
  { id: 'ms-anna', title: 'Anna Seva', amount: 7500, usdAmount: 95, subtitle: 'Monthly Ration (10 Mothers / month)' },
  { id: 'ms-nitya', title: 'Nitya Ahar Seva', amount: 5000, usdAmount: 65, subtitle: 'Daily Milk & Vegetables (10 Mothers / month)' },
  { id: 'ms-vastra', title: 'Vastra Seva', amount: 5000, usdAmount: 65, subtitle: 'Mother’s Clothing (1 mother)' },
];

const AAROGYA_OPTIONS: DonationOption[] = [
  { id: 'aa-meds', title: 'Medicines', amount: 2000, usdAmount: 25, subtitle: 'Chronic & post-op prescriptions' },
  { id: 'aa-hosp', title: 'Hospitalisation', amount: 10000, usdAmount: 125, subtitle: 'IPD ward & 24-hr bedside care' },
  { id: 'aa-surg', title: 'Surgeries', amount: 12000, usdAmount: 150, subtitle: 'Critical & cataract surgeries' },
  { id: 'aa-inv', title: 'Investigations', amount: 5000, usdAmount: 65, subtitle: 'Diagnostic tests & scans' },
];

const MEAL_HEALS_OPTIONS: DonationOption[] = [
  { id: 'mh-500', title: 'Meal Heals Seva', amount: 500, usdAmount: 15, subtitle: 'Minimum Amount · Feed patients & caregivers' },
  { id: 'mh-1000', title: 'Feed 25 People', amount: 1000, usdAmount: 25, subtitle: 'Hot Sattvic meals outside AIIMS & Vrindavan' },
  { id: 'mh-2500', title: 'Feed 60+ People', amount: 2500, usdAmount: 50, subtitle: 'Daily nutritious prasad distribution' },
  { id: 'mh-5000', title: '1-Day Van Seva', amount: 5000, usdAmount: 100, subtitle: 'Full day Meal Heals van distribution' },
];

const PROGRAM_CARDS_MATRI = [
  {
    title: 'Donate towards Matri Seva (Widow Welfare)',
    amount: 10000,
    usdAmount: 125,
    desc: 'Support 1 mother per month in the ashram with holistic shelter, nutritious food, clothing, and 24/7 bedside care.',
    image: '/images/matri-seva.jpg',
  },
  {
    title: 'Vastra Seva (Mother’s Clothing)',
    amount: 5000,
    usdAmount: 65,
    desc: 'Gift sarees, blouse, petticoat, and warm winter clothing—supporting 1 mother for 1 full year.',
    image: '/images/ashram-care-1.jpg',
  },
  {
    title: 'Nitya Ahar Seva (Daily Milk & Vegetables)',
    amount: 5000,
    usdAmount: 65,
    desc: 'Deliver fresh daily milk and seasonal vegetables—supporting 10 Mothers/Fathers for 1 month.',
    image: '/images/meal-heals.jpg',
  },
  {
    title: 'Anna Seva (Monthly Ration)',
    amount: 7500,
    usdAmount: 95,
    desc: 'Complete monthly ration kits with atta, rice, pulses, oil & essentials—supporting 10 Mothers/Fathers for 1 month.',
    image: '/images/hero-seva.jpg',
  },
];

const PROGRAM_CARDS_AAROGYA = [
  {
    title: 'Vrat Seva (Service To Mothers)',
    amount: 1100,
    usdAmount: 15,
    desc: 'Supports 10 Ashram Mothers for 1 year with festival & sacred seva offerings.',
    image: '/images/ashram-care-2.jpg',
  },
  {
    title: 'Shayan Seva (Mother’s Bedding)',
    amount: 2000,
    usdAmount: 25,
    desc: 'Provides clean, comfortable bedding & winter warmth for 1 Ashram Mother for 1 year.',
    image: '/images/ashram-care-3.jpg',
  },
  {
    title: 'Winter Vastra Seva (Mother’s Winter Clothes)',
    amount: 1500,
    usdAmount: 20,
    desc: 'Provides warm woolens, shawls, and thermals for 1 Ashram Mother for 1 year.',
    image: '/images/circle-of-love.jpg',
  },
  {
    title: 'Paduka Seva (Mother’s Footwear)',
    amount: 1500,
    usdAmount: 20,
    desc: 'Provides comfortable footwear for 10 Ashram Mothers in 1 year.',
    image: '/images/aarogyavardhan.jpg',
  },
];

const FAQS = [
  {
    q: 'Do I Get A Tax Rebate If I Donate?',
    a: 'Yes. Your donations are tax-exempted under Section 80G of the Income Tax Act of India. You receive an official 80G tax-exemption receipt immediately upon completion.',
  },
  {
    q: 'How Do I Know My Donation Is Being Used In The Right Cause?',
    a: 'Paramhansa Yogananda Public Charitable Trust is a registered NGO operating with complete transparency. You will receive quarterly newsletters and regular WhatsApp updates sharing how your donations have contributed to our cause.',
  },
  {
    q: 'What Are The Other Ways I Can Contribute?',
    a: 'You can volunteer for our Circle of Love and In-Person Seva programs, spread awareness among friends and family, or reach out to Divisha at +91 9967970630 / divisha@anandaindia.org.',
  },
];

export const DonatePage: React.FC<DonatePageProps> = ({ onAddDonorRecord }) => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<ProgramTab>('matri-seva');
  const [selectedProgramLabel, setSelectedProgramLabel] = useState<string>('Matri Seva (Adopt a Mother)');
  const [amount, setAmount] = useState<number>(10000);
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [floodReliefInput, setFloodReliefInput] = useState<string>('');
  const [cardTab, setCardTab] = useState<'matri' | 'aarogya'>('matri');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Checkout Modal Fields matching yoganandatrust.org/donate-now/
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

  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [generatedReceipt, setGeneratedReceipt] = useState<DonorRecord | null>(null);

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
    setFloodReliefInput('');
    const first =
      activeTab === 'matri-seva'
        ? MATRI_SEVA_OPTIONS[0]
        : activeTab === 'aarogyavardhan'
          ? AAROGYA_OPTIONS[0]
          : MEAL_HEALS_OPTIONS[0];
    setAmount(nextNationality === 'Non-Indian' ? first.usdAmount : first.amount);
    setSelectedProgramLabel(`${first.title} (${first.subtitle})`);
  };

  const activeOptions =
    activeTab === 'matri-seva'
      ? MATRI_SEVA_OPTIONS
      : activeTab === 'aarogyavardhan'
        ? AAROGYA_OPTIONS
        : MEAL_HEALS_OPTIONS;

  const handleTabChange = (tab: ProgramTab) => {
    setActiveTab(tab);
    setIsCustomAmount(false);
    setCustomInput('');
    setFloodReliefInput('');
    const first =
      tab === 'matri-seva'
        ? MATRI_SEVA_OPTIONS[0]
        : tab === 'aarogyavardhan'
          ? AAROGYA_OPTIONS[0]
          : MEAL_HEALS_OPTIONS[0];
    setAmount(isForeign ? first.usdAmount : first.amount);
    setSelectedProgramLabel(`${first.title} (${first.subtitle})`);
  };

  const handleSelectOption = (opt: DonationOption) => {
    setIsCustomAmount(false);
    setCustomInput('');
    setFloodReliefInput('');
    setAmount(isForeign ? opt.usdAmount : opt.amount);
    setSelectedProgramLabel(`${opt.title} (${opt.subtitle})`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = Math.max(minCustomAmount, amount);
    setStep('processing');

    const serial = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const isIndian = nationality === 'Indian';
    const receiptNo = isIndian ? `PYT/80G/${year}/${serial}` : `PYT/FCRA/${year}/${serial}`;

    const newRecord: DonorRecord = {
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      donorName: name,
      email,
      phone,
      panNumber: panNumber.toUpperCase(),
      amount: finalAmount,
      currency: isIndian ? 'INR' : 'USD',
      program: selectedProgramLabel,
      paymentMode: isIndian ? 'Razorpay (UPI/Cards)' : 'Razorpay International',
      receipt80GNumber: receiptNo,
      status: 'Captured',
    };

    initiateRazorpayCheckout({
      amount: finalAmount * 100,
      currency: isIndian ? 'INR' : 'USD',
      name: 'Paramhansa Yogananda Public Charitable Trust',
      description: `Donation: ${selectedProgramLabel}`,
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
      {/* 1. Editorial Header Banner */}
      <section className="relative bg-[#f4f8fe] pt-28 sm:pt-32 pb-12 sm:pb-14 px-4 border-b border-blue-100/70">
        <div className="site-container max-w-4xl space-y-4">
          <h1 className="wonder-load-1 text-3xl sm:text-5xl font-black uppercase tracking-[-0.02em] text-[#0f172a] leading-[1.08] font-heading m-0">
            Donate With Love
            <span className="block text-[#003896]">Serve A Mother Today</span>
          </h1>
          <p className="wonder-load-2 text-[#475569] text-sm sm:text-[15.5px] leading-relaxed max-w-2xl m-0 font-sans">
            Provide food, shelter, medical care, and happiness to thousands in need. Every contribution receives an official 80G tax-exemption receipt under the Income Tax Act of India.
          </p>
        </div>
      </section>

      {/* 2. Top Interactive 3-Tab Donation Selector + Checkout Form */}
      <section id="donate-form" className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 6 Cols: Donor Portal Switcher + 3 Program Tabs */}
            <div className="lg:col-span-6 space-y-6">
              {/* Indian (80G INR) vs Foreign (FCRA USD) Donor Portal Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#f4f8fe] rounded-2xl border border-blue-100">
                <button
                  type="button"
                  onClick={() => handlePortalSwitch('Indian')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border-0 ${!isForeign
                    ? 'bg-[#003896] text-white shadow-xs'
                    : 'bg-transparent text-[#003896] hover:bg-white/70'
                    }`}
                >
                  Indian Donors (₹ INR · 80G)
                </button>
                <button
                  type="button"
                  onClick={() => handlePortalSwitch('Non-Indian')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border-0 ${isForeign
                    ? 'bg-[#e65100] text-white shadow-xs'
                    : 'bg-transparent text-[#003896] hover:bg-white/70'
                    }`}
                >
                  Foreign Donors ($ USD · FCRA)
                </button>
              </div>

              {/* Redesigned Editorial Underline Program Tabs */}
              <div className="grid grid-cols-3 border-b border-slate-200">
                {[
                  { id: 'matri-seva' as const, label: 'Matri Seva', sub: 'Widow Welfare', Icon: Heart },
                  { id: 'aarogyavardhan' as const, label: 'Aarogyavardhan', sub: 'Medical Care', Icon: HeartPulse },
                  { id: 'meal-heals' as const, label: 'Meal Heals', sub: 'Daily Meals', Icon: UtensilsCrossed },
                ].map(({ id, label, sub, Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleTabChange(id)}
                      className={`group flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-2 sm:px-3 border-b-2 transition-all cursor-pointer rounded-t-xl ${active
                        ? 'border-[#003896] bg-[#f4f8fe]/80 text-[#003896]'
                        : 'border-transparent bg-transparent text-slate-500 hover:text-[#0f172a] hover:bg-slate-50/70'
                        }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${active
                          ? 'bg-[#003896] text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:text-[#003896]'
                          }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-center sm:text-left leading-tight">
                        <span className="block text-xs sm:text-[13px] font-bold font-heading">
                          {label}
                        </span>
                        <span className="hidden sm:block text-[10px] font-medium opacity-75">
                          {sub}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h2 className="!text-sm font-bold text-[#0f172a] font-heading m-0 pb-2">
                  {activeTab === 'matri-seva'
                    ? 'Donate Towards Matri Seva (Widow Welfare)'
                    : activeTab === 'aarogyavardhan'
                      ? 'Donate Towards Aarogyavardhan (Medical Care)'
                      : 'Donate Towards Meal Heals'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeOptions.map((opt) => {
                    const displayAmt = isForeign ? opt.usdAmount : opt.amount;
                    const isSelected = !isCustomAmount && selectedProgramLabel.startsWith(opt.title) && amount === displayAmt;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${isSelected
                          ? 'bg-[#f4f8fe] border-[#003896] ring-2 ring-[#003896]/15'
                          : 'bg-[#fbfaf8] border-slate-200/80 hover:bg-white hover:border-slate-300'
                          }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#0f172a] font-heading">
                            {opt.title}
                          </span>
                          <span className="text-sm font-bold text-[#003896] font-heading">
                            {currencySymbol}{displayAmt.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] m-0 font-sans">
                          {opt.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Amounts matching live site */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-[#fbfaf8] border border-slate-200/80 space-y-2">
                    <label className="block text-xs font-bold text-[#0f172a] font-heading">
                      Any Other Amount ({currencySymbol}{minCustomAmount} Min.)
                    </label>
                    <input
                      type="number"
                      min={minCustomAmount}
                      placeholder={`${currencySymbol} ${minCustomAmount} Minimum Amount`}
                      value={customInput}
                      onChange={(e) => {
                        setIsCustomAmount(true);
                        setFloodReliefInput('');
                        setCustomInput(e.target.value);
                        setAmount(Number(e.target.value) || minCustomAmount);
                        setSelectedProgramLabel(
                          activeTab === 'matri-seva'
                            ? 'Matri Seva (Custom Contribution)'
                            : activeTab === 'aarogyavardhan'
                              ? 'Aarogyavardhan (Custom Contribution)'
                              : 'Meal Heals (Custom Contribution)'
                        );
                      }}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#003896]"
                    />
                  </div>

                  {activeTab === 'matri-seva' && (
                    <div className="p-4 rounded-2xl bg-[#fbfaf8] border border-slate-200/80 space-y-2">
                      <label className="block text-xs font-bold text-[#0f172a] font-heading">
                        Vrindavan Flood Relief ({currencySymbol}{minCustomAmount} Min.)
                      </label>
                      <input
                        type="number"
                        min={minCustomAmount}
                        placeholder={`${currencySymbol} ${minCustomAmount} Minimum Amount`}
                        value={floodReliefInput}
                        onChange={(e) => {
                          setIsCustomAmount(true);
                          setCustomInput('');
                          setFloodReliefInput(e.target.value);
                          setAmount(Number(e.target.value) || minCustomAmount);
                          setSelectedProgramLabel('Vrindavan Flood Relief');
                        }}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#003896]"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#f4f8fe] border border-blue-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#003896] font-sans">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> {isForeign ? 'FCRA Compliant International Portal' : 'Tax Exempt under Section 80G'}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Lock className="w-4 h-4" /> {isForeign ? 'Visa, Mastercard, Amex & Global Cards' : 'All Major Payment Methods Accepted'}
                </span>
              </div>
            </div>

            {/* Right 6 Cols: Checkout Form matching yoganandatrust.org/donate-now/ modal fields */}
            <div className="lg:col-span-6 bg-[#fbfaf8] rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
              {step === 'success' && generatedReceipt ? (
                <div className="text-center space-y-4 py-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-2xl font-bold text-[#0f172a] font-heading m-0">
                    Thank You for Your Seva!
                  </h3>
                  <p className="text-sm text-[#475569] m-0 font-sans">
                    Receipt <strong>{generatedReceipt.receipt80GNumber}</strong> issued for{' '}
                    <strong>{generatedReceipt.currency === 'USD' ? '$' : '₹'}{generatedReceipt.amount.toLocaleString()}</strong> toward{' '}
                    <em>{generatedReceipt.program}</em>.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn-brand-outline text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4" /> Print / Save {generatedReceipt.currency === 'USD' ? 'FCRA' : '80G'} Receipt
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="btn-donate text-xs font-bold cursor-pointer"
                    >
                      <span>Donate Again</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <div className="text-sm font-bold text-[#0f172a] font-heading">
                      {selectedProgramLabel}
                    </div>
                    <div className="text-2xl font-bold text-[#e65100] font-heading">
                      {currencySymbol}{amount.toLocaleString()}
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
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nationality *
                      </label>
                      <select
                        value={nationality}
                        onChange={(e) => handlePortalSwitch(e.target.value as 'Indian' | 'Non-Indian')}
                        className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors cursor-pointer"
                      >
                        <option value="Indian">Indian</option>
                        <option value="Non-Indian">Non-Indian</option>
                      </select>
                    </div>
                  </div>

                  {isForeign && (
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
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {nationality === 'Indian' ? 'PAN No (for 80G Exemption) *' : 'Passport / Tax ID *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={panNumber}
                      onChange={(e) => setPanNumber(e.target.value)}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm uppercase focus:outline-none focus:border-[#003896] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Postal Address *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-0 py-2.5 bg-transparent border-0 border-b border-slate-300 rounded-none text-sm focus:outline-none focus:border-[#003896] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={step === 'processing'}
                    className="w-full py-3.5 px-6 bg-[#e65100] hover:bg-[#cf4500] text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>
                      {step === 'processing'
                        ? 'Processing...'
                        : `Donate Now · ${currencySymbol}${amount.toLocaleString()}`}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Description of the Different Programs You Can Donate To */}
      <section className="py-12 sm:py-16 px-4 bg-[#fbfaf8] border-y border-slate-200/70">
        <div className="site-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
            <div>
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                Programs you can donate to
              </h2>
              <p className="text-sm text-[#475569] m-0 mt-1 font-sans">
                Click any seva initiative card below to select it directly in the donation form above.
              </p>
            </div>
            <div className="inline-flex p-1 bg-white rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setCardTab('matri')}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer border-0 ${cardTab === 'matri' ? 'bg-[#003896] text-white' : 'bg-transparent text-slate-600'
                  }`}
              >
                Matri Seva
              </button>
              <button
                type="button"
                onClick={() => setCardTab('aarogya')}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer border-0 ${cardTab === 'aarogya' ? 'bg-[#003896] text-white' : 'bg-transparent text-slate-600'
                  }`}
              >
                Ashram &amp; Special Sevas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(cardTab === 'matri' ? PROGRAM_CARDS_MATRI : PROGRAM_CARDS_AAROGYA).map((card) => (
              <div
                key={card.title}
                onClick={() => {
                  setIsCustomAmount(false);
                  setAmount(isForeign ? card.usdAmount : card.amount);
                  setSelectedProgramLabel(card.title);
                  document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col justify-between p-4"
              >
                <div className="space-y-3">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-100">
                    <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a] font-heading m-0 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed m-0 font-sans">
                    {card.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#003896] font-heading">
                    {currencySymbol}{(isForeign ? card.usdAmount : card.amount).toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-[#e65100]">Select →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="site-container space-y-12">
          {/* FAQs */}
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
                        className={`w-5 h-5 text-[#003896] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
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
