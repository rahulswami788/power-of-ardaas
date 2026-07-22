import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section 
      id="about" 
      className="py-24 bg-brand-cream dark:bg-brand-purple-dark relative overflow-hidden text-gray-900 dark:text-brand-cream"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Narrative content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <SectionHeading 
            eyebrow="BIOGRAPHY & LEGACY" 
            title="The Guiding Light — Bibi Ranjit Kaur" 
            align="left"
            className="mb-2"
          />
          
          <div className="text-brand-orange font-bold text-base md:text-lg border-l-2 border-brand-orange pl-3 py-1 mb-6 italic">
            "ਸੱਚੇ ਮਨ ਨਾਲ ਕੀਤੀ ਅਰਦਾਸ ਅਤੇ ਸਹੀ ਗ੍ਰਹਿ ਉਪਾਅ ਹਰ ਮੁਸ਼ਕਿਲ ਨੂੰ ਆਸਾਨ ਕਰ ਦਿੰਦੇ ਹਨ।"
          </div>
          
          <div className="space-y-4 text-gray-800 dark:text-brand-cream-dark leading-relaxed text-base md:text-lg">
            <p>
              Born and nurtured in a family with deep spiritual values in Punjab, <strong>Bibi Ranjit Kaur</strong> realised her connection to cosmic energies and intuitive healing at a young age. She has spent the past 45 years studying the ancient Vedic scriptures and planetary configurations.
            </p>
            <p>
              Instead of treating astrology as a commercialized tool, Bibi Ji handles every chart as a map of a soul's karma. She combines precise predictions with the <strong>power of dedicated Ardaas</strong> (deeply focused spiritual prayers) to dissolve negative planetary blockages.
            </p>
            <p>
              Under her guidance, thousands of people facing love problems, business failures, family rifts, and unexplained negative influences have recovered their direction and happiness.
            </p>
            <p className="text-brand-purple dark:text-brand-gold font-semibold italic text-sm md:text-base mt-2">
              ਬੀਬੀ ਜੀ ਦੇ 45 ਸਾਲਾਂ ਦੇ ਤਜ਼ਰਬੇ ਅਤੇ ਰੂਹਾਨੀ ਸ਼ਕਤੀ ਸਦਕਾ ਅਨੇਕਾਂ ਲੋਕ ਆਪਣਾ ਜੀਵਨ ਖੁਸ਼ਹਾਲ ਬਣਾ ਚੁੱਕੇ ਹਨ।
            </p>
          </div>

          {/* Mission/Vision badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            <GlassCard hoverEffect="none" className="!p-4 bg-brand-cream-dark/20 dark:bg-brand-purple/40">
              <span className="text-xl">🌟</span>
              <h4 className="font-serif font-bold text-base text-brand-purple dark:text-brand-gold mt-2">Our Mission</h4>
              <p className="text-xs text-gray-700 dark:text-brand-cream-dark/90 leading-relaxed mt-1">To offer pure, Sattvik, and authentic spiritual consultation to dissolve obstacles with zero negative side-effects.</p>
            </GlassCard>
            <GlassCard hoverEffect="none" className="!p-4 bg-brand-cream-dark/20 dark:bg-brand-purple/40">
              <span className="text-xl">🕉️</span>
              <h4 className="font-serif font-bold text-base text-brand-purple dark:text-brand-gold mt-2">Our Vision</h4>
              <p className="text-xs text-gray-700 dark:text-brand-cream-dark/90 leading-relaxed mt-1">To combine mathematical astrology with active prayer therapy, making spiritual relief reachable worldwide.</p>
            </GlassCard>
          </div>
        </motion.div>

        {/* Right Side: Achievement collage/badges */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Interactive Certificate Card */}
          <div 
            className="relative group cursor-pointer overflow-hidden rounded-card border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/55 shadow-premium transition-all duration-300 hover:border-brand-gold/60"
            onClick={() => setIsModalOpen(true)}
          >
            {/* Certificate Image Preview */}
            <div className="relative w-full overflow-hidden rounded-t-card bg-brand-purple/10">
              <img 
                src="/Image1.jpeg" 
                alt="Bibi Ranjit Kaur - Diploma in Lal Kitab Certificate" 
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover overlay with magnifying glass */}
              <div className="absolute inset-0 bg-[#0e0621]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-brand-gold text-brand-purple-dark px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  🔍 View Certificate
                </span>
              </div>
            </div>
            {/* Certificate & Registration Info Footer */}
            <div className="p-5 border-t border-brand-gold/15 text-center bg-brand-cream-dark/15 dark:bg-brand-purple/20">
              <h3 className="font-serif font-bold text-base text-brand-purple dark:text-brand-gold">Certified Lal Kitab Astrologer</h3>
              <p className="text-[10px] uppercase tracking-wider text-brand-orange font-bold mt-0.5">Diploma in Lal Kitab</p>
              <div className="h-[1px] bg-brand-gold/15 w-12 my-2 mx-auto"></div>
              <p className="text-[10px] text-gray-700 dark:text-brand-cream-dark/80">MSME Registered Centre: UDYAM-PB-09-0128456</p>
            </div>
          </div>

          {/* Quick statistics chips */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-panel p-3 rounded-card text-center border-brand-gold/25">
              <span className="font-serif font-bold text-xl text-brand-orange">45+</span>
              <p className="text-[9px] uppercase tracking-wider text-gray-700 dark:text-brand-cream-dark/90 mt-0.5">Years Service</p>
            </div>
            <div className="glass-panel p-3 rounded-card text-center border-brand-gold/25">
              <span className="font-serif font-bold text-xl text-brand-orange">15k+</span>
              <p className="text-[9px] uppercase tracking-wider text-gray-700 dark:text-brand-cream-dark/90 mt-0.5">Lives Blessed</p>
            </div>
            <div className="glass-panel p-3 rounded-card text-center border-brand-gold/25">
              <span className="font-serif font-bold text-xl text-brand-orange">100%</span>
              <p className="text-[9px] uppercase tracking-wider text-gray-700 dark:text-brand-cream-dark/90 mt-0.5">Privacy Assured</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal for Certificate */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0e0621]/90 backdrop-blur-sm z-[999] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-lg w-full max-h-[90vh] overflow-hidden rounded-xl border border-brand-gold/30 shadow-2xl bg-[#0e0621]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 bg-[#0e0621]/80 hover:bg-brand-gold text-brand-cream hover:text-[#0e0621] w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors duration-300 focus:outline-none z-10 cursor-pointer"
              >
                ✕
              </button>
              
              {/* Full Image */}
              <div className="overflow-y-auto max-h-[90vh] p-2 flex justify-center items-center">
                <img 
                  src="/Image1.jpeg" 
                  alt="Bibi Ranjit Kaur - Diploma in Lal Kitab Certificate" 
                  className="w-full h-auto max-h-[85vh] object-contain rounded-lg border border-brand-gold/15"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Golden SVG Section Divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-8 fill-brand-cream-dark/30">
          <path d="M0,0 C150,90 350,110 500,60 C650,10 850,20 1000,70 C1150,120 1200,30 1200,30 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
