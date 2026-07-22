import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';
import Button from '../common/Button';
import { servicesData } from '../../data/servicesData';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.05 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section 
      id="services" 
      className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream relative overflow-hidden"
    >
      {/* Background pattern container */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="mandala" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#26134D" strokeWidth="0.5" />
            <path d="M50,10 L50,90 M10,50 L90,50" stroke="#26134D" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#mandala)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading 
          eyebrow="18 SPIRITUAL REMEDIES" 
          title="Divine Astrology & Consultation Services" 
          subtitle="Explore highly customized Vedic alignments and prayer programs compiled to bring peace and direction into your life."
        />

        {/* Bento Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {servicesData.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              className={`${service.bentoSpan} cursor-pointer`}
              onClick={() => setSelectedService(service)}
            >
              <GlassCard 
                hoverEffect={service.hoverEffect} 
                className="h-full flex flex-col justify-between group !p-6"
              >
                {/* Card Header */}
                <div>
                  {/* Card Image Container */}
                  {service.image && (
                    <div 
                      style={{ backgroundImage: `url(${service.image})` }}
                      className="relative w-full h-[400px] md:h-100 rounded-xl mb-5 border border-brand-gold/15 group-hover:border-brand-gold/35 bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02]"
                    >
                      {/* Floating icon badge */}
                      <span className="absolute bottom-2 left-2 text-2xl bg-[#0e0621]/80 backdrop-blur-md p-1.5 rounded-lg border border-brand-gold/20 select-none">
                        {service.icon}
                      </span>
                      {/* Learn More indicator */}
                      <span className="absolute top-2 right-2 text-[10px] font-bold text-brand-orange bg-[#0e0621]/85 backdrop-blur-md px-2 py-1 rounded-md border border-brand-gold/20 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none">
                        Learn More →
                      </span>
                    </div>
                  )}

                  <h3 className="font-serif font-bold text-xl md:text-2xl text-[#26134D] dark:text-brand-cream mb-1.5 group-hover:text-brand-orange transition-colors duration-300">
                    {service.name}
                  </h3>

                  {service.punjabiLine && (
                    <span className="text-brand-orange dark:text-brand-gold font-semibold text-xs md:text-[13px] leading-relaxed mb-3 block italic">
                      {service.punjabiLine}
                    </span>
                  )}

                  <p className="text-gray-700 dark:text-brand-cream-dark/95 text-xs md:text-sm leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Footer link */}
                <div className="mt-8 flex justify-between items-center text-xs font-semibold uppercase tracking-widest text-brand-purple/75 dark:text-brand-cream-dark/85 border-t border-brand-gold/15 pt-4">
                  <span className="font-bold text-brand-purple dark:text-brand-gold group-hover:text-brand-orange">Consult Now</span>
                  <span className="text-brand-gold">💬</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Service Detail Modal overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-purple-dark/80 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream max-w-2xl w-full rounded-card border border-brand-gold/30 shadow-2xl overflow-hidden relative animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Banner Image at top of Modal */}
              {selectedService.image && (
                <div 
                  style={{ backgroundImage: `url(${selectedService.image})` }}
                  className="w-full h-48 sm:h-56 relative bg-cover bg-center border-b border-brand-gold/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-cream dark:from-brand-purple-dark via-transparent to-black/25"></div>
                </div>
              )}

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none"></div>

              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-[#0e0621]/70 hover:bg-brand-gold text-brand-cream hover:text-[#0e0621] w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors duration-300 focus:outline-none z-10"
              >
                ✕
              </button>

              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-4xl bg-brand-gold/10 p-3 rounded-xl border border-brand-gold/30">
                    {selectedService.icon}
                  </span>
                  <div>
                    <h3 className="font-serif font-bold text-2xl md:text-3xl text-brand-purple dark:text-brand-gold leading-tight">
                      {selectedService.name}
                    </h3>
                    {selectedService.punjabiLine && (
                      <p className="text-brand-orange dark:text-brand-gold font-semibold text-xs md:text-sm mt-1 mb-1 leading-relaxed italic">
                        {selectedService.punjabiLine}
                      </p>
                    )}
                    <span className="text-[10px] text-gray-500 dark:text-brand-cream-dark/70 uppercase tracking-widest font-bold block mt-1">Astrology Consultation</span>
                  </div>
                </div>

              <div className="h-[1px] bg-brand-gold/25 w-full"></div>

              <div className="space-y-4">
                <p className="text-gray-800 dark:text-brand-cream-dark leading-relaxed text-sm md:text-base">
                  {selectedService.longDescription}
                </p>

                {/* Key Benefits */}
                {selectedService.benefits && (
                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-sm text-brand-purple dark:text-brand-gold uppercase tracking-wider">Key Alignments Covered</h4>
                    <ul className="space-y-1.5 text-xs text-gray-700 dark:text-brand-cream-dark/90">
                      {selectedService.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <span className="text-brand-gold font-bold">✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-end">
                <Button 
                  variant="glass" 
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto border border-brand-gold/20"
                >
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto"
                >
                  Book Remedy Call
                </Button>
              </div>
            </div>
          </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
