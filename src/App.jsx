import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { MotionConfig, AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { DATA } from './data';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#connect', label: 'Contact' },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setShowBackToTop(y > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07070a] text-[#f4f4f6] selection:bg-[#00cc66] selection:text-black antialiased font-sans relative overflow-x-hidden">
        {/* Subtle Top Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00cc66] to-[#00ff88] origin-left z-50 pointer-events-none"
        />

        {/* Subtle Ambient Background Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[420px] bg-[#00cc66]/[0.05] rounded-full blur-[120px]" />
      </div>

      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: '#0f0f14',
            color: '#fff',
            border: '1px solid #1e1e2d',
            borderRadius: '12px',
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.8)',
          }
        }}
      />

      {/* Fixed Top Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#07070a]/50 opacity-85 hover:opacity-100 backdrop-blur-xl border-b border-[#1e1e2d]/80 py-3 shadow-2xl'
            : 'bg-[#07070a]/95 backdrop-blur-md py-4 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
          {/* Brand Mark */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] rounded-lg px-1"
          >
            <span className="w-8 h-8 rounded-lg bg-[#00cc66]/15 border border-[#00cc66]/30 flex items-center justify-center font-mono text-xs font-bold text-[#00cc66] group-hover:bg-[#00cc66] group-hover:text-black transition-colors">
              AK
            </span>
            <span className="font-semibold tracking-tight text-white text-sm sm:text-base group-hover:text-[#00cc66] transition-colors">
              {DATA.developer_profile.first_name} {DATA.developer_profile.last_name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#9a9bb0] hover:text-white transition-colors font-medium focus:outline-none focus-visible:text-[#00cc66]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#connect"
              className="px-4 py-2 rounded-lg bg-[#00cc66] hover:bg-[#00e673] text-black font-semibold text-xs font-mono tracking-wide transition-all duration-200 shadow-sm shadow-[#00cc66]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Hire Me ↗
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#9a9bb0] hover:text-white p-2.5 rounded-lg bg-[#0f0f14] border border-[#1e1e2d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] z-50 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <div className="w-5 h-4 flex flex-col justify-between relative">
              <span className={`w-full h-0.5 bg-current transition-all duration-300 transform origin-left ${isMenuOpen ? 'rotate-45 translate-x-0.5' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 transform origin-left ${isMenuOpen ? '-rotate-45 translate-x-0.5' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`md:hidden fixed inset-x-0 top-[65px] bg-[#09090d]/95 backdrop-blur-2xl border-b border-[#1e1e2d] transition-all duration-300 ease-in-out overflow-hidden z-40 ${
            isMenuOpen ? 'max-h-96 py-6 px-6 opacity-100 shadow-2xl' : 'max-h-0 py-0 px-6 opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-[#b4b5c6] hover:text-[#00cc66] py-2.5 transition-colors border-b border-[#181824] font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 text-center bg-[#00cc66] text-black font-semibold w-full py-3 rounded-xl transition-all shadow-lg shadow-[#00cc66]/20 block"
            >
              Start a Project ↗
            </a>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay for Mobile Navigation */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 md:pt-28 md:pb-14 space-y-24 md:space-y-32 transition-all duration-300 ${
          isMenuOpen ? 'blur-sm pointer-events-none opacity-50' : 'blur-none'
        }`}
      >
        <About profile={DATA.developer_profile} />
        <Projects projects={DATA.featured_projects} capabilities={DATA.capabilities} />
        <Contact contact={DATA.developer_profile.contact} />
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 border-t border-[#1e1e2d] bg-[#050508] mt-24 py-10 font-mono text-xs text-[#6c6d83] transition-all duration-300 ${
          isMenuOpen ? 'blur-sm pointer-events-none opacity-50' : 'blur-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#00cc66]" />
            <span>© {new Date().getFullYear()} • Abdulaziz Kedir</span>
          </div>
          <div className="text-[11px] text-[#525366]">
            Full-Stack Web &amp; Mobile Engineering
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0f0f14]/90 backdrop-blur-md border border-[#1e1e2d] hover:border-[#00cc66] text-[#00cc66] hover:bg-[#00cc66] hover:text-black shadow-xl shadow-black/40 flex items-center justify-center transition-colors duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] group"
          >
            <svg
              className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
      </div>
    </MotionConfig>
  );
}