// Mock Headless CMS Data Engine
// Represents the Content Schema from Sanity / Payload CMS

export interface ProgramMediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: 'Matri Seva' | 'Healthcare' | 'Animal Welfare' | 'Nutrition';
  tagline: string;
  description: string;
  image: string;
  impactMetric: string;
  beneficiariesCount: string;
  monthlyGoal: number;
  raisedAmount: number;
  details: string[];
  mediaGallery: ProgramMediaItem[];
}

export interface DonorTestimonial {
  id: string;
  donorName: string;
  location: string;
  role: string;
  quote: string;
  impactHighlight: string;
  programSupported: string;
  initials: string;
  supportedSince: string;
}

export interface MatajiStory {
  id: string;
  name: string;
  age: number;
  origin: string;
  quote: string;
  background: string;
  image: string;
  supportedSince: string;
  program: string;
}

export interface DonorRecord {
  id: string;
  date: string;
  donorName: string;
  email: string;
  phone: string;
  panNumber: string;
  amount: number;
  currency: 'INR' | 'USD';
  program: string;
  paymentMode: 'UPI' | 'Credit Card' | 'NetBanking' | 'Razorpay' | 'Razorpay (UPI/Cards)' | 'Razorpay International';
  receipt80GNumber: string;
  status: 'Captured' | 'Pending';
}

export const initialPrograms: ProgramItem[] = [
  {
    id: 'prog-1',
    slug: 'matri-seva-ashram',
    title: 'Matri Seva Ashram',
    category: 'Matri Seva',
    tagline: 'A family away from home',
    description: 'A family away from home. Infirm mothers live in our 4 ashrams with food, clothing, free medical care, kirtan, meditation and round-the-clock care.',
    image: '/images/fb-ashram-smiling.jpg',
    impactMetric: '280+ Mothers',
    beneficiariesCount: '280 Residents',
    monthlyGoal: 450000,
    raisedAmount: 382000,
    details: [
      '24/7 Caregivers and dedicated nurses',
      'Clean, comfortable individual living quarters',
      'Daily morning and evening prayer gatherings',
      'Warm seasonal bedding and clothing support'
    ],
    mediaGallery: [
      { type: 'video', src: '/videos/gallery-video-1.mp4', poster: '/images/trust_matas/mata_b5.jpg', caption: 'Sacred Ashram Life & Joyful Sisterhood' },
      { type: 'video', src: '/videos/gallery-video-2.mp4', poster: '/images/trust_matas/bhakti_manaa_maa.jpg', caption: 'Morning & Evening Devotional Kirtan' },
      { type: 'image', src: '/images/fb-ashram-smiling.jpg', caption: 'Warm Ashram Life in Vrindavan' },
      { type: 'image', src: '/images/trust_matas/bhakti_manaa_maa.jpg', caption: 'Bhakti Manaa Maa at Matri Seva Ashram' },
      { type: 'image', src: '/images/trust_matas/mata_b1.jpg', caption: 'Peaceful Daily Living Quarters' }
    ]
  },
  {
    id: 'prog-2',
    slug: 'matri-seva-community',
    title: 'Matri Seva Community',
    category: 'Matri Seva',
    tagline: 'Our ashram without walls',
    description: 'Our ashram without walls. Mothers in their own rooms receive daily milk and vegetables, monthly rations, home visits, help with rent and free medical care.',
    image: '/images/fb-spinach-greens.jpg',
    impactMetric: '1,200+ Mothers',
    beneficiariesCount: '1,200+ Registered',
    monthlyGoal: 850000,
    raisedAmount: 764000,
    details: [
      'Monthly door-to-door grocery & ration kits',
      'Daily pure milk and fresh vegetable distribution',
      'Direct monthly rental stipends',
      'Solar lanterns and seasonal heating aid'
    ],
    mediaGallery: [
      { type: 'video', src: '/videos/gallery-video-3.mp4', poster: '/images/trust_matas/mata_ration_seva.jpg', caption: 'Doorstep Monthly Ration & Care Delivery' },
      { type: 'image', src: '/images/trust_matas/mata_ration_seva.jpg', caption: 'Monthly Grocery & Grain Kits' },
      { type: 'image', src: '/images/trust_matas/deepa_maa.jpg', caption: 'Deepa Maa Receiving Community Support' },
      { type: 'image', src: '/images/fb-bhajan-hall.jpg', caption: 'Community Kirtan & Satsang Gathering' }
    ]
  },
  {
    id: 'prog-3',
    slug: 'aarogyavardhan',
    title: 'Aarogyavardhan',
    category: 'Healthcare',
    tagline: 'Free healthcare in and around Vrindavan',
    description: 'Free healthcare for all the destitute in and around Vrindavan, from OPD and medicines to surgeries, transplants and hospital stays.',
    image: '/images/fb-medical-care.jpg',
    impactMetric: '5,600+ Surgeries & OPDs',
    beneficiariesCount: '5,600+ Patients',
    monthlyGoal: 600000,
    raisedAmount: 512000,
    details: [
      'Free OPD consultations with specialized doctors',
      'Free monthly supplies of chronic medications',
      'Sponsored cataract and vision-restoring surgeries',
      'Emergency bedside hospice and palliative care'
    ],
    mediaGallery: [
      { type: 'video', src: '/videos/gallery-video-4.mp4', poster: '/images/need-healthcare.jpg', caption: 'Restoring Health in Vrindavan' },
      { type: 'image', src: '/images/need-healthcare.jpg', caption: 'Aarogyavardhan Bedside Medical Care' },
      { type: 'image', src: '/images/trust_matas/anupama_maa.jpg', caption: 'Post-Surgery Recovery & Care' },
      { type: 'image', src: '/images/trust_matas/aalo_maa.jpg', caption: 'Aalo Maa After Successful Treatment' }
    ]
  },
  {
    id: 'prog-4',
    slug: 'pashu-seva',
    title: 'Pashu Seva',
    category: 'Animal Welfare',
    tagline: 'Two meals every day',
    description: "Two meals every day for Vrindavan's street dogs, cows, bulls and monkeys.",
    image: '/images/seva-9.jpg',
    impactMetric: '521 Animals Daily',
    beneficiariesCount: '163 Dogs, 72 Cows, 36 Bulls & 250 Monkeys',
    monthlyGoal: 250000,
    raisedAmount: 215000,
    details: [
      'Two nutritious meals served every day without a break',
      'Caring for 163 stray dogs, 72 cows, 36 bulls and 250 monkeys',
      'Staff driving feeding rounds across Vrindavan streets daily',
      'A lasting bond of trust formed since the lockdown'
    ],
    mediaGallery: [
      { type: 'image', src: '/images/pashu-real-monkeys.jpg', caption: 'Hand-feeding street monkeys across Vrindavan' },
      { type: 'image', src: '/images/pashu-real-dogs.jpg', caption: 'Daily meals for Vrindavan street dogs and monkeys' },
      { type: 'image', src: '/images/pashu-real-cows-2.jpg', caption: 'Nourishing stray cows and bulls every day' }
    ]
  },
  {
    id: 'prog-5',
    slug: 'meal-heals',
    title: 'Meal Heals',
    category: 'Nutrition',
    tagline: 'Nutritious meals outside AIIMS, New Delhi',
    description: 'Free, nutritious meals with healing prayers and friendship for patients and caregivers outside AIIMS, New Delhi.',
    image: '/images/meal-heals-real-serving.png',
    impactMetric: '650+ Meals Daily',
    beneficiariesCount: '650+ Patients & Caregivers Daily',
    monthlyGoal: 400000,
    raisedAmount: 391000,
    details: [
      'Free, nutritious meals outside AIIMS, New Delhi',
      "Paramhansa Yogananda's healing prayers offered daily",
      'Emotional support, friendship and a listening ear',
      'Simple breathing & energisation techniques to ease anxiety'
    ],
    mediaGallery: [
      { type: 'image', src: '/images/meal-heals-real-queue.png', caption: 'Serving Patients & Caregivers Outside AIIMS, New Delhi' },
      { type: 'image', src: '/images/meal-heals-real-prayer.png', caption: 'Daily Healing Prayers Outside AIIMS' },
      { type: 'image', src: '/images/fb-meal-heals-van-serving.jpg', caption: 'Listening & Emotional Friendship for Visiting Families' }
    ]
  }
];

export const donorTestimonials: DonorTestimonial[] = [
  {
    id: 'donor-1',
    donorName: 'Shalini Kumar',
    location: '',
    role: 'Donor',
    quote: 'There is much that goes on behind the scenes to look after such a large number of elderly people. I would encourage everyone to visit and support this most worthy trust. The blessings you get are tremendous.',
    impactHighlight: '',
    programSupported: 'Matri Seva',
    initials: 'SK',
    supportedSince: ''
  },
  {
    id: 'donor-2',
    donorName: 'Neelam Shahani',
    location: '',
    role: 'Donor',
    quote: 'Our mothers now have their basic needs met and a home filled with joy, security and respect. The funds are used very properly for their welfare.',
    impactHighlight: '',
    programSupported: 'Matri Seva',
    initials: 'NS',
    supportedSince: ''
  },
  {
    id: 'donor-3',
    donorName: 'Saiganesh Sairaman',
    location: '',
    role: 'Donor',
    quote: 'Everyone at the trust works not just with integrity and transparency, but with enormous compassion and commitment to service.',
    impactHighlight: '',
    programSupported: 'Matri Seva',
    initials: 'SS',
    supportedSince: ''
  },
  {
    id: 'donor-4',
    donorName: 'Minal',
    location: '',
    role: 'Donor',
    quote: "I want them to be happy and live with dignity in the twilight years of their life. I am often told how the money is spent on the mothers' wellbeing.",
    impactHighlight: '',
    programSupported: 'Matri Seva',
    initials: 'M',
    supportedSince: ''
  }
];

export const initialStories: MatajiStory[] = [
  {
    id: 'story-aalo-maa',
    name: 'Aalo Maa',
    age: 74,
    origin: 'Gurgaon & Vrindavan',
    quote: 'I had a ruptured urinary system. I came to Vrindavan and lived under a neem tree. One day, a Sevak took me to the Ashram. They took me to a hospital in Gurgaon for treatment.',
    background: '“My parents didn’t help me. My family abandoned me out of worry and shame. Who would take care of a sick person? I have no one else in the world except for the staff of the Yogananda Trust. They are my mother, my father, my everything.”',
    image: '/images/Aalo-maa.webp',
    supportedSince: '2019',
    program: 'Aarogyavardhan Healthcare & Ashram Care'
  },
  {
    id: 'story-bhakti-manaa',
    name: 'Bhakti Manaa Maa',
    age: 78,
    origin: 'West Bengal',
    quote: 'After my husband threw me out, I returned to my brother’s house. The community shunned me. With the blessings of Guruji and Radha Rani, I came straight to the care home of the Yogananda Trust.',
    background: '“My brother and sister don’t call me, and neither do I. I want to forget that life and those connections. I am very happy here, and I am going to be here till I die. I feel blessed that the Yogananda Trust will do my death rites with utmost sincerity, love, and compassion.”',
    image: '/images/Bhakti-Manaa-Maa.webp',
    supportedSince: '2017',
    program: 'Matri Seva Ashram Haven'
  },
  {
    id: 'story-pushpa-daasi',
    name: 'Pushpa Daasi Maa',
    age: 80,
    origin: 'Uttar Pradesh',
    quote: 'My husband became a sadhu & left me alone. I came to Vrindavan, rented a place & started living with the blessing of my "Thakur" (God).',
    background: '“I had unofficially adopted a child who acted like a loving son. But he cheated me out of my property by getting me to sign papers and threw me out. I lived on the streets, ate whatever I got by begging until I collapsed. Now the Trust gives me warm food, care, and loving family dignity.”',
    image: '/images/pushpa-daasi-maa.jpg',
    supportedSince: '2019',
    program: 'Matri Seva Community & Rations'
  },
  {
    id: 'story-deepali-maa',
    name: 'Deepali Maa',
    age: 71,
    origin: 'Vrindavan',
    quote: 'An Ashram without walls is what I feel the Yogananda Trust is. It feels like one big family. They treat me like their own.',
    background: '“I am assured of my daily supply of milk, vegetables and even my monthly ration. They take me to the hospital, get my OPD card made and bring me medicines. I wouldn’t get admission to the hospital if it weren’t for them.”',
    image: '/images/deepali-maa.jpg',
    supportedSince: '2020',
    program: 'Matri Seva Doorstep Healthcare'
  },
  {
    id: 'story-dulal-baba',
    name: 'Dulal Baba',
    age: 82,
    origin: 'Vrindavan Dham',
    quote: 'The story of Dulal Baba and His last Wish: "I don’t know, I have to eat Rajbhog only. Go to the market and buy from the shop and bring me Rajbhog."',
    background: 'Like a small child insisting on his favorite treat, Dulal Baba insisted on Rajbhog while hospitalized. When hospital rules restricted outside sweets, our team immediately arranged fresh Rajbhog within half an hour, bringing unconditional joy to Baba in his fragile days.',
    image: '/images/dulal-baba.jpg',
    supportedSince: '2018',
    program: 'Palliative Care & Special Seva'
  }
];

export const officeLocations = {
  vrindavan: {
    title: 'Head Office (Vrindavan)',
    type: 'Head Office & Seva Kendra',
    address: '235 Radha Niwas, Near Old Bus Stand, Vrindavan - 281121',
    phone: '+91 84331 47393 / +91 86509 11000',
    email: 'communication@yoganandatrust.org',
    hours: 'Monday – Sunday: 8:00 AM – 7:00 PM',
    mapUrl: 'https://www.google.com/maps/place/Radha+Niwas,+Mathura+-+Vrindavan+Marg,+Gaura+Nagar+Colony,+Vrindavan,+Uttar+Pradesh+281121/@27.5756659,77.6936576,17z/data=!4m10!1m2!2m1!1s235+Radha+Niwas,+Near+Old+Bus+Stand,+Vrindavan+-+281121!3m6!1s0x39736e325e70f83b:0x6c54812cc825f207!8m2!3d27.5756612!4d77.6962325!15sCjcyMzUgUmFkaGEgTml3YXMsIE5lYXIgT2xkIEJ1cyBTdGFuZCwgVnJpbmRhdmFuIC0gMjgxMTIxkgEUcmVzaWRlbnRpYWxfYnVpbGRpbmfgAQA!16s%2Fg%2F11c5bl0tsw?entry=ttu',
    mapQuery: '235 Radha Niwas, Near Old Bus Stand, Vrindavan - 281121'
  },
  delhi: {
    title: 'Registered Office (New Delhi)',
    type: 'Registered Legal Office',
    address: '4th Floor, Gopal Das Bhawan, 28, Barakhamba Road, New Delhi - 110001',
    phone: '+91 84331 47393 / +91 86509 11000',
    email: 'communication@yoganandatrust.org',
    hours: 'Monday – Friday: 9:30 AM – 6:00 PM',
    mapUrl: 'https://maps.google.com/?q=4th+Floor+Gopal+Das+Bhawan+28+Barakhamba+Road+New+Delhi+110001',
    mapQuery: '4th Floor, Gopal Das Bhawan, 28, Barakhamba Road, New Delhi - 110001'
  }
};

export const sampleDonors: DonorRecord[] = [
  {
    id: 'TXN-98214',
    date: '2026-10-18',
    donorName: 'Vikramaditya Sharma',
    email: 'vikram.sharma@gmail.com',
    phone: '+91 98201 44512',
    panNumber: 'ABCPS1234F',
    amount: 10000,
    currency: 'INR',
    program: 'Aarogyavardhan (Cataract Surgery)',
    paymentMode: 'UPI',
    receipt80GNumber: 'PYT/80G/2026/0412',
    status: 'Captured'
  },
  {
    id: 'TXN-98215',
    date: '2026-10-17',
    donorName: 'Ananya Deshmukh',
    email: 'ananya.d@outlook.com',
    phone: '+91 94220 89100',
    panNumber: 'BKRPA9876K',
    amount: 3000,
    currency: 'INR',
    program: 'Matri Seva Community (Monthly Kit)',
    paymentMode: 'NetBanking',
    receipt80GNumber: 'PYT/80G/2026/0413',
    status: 'Captured'
  },
  {
    id: 'TXN-98216',
    date: '2026-10-16',
    donorName: 'Michael R. Henderson',
    email: 'm.henderson@usa.net',
    phone: '+1 415 890 2211',
    panNumber: 'FCRA-USA-9021',
    amount: 150,
    currency: 'USD',
    program: 'Meal Heals & Animal Seva',
    paymentMode: 'Credit Card',
    receipt80GNumber: 'PYT/FCRA/2026/0098',
    status: 'Captured'
  }
];
