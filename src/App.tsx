import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { VisionImpactSection } from './components/VisionImpactSection';
import { Footer } from './components/Footer';
import { DonationModal } from './components/DonationModal';
import { FloatingDonationWidget } from './components/FloatingDonationWidget';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { NeedAndUrgencyPage } from './pages/NeedAndUrgencyPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { MatriSevaAshramPage } from './pages/MatriSevaAshramPage';
import { MatriSevaCommunityPage } from './pages/MatriSevaCommunityPage';
import { AarogyavardhanPage } from './pages/AarogyavardhanPage';
import { MealHealsPage } from './pages/MealHealsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { PashuSevaPage } from './pages/PashuSevaPage';
import { HeartOfSevaPage } from './pages/HeartOfSevaPage';
import { CircleOfLovePage } from './pages/CircleOfLovePage';
import { InPersonSevaPage } from './pages/InPersonSevaPage';
import { HealingPrayerPage } from './pages/HealingPrayerPage';
import { ImpactCalculatorPage } from './pages/ImpactCalculatorPage';
import { NewsAndBlogsPage } from './pages/NewsAndBlogsPage';
import { ContactPage } from './pages/ContactPage';
import { DonatePage } from './pages/DonatePage';
import { LegalPage } from './pages/LegalPage';
import { initialPrograms, sampleDonors, type ProgramItem, type DonorRecord } from './data/mockCmsData';

// Scroll to top upon route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [heroSlide, setHeroSlide] = useState<number>(0);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [portalType, setPortalType] = useState<'indian' | 'foreign'>('indian');
  const [preselectedProgram, setPreselectedProgram] = useState<string | undefined>(undefined);
  const [preselectedAmount, setPreselectedAmount] = useState<number | undefined>(undefined);

  const [programs] = useState<ProgramItem[]>(initialPrograms);
  const [, setDonorLedger] = useState<DonorRecord[]>(sampleDonors);

  const handleOpenDonate = (type: 'indian' | 'foreign', programName?: string, amount?: number) => {
    setPortalType(type);
    if (programName) {
      setPreselectedProgram(programName);
    }
    setPreselectedAmount(amount);
    setIsDonateOpen(true);
  };

  const handleAddDonorRecord = (record: DonorRecord) => {
    setDonorLedger(prev => [record, ...prev]);
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { pathname } = useLocation();

  // Universal Onload & Scroll Reveal Animation for All Sections
  useEffect(() => {
    const revealElements = document.querySelectorAll('.section-reveal, section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => {
      if (!el.classList.contains('section-reveal')) {
        el.classList.add('section-reveal');
      }
      observer.observe(el);
    });

    // Reveal top-level viewport sections with smooth delay
    const initialTimer = setTimeout(() => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-revealed');
        }
      });
    }, 150);

    return () => {
      observer.disconnect();
      clearTimeout(initialTimer);
    };
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#003896] selection:text-white">
      <ScrollToTop />

      {/* 1. Universal Top Navigation with Brand Logo & Ticker */}
      <Header
        onOpenDonate={(type, prog) => handleOpenDonate(type, prog)}
        onNavigateSection={handleNavigateSection}
        activeSection={activeSection}
        heroSlide={heroSlide}
      />

      {/* 2. All Enabled Routes */}
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                programs={programs}
                onOpenDonate={handleOpenDonate}
                onNavigateSection={handleNavigateSection}
                onHeroSlideChange={setHeroSlide}
              />
            }
          />
          <Route path="/about" element={<AboutPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/need-and-urgency" element={<NeedAndUrgencyPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work" element={<OurWorkPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/our-work" element={<OurWorkPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work/matri-seva-ashram" element={<MatriSevaAshramPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/matri-seva-ashram" element={<MatriSevaAshramPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/matriseva-ashram" element={<MatriSevaAshramPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work/matri-seva-community" element={<MatriSevaCommunityPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/matri-seva-community" element={<MatriSevaCommunityPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work/aarogyavardhan" element={<AarogyavardhanPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/aarogyavardhan" element={<AarogyavardhanPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work/meal-heals" element={<MealHealsPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/meal-heals" element={<MealHealsPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/work/:slug" element={<ProgramDetailPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/pashu-seva" element={<PashuSevaPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/heart-of-seva" element={<HeartOfSevaPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/heart-of-seva/circle-of-love" element={<CircleOfLovePage onOpenDonate={handleOpenDonate} />} />
          <Route path="/heart-of-seva/in-person-seva" element={<InPersonSevaPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/heart-of-seva/healing-prayer" element={<HealingPrayerPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/heart-of-seva/impact-calculator" element={<ImpactCalculatorPage onOpenDonate={handleOpenDonate} />} />
          <Route path="/news" element={<NewsAndBlogsPage />} />
          <Route path="/news-and-blogs" element={<NewsAndBlogsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage onAddDonorRecord={handleAddDonorRecord} />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/refund-policy" element={<LegalPage type="refund" />} />

          {/* Fallback to Home */}
          <Route
            path="*"
            element={
              <HomePage
                programs={programs}
                onOpenDonate={handleOpenDonate}
                onNavigateSection={handleNavigateSection}
                onHeroSlideChange={setHeroSlide}
              />
            }
          />
        </Routes>
      </main>

      {/* 3. Vision Impact & Emotional Donor Callout Section (On All Pages) */}
      <VisionImpactSection onOpenDonate={(type, prog) => handleOpenDonate(type, prog)} />

      {/* 4. Comprehensive Footer with all 21 Scope Deliverables */}
      <Footer
        onOpenDonate={(type) => handleOpenDonate(type)}
        onNavigateSection={handleNavigateSection}
      />

      {/* 4. Floating Donate Drawer & Sleek Back-to-Top Widget */}
      <FloatingDonationWidget onOpenDonate={handleOpenDonate} />

      {/* 5. Dedicated Razorpay & 80G Tax Exemption Modal */}
      <DonationModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        initialPortalType={portalType}
        onAddDonorRecord={handleAddDonorRecord}
        preselectedProgram={preselectedProgram}
        preselectedAmount={preselectedAmount}
      />
    </div>
  );
}

export default App;
