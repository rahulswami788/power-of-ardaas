import { motion } from 'framer-motion';

export default function TrustStrip() {
  const trustItems = [
    { label: 'Rating', val: '4.9 ★★★★★', desc: 'Google Reviews' },
    { label: 'Experience', val: '25+ Years', desc: 'Active Legacy' },
    { label: 'Assisted', val: '15,000+ Clients', desc: 'Worldwide' },
    { label: 'Response', val: 'Under 30 Min.', desc: 'Average Delay' },
    { label: 'Security', val: '100% Confidential', desc: 'Total Privacy' },
    { label: 'Credibility', val: 'Govt Registered', desc: 'MSME Certified' }
  ];

  return (
    <section 
      id="trust" 
      className="bg-brand-cream dark:bg-brand-purple-dark border-y border-brand-gold/30 py-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-center items-center">
          {trustItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-3.5 rounded-xl border-brand-gold/15 flex flex-col items-center justify-center text-center hover:border-brand-gold/45 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-[10px] uppercase font-bold text-brand-orange tracking-widest mb-1">{item.label}</span>
              <span className="font-serif font-bold text-sm md:text-base text-brand-purple dark:text-brand-gold">{item.val}</span>
              <span className="text-[10px] text-gray-600 dark:text-brand-cream-dark/80 mt-0.5">{item.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
