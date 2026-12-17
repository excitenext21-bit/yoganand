export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  initials: string;
  avatarBg: string;
  bio?: string;
  slideGroup?: number;
  imageClass?: string;
}

export interface TeamCategory {
  id: string;
  title: string;
  accentWord: string;
  subtitle: string;
  members: TeamMember[];
}

export const MANAGEMENT_SLIDES = [
  {
    slideNumber: 1,
    heading: 'Trustees who are also part of the management',
  },
  {
    slideNumber: 2,
    heading: 'Program & Legal Leadership',
  },
  {
    slideNumber: 3,
    heading: 'Operations Leadership',
  },
];

export const TEAM_CATEGORIES: TeamCategory[] = [
  {
    id: 'spiritual-advisors',
    title: 'Spiritual',
    accentWord: 'Advisors',
    subtitle:
      'Guiding our spiritual foundation in alignment with the eternal teachings of Paramhansa Yogananda and Ananda Sangha.',
    members: [
      {
        id: 'jyotish-devi',
        name: 'Nayaswamis Jyotish and Devi',
        role: 'Spiritual Directors, Ananda Sangha Worldwide',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/1-1.webp',
        initials: 'JD',
        avatarBg: 'from-[#002878] to-[#003896]',
      },
      {
        id: 'dhyana',
        name: 'Nayaswami Dhyana',
        role: 'Co-Spiritual Director, Ananda Sangha India',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/2.webp',
        initials: 'ND',
        avatarBg: 'from-[#003896] to-[#0d4cb5]',
      },
      {
        id: 'jaya',
        name: 'Nayaswami Jaya',
        role: 'Co-Spiritual Director, Ananda Sangha India',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/3.webp',
        initials: 'NJ',
        avatarBg: 'from-[#e65100] to-[#c89317]',
      },
    ],
  },
  {
    id: 'our-trustees',
    title: 'Our',
    accentWord: 'Trustees',
    subtitle:
      'Dedicated stewards overseeing governance, statutory 80G & FCRA compliance, and long-term sanctuary growth across Vrindavan and Radhakund.',
    members: [
      {
        id: 'pia-singh',
        name: 'Pia Singh',
        role: 'Founder & Trustee • Director, DLF Ltd. • Chairperson, DLF Foundation',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/pia-singh.jpg',
        imageClass: 'object-[center_65%]',
        initials: 'PS',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: 'Pia Singh is a Director on the board of DLF Limited, India’s largest real estate company, and Chairperson of DLF Foundation, which works in education, infrastructure, and socially and culturally relevant institutions. A dedicated devotee of Paramhansa Yogananda and trustee of Ananda Sangha Trust, she previously worked in risk management at GE Capital USA and graduated from the Wharton School of Business, University of Pennsylvania (Class of ’94).',
      },
      {
        id: 'dr-kaarthikeyan',
        name: 'D.R. Kaarthikeyan, IPS (R)',
        role: 'Former Director CBI • Former DG NHRC • Former Spl. DG CRPF',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/kaarthekiyan-img.jpg',
        imageClass: 'object-[center_45%]',
        initials: 'DK',
        avatarBg: 'from-[#003896] to-[#002878]',
        bio: 'Padma Shri awardee D. R. Kaarthikeyan has served in the highest positions of the Government of India, including Director of the CBI, Director General of the National Human Rights Commission, and Director General of the CRPF. Awarded the President’s Medals for Meritorious and Distinguished Service, he champions human rights, inter-faith harmony, value-based education, healthcare for all, and rural welfare.',
      },
      {
        id: 'aditya-gait',
        name: 'Dr. Aditya Gait',
        role: 'Director, Ananda Sangha Pune',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Aditya-1.jpg',
        initials: 'AG',
        avatarBg: 'from-[#0d4cb5] to-[#002878]',
        bio: 'Dr. Aditya Gait is the Spiritual Director of Ananda Pune and a Medical Practitioner sharing the teachings of yoga across India, Asia, the USA, and Europe since 2008. A monk of the Ananda Renunciate Order, he offers an integrated health experience at physical, mental, and spiritual levels based on the teachings of Paramhansa Yogananda.',
      },
      {
        id: 'jayeeta-trustee',
        name: 'Jayeeta Chakraborty',
        role: 'Program Director & Trustee',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/07/jayetha.png',
        initials: 'JC',
        avatarBg: 'from-[#e65100] to-[#cf4500]',
        bio: 'Jayeeta has been serving with Paramhansa Yogananda Public Charitable Trust and living in Vrindavan since 2018, actively overseeing all Trust functions. Associated with Ananda Sangha since 2013, she holds a Master’s in Sociology and brings over 22 years of HR, recruitment, and Learning & Development leadership across India, China, Thailand, and the Maldives.',
      },
      {
        id: 'amit-mohan-trustee',
        name: 'Amit Mohan',
        role: 'Advisor, Finance & Trustee',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/amit.jpg',
        initials: 'AM',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: "A CA (India), CPA (US) and Six Sigma black belt, Amit led finance and supply chain for large MNCs and Indian companies for more than 30 years. He now oversees the Trust's finance and accounts, and has strengthened its internal controls and governance.",
      },
      {
        id: 'manjeet-trustee',
        name: 'Manjeet Kumar Singh',
        role: 'Head, Fundraising & Trustee',
        initials: 'MS',
        avatarBg: 'from-[#002878] to-[#003896]',
      },
    ],
  },
  {
    id: 'our-management',
    title: 'Our',
    accentWord: 'Management',
    subtitle:
      'Ground leaders and department managers coordinating daily ashram homes, community outreach, healthcare, legal governance, and seva operations.',
    members: [
      {
        id: 'jayeeta-mgmt',
        name: 'Jayeeta Chakraborty',
        role: 'Program Director & Trustee',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/07/jayetha.png',
        initials: 'JC',
        avatarBg: 'from-[#e65100] to-[#cf4500]',
        slideGroup: 1,
        bio: "Living and serving in Vrindavan since 2018, Jayeeta is involved in every function of the Trust. She has been with Ananda Sangha since 2013 and co-managed its Gurgaon centre. She holds a Master's in Sociology and has 22+ years in HR and training, including at the SOS International Clinic in China and setting up training units in Thailand and the Maldives.",
      },
      {
        id: 'amit-mohan',
        name: 'Amit Mohan',
        role: 'Advisor, Finance & Trustee',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/amit.jpg',
        initials: 'AM',
        avatarBg: 'from-[#002878] to-[#003896]',
        slideGroup: 1,
        bio: "A CA (India), CPA (US) and Six Sigma black belt, Amit led finance and supply chain for large MNCs and Indian companies for more than 30 years. He now oversees the Trust's finance and accounts, and has strengthened its internal controls and governance.",
      },
      {
        id: 'manjeet-mgmt',
        name: 'Manjeet Kumar Singh',
        role: 'Head, Fundraising & Trustee',
        initials: 'MS',
        avatarBg: 'from-[#002878] to-[#003896]',
        slideGroup: 1,
      },
      {
        id: 'divisha-gupta',
        name: 'Divisha Gupta',
        role: 'Manager, Digital Engagement & New Initiatives',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Divisha.jpg',
        initials: 'DG',
        avatarBg: 'from-[#003896] to-[#0d4cb5]',
        slideGroup: 2,
        bio: "Divisha joined in 2021 to launch Circle of Love, the Trust's first online volunteering programme. She now leads online and offline volunteering and all social media. She is a life coach and yoga and meditation trainer who runs workshops on happiness, positive thinking and meditation.",
      },
      {
        id: 'sandeep-jha',
        name: 'Sandeep Jha',
        role: 'Program Manager',
        initials: 'SJ',
        avatarBg: 'from-[#003896] to-[#0f766e]',
        slideGroup: 2,
      },
      {
        id: 'gajendar-yadav',
        name: 'Gajendar Singh Yadav',
        role: 'Advisor, Legal',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Gajendra-ji.webp',
        imageClass: 'object-[center_70%]',
        initials: 'GY',
        avatarBg: 'from-[#003896] to-[#002878]',
        slideGroup: 2,
        bio: "With the Trust since 2019, Gajendar is an advocate with 25 years' practice in civil, criminal and revenue cases at the Faridabad and Mathura courts. He was honoured for his social work by the chairman of the Vrindavan Nagar Palika in 2016.",
      },
      {
        id: 'jay-sharma',
        name: 'Jay Sharma',
        role: 'Manager, Operations',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Jay.jpg',
        initials: 'JS',
        avatarBg: 'from-[#0d4cb5] to-[#002878]',
        slideGroup: 3,
        bio: "Serving since 2018, Jay runs procurement, logistics, transport and maintenance, and is our go-to person in any tight spot. A computer science graduate, he once managed his family's business.",
      },
    ],
  },
];
