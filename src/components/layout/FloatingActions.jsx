import { useState, useEffect } from 'react';
import { siteConfig } from '../../data/siteConfig';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7 fill-current text-white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.371a9.936 9.936 0 0 0 4.779 1.22h.005c5.505 0 9.99-4.478 9.99-9.985 0-2.667-1.04-5.176-2.927-7.062A9.92 9.92 0 0 0 12.012 2zm5.727 14.18c-.25.707-1.246 1.306-1.72 1.353-.473.048-.948.243-3.04-.608-2.52-1.026-4.113-3.6-4.239-3.771-.127-.171-1.029-1.37-1.029-2.613 0-1.243.655-1.854.887-2.102.233-.247.509-.309.679-.309.17 0 .34 0 .487.007.155.007.363-.058.568.44.205.497.702 1.71.764 1.836.061.127.102.274.017.443-.084.17-.127.274-.254.425-.127.15-.268.337-.38.452-.127.129-.26.269-.111.526.15.257.666 1.096 1.43 1.777.985.877 1.815 1.147 2.072 1.275.257.127.408.106.561-.069.153-.175.655-.764.83-1.026.175-.262.35-.22.593-.129.243.093 1.542.727 1.805.86.262.13.438.196.502.305.064.11.064.636-.186 1.343z"/>
  </svg>
);

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 md:gap-4 items-center">
      {/* Call Button */}
      <a
        href={siteConfig.phoneDial}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-cta shadow-premium flex items-center justify-center text-xl md:text-2xl transform hover:scale-110 active:scale-95 transition-all duration-300 relative group cursor-pointer"
        aria-label="Call Bibi Ranjit Kaur"
      >
        <span className="absolute inset-0 rounded-full border-2 border-brand-gold pulse-ring-slow pointer-events-none"></span>
        📞
        <span className="absolute right-14 bg-brand-purple text-brand-gold text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap hidden md:block border border-brand-gold/30">
          Call Now
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#22C55E] shadow-premium flex items-center justify-center transform hover:scale-110 active:scale-95 transition-all duration-300 relative group cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#22C55E] pulse-ring-slow pointer-events-none" style={{ animationDelay: '1.5s' }}></span>
        <WhatsAppIcon />
        <span className="absolute right-14 bg-brand-purple text-brand-gold text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap hidden md:block border border-brand-gold/30">
          WhatsApp Chat
        </span>
      </a>
    </div>
  );
}
