import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';

export default function WhyChooseUs() {
  const points = [
    {
      num: '01',
      title: 'Direct Personal Access',
      desc: 'No middle managers or automated readings. You talk directly with Bibi Ranjit Kaur, receiving her undivided energy.'
    },
    {
      num: '02',
      title: 'Complete Absolute Privacy',
      desc: 'All charts, details of family friction, and remedies are guarded with 100% confidentiality shields.'
    },
    {
      num: '03',
      title: 'Sattvik & Safe Remedies',
      desc: 'We strictly offer harm-free, pure prayers (Ardaas), Vastu guidance, and gemstone suggestions. No negative reactions.'
    },
    {
      num: '04',
      title: '45+ Years Verified Legacy',
      desc: 'Over 45 years of dedicated spiritual service and astrological calculations backed by registration certificates.'
    }
  ];

  return (
    <section 
      id="why-us" 
      className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading 
          eyebrow="WHY CHOOSE US" 
          title="Authentic Spiritual Alignment" 
          subtitle="Discover how we combine scientific birth-chart calculations with dedicated prayers to deliver authentic life remedies."
        />

        {/* Differentiators grid/timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {points.map((pt, idx) => (
            <motion.div
              key={pt.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Connecting line for timeline effect (visible on desktop) */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-[50px] right-[-20px] w-8 h-[2px] bg-brand-gold/30 z-0"></div>
              )}

              <GlassCard 
                hoverEffect="lift"
                className="h-full flex flex-col justify-between !p-6 bg-brand-cream/40 dark:bg-brand-purple/40 border-brand-gold/15 hover:border-brand-gold/45 z-10 relative"
              >
                <div>
                  <span className="font-serif font-bold text-5xl md:text-6xl text-brand-gold/55 block mb-4">
                    {pt.num}
                  </span>
                  <h3 className="font-serif font-bold text-lg md:text-xl text-brand-purple dark:text-brand-gold mb-2">
                    {pt.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-750 dark:text-brand-cream-dark leading-relaxed">
                    {pt.desc}
                  </p>
                </div>

                {/* Small accent dot */}
                <div className="w-2.5 h-2.5 rounded-full bg-brand-gold mt-6"></div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
