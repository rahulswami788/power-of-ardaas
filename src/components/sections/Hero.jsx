import { motion } from 'framer-motion';
import Button from '../common/Button';
import { siteConfig } from '../../data/siteConfig';
import practitionerImg from '../../assets/practitioner.jpg';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#22C55E]" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.371a9.936 9.936 0 0 0 4.779 1.22h.005c5.505 0 9.99-4.478 9.99-9.985 0-2.667-1.04-5.176-2.927-7.062A9.92 9.92 0 0 0 12.012 2zm5.727 14.18c-.25.707-1.246 1.306-1.72 1.353-.473.048-.948.243-3.04-.608-2.52-1.026-4.113-3.6-4.239-3.771-.127-.171-1.029-1.37-1.029-2.613 0-1.243.655-1.854.887-2.102.233-.247.509-.309.679-.309.17 0 .34 0 .487.007.155.007.363-.058.568.44.205.497.702 1.71.764 1.836.061.127.102.274.017.443-.084.17-.127.274-.254.425-.127.15-.268.337-.38.452-.127.129-.26.269-.111.526.15.257.666 1.096 1.43 1.777.985.877 1.815 1.147 2.072 1.275.257.127.408.106.561-.069.153-.175.655-.764.83-1.026.175-.262.35-.22.593-.129.243.093 1.542.727 1.805.86.262.13.438.196.502.305.064.11.064.636-.186 1.343z"/>
  </svg>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-brand-purple-dark text-brand-cream overflow-hidden"
    >
      {/* Drifting Aurora background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(76,44,143,0.3)_0%,transparent_60%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(246,196,83,0.06)_0%,transparent_50%)] pointer-events-none"></div>
      
      {/* Ambient Floating Particles (SVG GPU Cheap) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10%" cy="20%" r="3" fill="#F6C453" className="animate-pulse" style={{ animationDuration: '4s' }} />
          <circle cx="85%" cy="30%" r="2" fill="#F6C453" className="animate-pulse" style={{ animationDuration: '6s' }} />
          <circle cx="20%" cy="75%" r="4" fill="#F6C453" className="animate-pulse" style={{ animationDuration: '5s' }} />
          <circle cx="70%" cy="80%" r="3" fill="#D97706" className="animate-pulse" style={{ animationDuration: '7s' }} />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Copy and Actions */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left space-y-6"
        >
          <motion.span 
            variants={itemVariants}
            className="inline-block text-xs md:text-sm font-bold text-brand-gold uppercase tracking-[0.3em]"
          >
            Guided by Faith • Rooted in Tradition
          </motion.span>

          <motion.h1 
            variants={itemVariants}
            className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-brand-cream leading-[1.1] text-glow"
          >
            Find Absolute Peace <br />
            & Stable Growth <br />
            With <span className="text-brand-gold italic">Pure Ardaas</span>
          </motion.h1>

          <motion.div 
            variants={itemVariants}
            className="p-4 rounded-xl border border-brand-orange/30 bg-brand-orange/10 text-brand-cream text-sm md:text-base font-semibold leading-relaxed max-w-[55ch] shadow-lg flex items-start gap-3"
          >
            <span className="text-brand-orange text-xl md:text-2xl mt-0.5 select-none">⚠️</span>
            <p className="text-brand-cream/95">
              ਅਨਪੜ੍ਹ ਪਾਖੰਡੀ ਬਾਬਿਆਂ, ਮੌਲਵੀਆਂ ਅਤੇ ਅਘੋਰੀਆਂ ਦੇ ਚੱਕਰ ਵਿੱਚ ਫਸ ਕੇ ਬਰਬਾਦ ਹੋ ਚੁੱਕੇ ਲੋਕ ਇੱਕ ਵਾਰ ਜ਼ਰੂਰ ਗੱਲ ਕਰੋ।
            </p>
          </motion.div>

          <motion.p 
            variants={itemVariants}
            className="text-brand-cream/90 text-base md:text-lg leading-relaxed max-w-[50ch]"
          >
            Consult directly with Bibi Ranjit Kaur. Over 45 years of authentic Vedic astrology, chakra alignment, and prayer services (Ardaas) to clear life obstacles.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <Button 
              variant="glass" 
              href="#contact" 
             className="w-full sm:w-auto border border-brand-gold/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              Book Consultation
            </Button>
            <Button 
              variant="glass" 
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border border-brand-gold/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon /> WhatsApp Chat
            </Button>
            <Button 
              variant="glass" 
              href={siteConfig.phoneDial}
              className="w-full sm:w-auto border border-brand-gold/30 cursor-pointer"
            >
              📞 Direct Call
            </Button>
          </motion.div>

          {/* Trust Micro Badges */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-6 border-t border-brand-gold/15"
          >
            <div className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span>
              <span className="text-xs uppercase tracking-wider text-brand-cream/80 font-bold">45+ Years Legacy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span>
              <span className="text-xs uppercase tracking-wider text-brand-cream/80 font-bold">15,000+ Lives Guided</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-gold">✓</span>
              <span className="text-xs uppercase tracking-wider text-brand-cream/80 font-bold">100% Secure & Private</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Organic Framed Image Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Aura glows */}
          <div className="absolute w-72 h-72 rounded-full bg-brand-gold/10 blur-3xl -z-10 animate-float-slow"></div>

          {/* Organic outline frame */}
          <div className="relative w-64 h-80 md:w-80 md:h-[400px] overflow-hidden rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] border-2 border-brand-gold/50 shadow-gold-glow bg-brand-purple flex items-center justify-center group transition-all duration-500 hover:rounded-[50%]">
            {/* Practitioner portrait image */}
            <img 
              src={practitionerImg} 
              alt={siteConfig.practitionerName} 
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 select-none"
            />
            {/* Elegant overlay gradient with name and title */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0621]/95 via-[#0e0621]/30 to-transparent flex flex-col justify-end p-6 text-center transition-all duration-500">
              <h3 className=" font-serif font-bold text-lg md:text-xl text-brand-gold drop-shadow-md">{siteConfig.practitionerName}</h3>
              <p className="p-1 mb-4 text-[9px] md:text-[10px] text-brand-cream/90 uppercase tracking-[0.2em] font-semibold mt-0.5 drop-shadow-sm">Spiritual Guide & Astrologer</p>
            </div>
          </div>

          {/* Decorative Floating Astrological Ring */}
          <div className="absolute top-[-20px] right-[-20px] w-24 h-24 rounded-full border border-brand-gold/20 flex items-center justify-center text-xs text-brand-gold/40 animate-spin" style={{ animationDuration: '20s' }}>
            ☀️ ☽ 🔮
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <a 
          href="#trust" 
          onClick={(e) => {
            e.preventDefault();
            const target = document.getElementById('trust');
            if (target) {
              window.scrollTo({
                top: target.offsetTop - 90,
                behavior: 'smooth'
              });
            }
          }}
          className="text-brand-gold/70 hover:text-brand-gold flex flex-col items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest cursor-pointer transition-colors duration-300"
        >
          <span>Explore Guidance</span>
          <span className="animate-bounce">↓</span>
        </a>
      </div>
    </section>
  );
}
