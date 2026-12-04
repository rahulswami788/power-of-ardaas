import { useState, useEffect } from 'react';
import useScrollSpy from '../../hooks/useScrollSpy';
import Button from '../common/Button';
import { siteConfig } from '../../data/siteConfig';
import { useTheme } from '../../context/ThemeContext';

// Premium WhatsApp SVG Logo
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.371a9.936 9.936 0 0 0 4.779 1.22h.005c5.505 0 9.99-4.478 9.99-9.985 0-2.667-1.04-5.176-2.927-7.062A9.92 9.92 0 0 0 12.012 2zm5.727 14.18c-.25.707-1.246 1.306-1.72 1.353-.473.048-.948.243-3.04-.608-2.52-1.026-4.113-3.6-4.239-3.771-.127-.171-1.029-1.37-1.029-2.613 0-1.243.655-1.854.887-2.102.233-.247.509-.309.679-.309.17 0 .34 0 .487.007.155.007.363-.058.568.44.205.497.702 1.71.764 1.836.061.127.102.274.017.443-.084.17-.127.274-.254.425-.127.15-.268.337-.38.452-.127.129-.26.269-.111.526.15.257.666 1.096 1.43 1.777.985.877 1.815 1.147 2.072 1.275.257.127.408.106.561-.069.153-.175.655-.764.83-1.026.175-.262.35-.22.593-.129.243.093 1.542.727 1.805.86.262.13.438.196.502.305.064.11.064.636-.186 1.343z"/>
  </svg>
);

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'process', label: 'Process' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const sectionIds = sections.map((s) => `#${s.id}`);
  const activeSectionId = useScrollSpy(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      window.location.href = '/#' + id;
      return;
    }
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const headerOffset = 90;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const getLinkColorClass = (isActive) => {
    if (isActive) {
      return 'text-brand-purple bg-brand-gold shadow-md font-extrabold';
    }
    if (isScrolled) {
      return 'text-brand-purple dark:text-brand-cream hover:text-brand-orange dark:hover:text-brand-gold font-bold';
    } else {
      return 'text-brand-cream/90 hover:text-brand-gold font-semibold';
    }
  };

  return (
    <>
      <header 
        className={`fixed left-0 w-full z-50 flex justify-center transition-all duration-300 ${
          isScrolled 
            ? 'top-0 lg:top-4 px-0 lg:px-6' 
            : 'top-0 lg:top-4 px-4 lg:px-6'
        }`}
      >
        <div 
          className={`w-full max-w-6xl flex items-center justify-between transition-all duration-300 ${
            isScrolled 
              ? 'glass-panel px-6 py-3 rounded-none lg:rounded-full border-b lg:border border-brand-gold/15 lg:border-brand-gold/30 shadow-premium' 
              : 'bg-transparent py-4 lg:py-2'
          }`}
        >
          {/* Brand Wordmark */}
          <a 
            href="/" 
            onClick={(e) => { 
              if (window.location.pathname === '/') {
                e.preventDefault(); 
                handleNavClick('hero'); 
              }
            }}
            className="flex flex-col text-left group"
          >
            <span className={`font-serif font-bold text-lg md:text-2xl tracking-wider transition-colors duration-300 group-hover:text-brand-gold ${
              isScrolled 
                ? 'text-brand-purple dark:text-brand-cream' 
                : 'text-brand-cream'
            }`}>
              {siteConfig.businessName}
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-brand-orange font-bold -mt-0.5">
              {siteConfig.tagline}
            </span>
          </a>

          {/* Desktop Navigation Spy Pill */}
          <nav className="hidden lg:flex items-center gap-1.5 relative px-2 py-1 rounded-full">
            {sections.map((section) => {
              const isActive = activeSectionId === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(section.id); }}
                  className={`relative px-4 py-2 text-xs uppercase tracking-wider rounded-full transition-all duration-300 ${getLinkColorClass(isActive)}`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`w-10 h-10 rounded-full border flex items-center justify-center text-lg hover:bg-brand-gold hover:text-brand-purple transition-all duration-300 cursor-pointer ${
                isScrolled 
                  ? 'border-brand-gold/35 bg-brand-cream dark:bg-brand-purple-dark text-brand-gold' 
                  : 'border-brand-cream/30 bg-transparent text-brand-cream'
              }`}
              aria-label="Toggle Theme Mode"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Direct Call */}
            <a 
              href={siteConfig.phoneDial} 
              className={`w-10 h-10 rounded-full border flex items-center justify-center hover:bg-brand-gold hover:text-brand-purple transition-all duration-300 ${
                isScrolled 
                  ? 'border-brand-gold/35 bg-brand-cream dark:bg-brand-purple-dark text-brand-gold' 
                  : 'border-brand-cream/30 bg-transparent text-brand-cream'
              }`}
              aria-label="Call Bibi Ranjit Kaur"
            >
              📞
            </a>

            {/* WhatsApp Integration */}
            <a 
              href={siteConfig.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full border flex items-center justify-center hover:bg-brand-gold hover:text-brand-purple transition-all duration-300 ${
                isScrolled 
                  ? 'border-brand-gold/35 bg-brand-cream dark:bg-brand-purple-dark text-brand-gold' 
                  : 'border-brand-cream/30 bg-transparent text-brand-cream'
              }`}
              aria-label="WhatsApp Bibi Ranjit Kaur"
            >
              <WhatsAppIcon />
            </a>

            <Button 
              variant="primary" 
              href="#contact" 
              className="!px-6 !py-2.5 !text-xs"
            >
              Book Now
            </Button>
          </div>

          {/* Hamburger Button (Mobile) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden text-2xl focus:outline-none cursor-pointer ${
              isScrolled 
                ? 'text-brand-purple dark:text-brand-cream' 
                : 'text-brand-cream'
            }`}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-[60] bg-brand-purple-dark/98 backdrop-blur-md transition-all duration-500 lg:hidden flex flex-col justify-between p-8 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex justify-between items-center pt-4 border-b border-brand-gold/15 pb-4">
          <span className="font-serif font-bold text-brand-gold text-lg">{siteConfig.businessName}</span>
          
          <div className="flex gap-3">
            {/* Theme Toggle in Mobile Menu */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full border border-brand-gold/30 bg-brand-purple text-brand-gold flex items-center justify-center text-lg cursor-pointer"
              aria-label="Toggle Theme Mode"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-cream text-3xl focus:outline-none"
            >
              ✕
            </button>
          </div>
        </div>

        <nav className="flex flex-col gap-6 text-center my-auto py-8">
          {sections.map((section, idx) => {
            const isActive = activeSectionId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(section.id); }}
                className={`font-serif text-2xl font-bold transition-all duration-300 ${
                  isActive ? 'text-brand-gold scale-105' : 'text-brand-cream/80 hover:text-brand-gold'
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile CTA Panel Footer */}
        <div className="flex flex-col gap-4 items-center border-t border-brand-gold/15 pt-6">
          <div className="flex gap-4 w-full justify-center">
            <a 
              href={siteConfig.phoneDial} 
              className="w-1/2 py-3 rounded-full border border-brand-gold/30 bg-brand-purple text-brand-gold flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider hover:bg-brand-gold hover:text-brand-purple transition-all duration-300"
            >
              📞 Call
            </a>
            <a 
              href={siteConfig.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-1/2 py-3 rounded-full border border-brand-gold/30 bg-brand-purple text-brand-gold flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider hover:bg-brand-gold hover:text-brand-purple transition-all duration-300"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
          <Button 
            variant="primary" 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="w-full max-w-[280px]"
          >
            Book Consultation
          </Button>
        </div>
      </div>
    </>
  );
}
