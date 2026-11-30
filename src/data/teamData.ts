export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  initials: string;
  avatarBg: string;
  bio?: string;
}

export interface TeamCategory {
  id: string;
  title: string;
  accentWord: string;
  subtitle: string;
  members: TeamMember[];
}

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
        initials: 'PS',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: 'Pia Singh is a Director on the board of DLF Limited, India’s largest real estate company, and Chairperson of DLF Foundation, which works in education, infrastructure, and socially and culturally relevant institutions. A dedicated devotee of Paramhansa Yogananda and trustee of Ananda Sangha Trust, she previously worked in risk management at GE Capital USA and graduated from the Wharton School of Business, University of Pennsylvania (Class of ’94).',
      },
      {
        id: 'dr-kaarthikeyan',
        name: 'D.R. Kaarthikeyan, IPS (R)',
        role: 'Former Director CBI • Former DG NHRC • Former Spl. DG CRPF',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/kaarthekiyan-img.jpg',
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
        id: 'amit-ji',
        name: 'Amit-ji',
        role: 'Managing Trustee',
        initials: 'AJ',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: 'Oversees strategic governance, ashram expansion, statutory 80G/FCRA compliance, and long-term welfare planning for over 1,500 Matas across Vrindavan and Radhakund.',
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
        bio: 'Serving with the Trust and living in Vrindavan since 2018, Jayeeta leads all Trust programs and teams, drawing on 22+ years of HR and organizational training leadership.',
      },
      {
        id: 'amit-mohan',
        name: 'Amit Mohan',
        role: 'Advisor – Finance',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/amit.jpg',
        initials: 'AM',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: 'A qualified CA (India), CPA (US), and Six Sigma Black Belt with 30+ years leading finance and supply chain functions across MNCs and Indian corporates, Amit oversees finance, accounting, internal controls, and governance for the Trust.',
      },
      {
        id: 'divisha-gupta',
        name: 'Divisha Gupta',
        role: 'Manager, Digital Engagement & New Initiatives',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Divisha.jpg',
        initials: 'DG',
        avatarBg: 'from-[#003896] to-[#0d4cb5]',
        bio: 'Joined the Trust in 2021 to launch Circle of Love, our first online volunteering initiative. A Life Coach and Yoga & Meditation Trainer, she oversees online/offline volunteering, digital engagement, and new initiatives.',
      },
      {
        id: 'shashi-rani',
        name: 'Shashi Rani',
        role: 'Manager, Community',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/06/shashi.jpg',
        initials: 'SR',
        avatarBg: 'from-[#e65100] to-[#c89317]',
        bio: 'Shashi Rani Biswas (Shashi Maa) joined the Trust in 2016 and rose through dedication and compassion to lead community outreach, caring deeply for Vrindavan’s elderly mothers.',
      },
      {
        id: 'rama-sharma',
        name: 'Rama Sharma',
        role: 'Manager, Care Homes',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Rama.jpg',
        initials: 'RS',
        avatarBg: 'from-[#002878] to-[#003896]',
        bio: 'Instrumental since the Trust’s inception in 2015, Rama helped conduct the earliest surveys and today manages the 4 residential care homes, personally training staff in selfless service.',
      },
      {
        id: 'gajendra-yadav',
        name: 'Gajendra Singh Yadav',
        role: 'Advisor, Legal',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Gajendra-ji.webp',
        initials: 'GY',
        avatarBg: 'from-[#003896] to-[#002878]',
        bio: 'With 25 years of experience as an advocate at Faridabad and Mathura District Courts in civil, criminal, and revenue law, Gajendra has served as the Trust’s legal advisor and major support system since 2019.',
      },
      {
        id: 'jay-sharma',
        name: 'Jay Sharma',
        role: 'Manager, Operations',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Jay.jpg',
        initials: 'JS',
        avatarBg: 'from-[#0d4cb5] to-[#002878]',
        bio: 'Serving since 2018, Jay is a Computer Science graduate who manages Procurement, Logistics, Transport, and Maintenance—serving as the Trust’s reliable operational pillar.',
      },
      {
        id: 'rajkumar-sharma',
        name: 'Rajkumar Sharma',
        role: 'Supervisor, Hospital',
        image: 'https://yoganandatrust.org/wp-content/uploads/2023/08/Rajkumar.jpg',
        initials: 'RK',
        avatarBg: 'from-[#e65100] to-[#cf4500]',
        bio: 'Starting in 2017 as a Care Assistant in Gauranagar, Vrindavan, Raja now leads a 12-member hospital team ensuring ashram and community mothers receive timely hospital registration, doctor consultations, bedside care, and home medicine delivery.',
      },
      {
        id: 'manjit',
        name: 'Manjit',
        role: 'Seva Operations Lead',
        initials: 'MJ',
        avatarBg: 'from-[#facc15] to-[#eab308]',
        bio: 'Coordinates daily ration deliveries, Meal Heals distribution, and direct community care across Vrindavan.',
      },
      {
        id: 'sandeep',
        name: 'Sandeep',
        role: 'Ashram & Medical Coordinator',
        initials: 'SD',
        avatarBg: 'from-[#059669] to-[#0f766e]',
        bio: 'Manages Aarogyavardhan medical camps, hospital referrals, and compassionate on-ground support for resident mothers.',
      },
    ],
  },
];
