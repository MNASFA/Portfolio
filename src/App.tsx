import { useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SoftSkillsSection from './components/SoftSkillsSection';
import SkillsSection from './components/SkillsSection';
import JourneySection from './components/JourneySection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

const CV_URL =
  'https://drive.google.com/file/d/1wSslh_4Y7JxzS4nQx6Y_IRl5OoYOr4Jo/view?usp=sharing';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'journey', 'projects', 'contact'];

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);

      const scrollMarker = window.scrollY + 240;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollMarker >= top && scrollMarker < top + height) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Open CV in a new tab and show a short confirmation toast
  const handleDownloadCV = () => {
    window.open(CV_URL, '_blank', 'noopener,noreferrer');
    setCvNotice(true);
    window.setTimeout(() => setCvNotice(false), 3200);
  };

  // Scroll smoothly back to the top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f6]">
      <Navbar activeSection={activeSection} onOpenContact={() => setContactOpen(true)} />

      <main>
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onDownloadCV={handleDownloadCV}
        />
        <AboutSection
          onOpenContact={() => setContactOpen(true)}
          onDownloadCV={handleDownloadCV}
        />
        <SoftSkillsSection />
        <SkillsSection />
        <JourneySection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Subtle CV Download Toast */}
      {cvNotice && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#ff4d00]/30 bg-[#141418]/95 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-[#ff6a2b]" />
          <span>Opening CV in a new tab…</span>
        </div>
      )}

      {/* Refined Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed right-6 bottom-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#ff4d00]/35 bg-[#141418]/90 text-[#ff6a2b] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-white ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}