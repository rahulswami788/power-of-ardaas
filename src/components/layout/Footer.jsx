import { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { FaFacebook } from "react-icons/fa";
import { Link } from 'react-router-dom';
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-brand-gold" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.371a9.936 9.936 0 0 0 4.779 1.22h.005c5.505 0 9.99-4.478 9.99-9.985 0-2.667-1.04-5.176-2.927-7.062A9.92 9.92 0 0 0 12.012 2zm5.727 14.18c-.25.707-1.246 1.306-1.72 1.353-.473.048-.948.243-3.04-.608-2.52-1.026-4.113-3.6-4.239-3.771-.127-.171-1.029-1.37-1.029-2.613 0-1.243.655-1.854.887-2.102.233-.247.509-.309.679-.309.17 0 .34 0 .487.007.155.007.363-.058.568.44.205.497.702 1.71.764 1.836.061.127.102.274.017.443-.084.17-.127.274-.254.425-.127.15-.268.337-.38.452-.127.129-.26.269-.111.526.15.257.666 1.096 1.43 1.777.985.877 1.815 1.147 2.072 1.275.257.127.408.106.561-.069.153-.175.655-.764.83-1.026.175-.262.35-.22.593-.129.243.093 1.542.727 1.805.86.262.13.438.196.502.305.064.11.064.636-.186 1.343z"/>
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');

    try {
      // Mock newsletter subscription endpoint
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  const handleAnchorClick = (e, id) => {
    e.preventDefault();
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

  return (
    <footer className="relative bg-brand-purple-dark border-t border-brand-gold/25 pt-20 pb-8 text-brand-cream overflow-hidden">
      {/* Watermark mandala in background */}
      <div className="absolute right-[-10%] bottom-[-10%] w-[450px] h-[450px] opacity-[0.03] pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#F6C453" strokeWidth="0.5">
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="50" r="35" />
          <path d="M50,5 L50,95 M5,50 L95,50 M18.2,18.2 L81.8,81.8 M18.2,81.8 L81.8,18.2" />
          <polygon points="50,15 65,50 50,85 35,50" />
          <polygon points="15,50 50,65 85,50 50,35" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Column 1: Info */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-2xl text-brand-gold tracking-wider">
            {siteConfig.businessName}
          </h3>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-orange font-bold -mt-2">
            {siteConfig.tagline}
          </p>
          <p className="text-xs text-brand-cream/70 leading-relaxed max-w-[25ch]">
            Guiding lives through authentic Vedic astrology and powerful Ardaas. Over 45 years of spiritual service.
          </p>
          <div className="flex gap-4 pt-2">
            <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-6 h-6 rounded-full border border-brand-gold/30 flex items-center justify-center text-xs hover:bg-brand-gold hover:text-brand-purple transition-all duration-300">
              <FaFacebook size={24}/>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-serif font-bold text-lg text-brand-gold mb-6 tracking-wide">Quick Navigation</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#hero" onClick={(e) => handleAnchorClick(e, 'hero')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                Home Base
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleAnchorClick(e, 'about')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                Bibi Ji Story
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleAnchorClick(e, 'services')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                15 Spiritual Services
              </a>
            </li>
            <li>
              <a href="#why-us" onClick={(e) => handleAnchorClick(e, 'why-us')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#process" onClick={(e) => handleAnchorClick(e, 'process')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                Consultation Steps
              </a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handleAnchorClick(e, 'faq')} className="text-brand-cream/80 hover:text-brand-gold transition-colors duration-300">
                General FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h4 className="font-serif font-bold text-lg text-brand-gold mb-6 tracking-wide">Contact Details</h4>
          <ul className="space-y-4 text-xs md:text-sm text-brand-cream/80">
            <li className="flex items-start gap-2.5">
              <span className="text-brand-gold mt-0.5">📍</span>
              <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">{siteConfig.address}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="text-brand-gold">📞</span>
              <a href={siteConfig.phoneDial} className="hover:text-brand-gold transition-colors">{siteConfig.phone}</a>
            </li>
            <li className="flex items-center gap-2.5 text-brand-cream/90">
              <span className="flex items-center justify-center w-4 h-4 bg-brand-gold/15 rounded-full"><WhatsAppIcon /></span>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors ml-1">WhatsApp Chat</a>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="text-brand-gold">✉️</span>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-gold transition-colors">{siteConfig.email}</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="font-serif font-bold text-lg text-brand-gold mb-6 tracking-wide">Spiritual Insights</h4>
          <p className="text-xs text-brand-cream/70 leading-relaxed mb-4">
            Subscribe to our monthly newsletter for planetary transits, tips on Vastu, and spiritual remedies.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-3">
            <div className="relative">
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                disabled={status === 'loading' || status === 'success'}
                className="w-full px-4 py-3 rounded-full bg-brand-purple border border-brand-gold/30 text-brand-cream text-xs focus:outline-none focus:border-brand-gold placeholder-brand-cream/40"
              />
              <button 
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="absolute right-1 top-1 bottom-1 px-4 rounded-full bg-brand-gold text-brand-purple text-xs font-bold hover:bg-brand-orange hover:text-brand-cream transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {status === 'loading' ? '...' : 'Go'}
              </button>
            </div>

            {/* Micro-states feedback */}
            {status === 'success' && (
              <p className="text-[11px] text-brand-green font-bold">✓ Subscribed successfully! Thank you.</p>
            )}
            {status === 'error' && (
              <p className="text-[11px] text-[#ff4d4d] font-bold">✕ {errorMessage}</p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-brand-gold/15 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-cream/50 relative z-10">
        <div>
          © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
        </div>
        <div className="flex gap-4 items-center">
          <span className="font-semibold text-brand-gold/75">{siteConfig.registration}</span>
          <span className="hidden md:inline">|</span>
          <Link to="/privacy-policy" className="hover:text-brand-gold">Privacy Policy</Link>
          <Link to="/terms-of-use" className="hover:text-brand-gold">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
