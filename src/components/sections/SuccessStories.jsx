import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';

export default function SuccessStories() {
  const stories = [
    {
      id: 1,
      title: 'Family Reconciled & Love Marriage Blessed',
      category: 'Marriage',
      narrative: 'Sarbjit and his partner faced severe caste opposition. After a structured Ardaas prayer cycle and Venus remedies, his family self-initiated marriage talks. They married happily in Amritsar.',
      icon: '💍'
    },
    {
      id: 2,
      title: 'Stagnant Export House Double Turnover',
      category: 'Business',
      narrative: 'A textile boutique in Delhi was on the verge of bankruptcy. Vastu corrections to the entrance and Mercury activation remedies shifted energy flow. Debt cleared, sales doubled.',
      icon: '📈'
    },
    {
      id: 3,
      title: 'Stalled Canada PR Cleared in 45 Days',
      category: 'Foreign Settlement',
      narrative: 'Gurpreet’s permanent residency file was stuck in background security reviews for two years. Aligning Rahu and the 9th house cleared the blockage. Visa was granted within weeks.',
      icon: '✈️'
    }
  ];

  return (
    <section 
      id="success-stories" 
      className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading 
          eyebrow="JOURNEY DIARIES" 
          title="Recent Success Stories" 
          subtitle="Real client case summaries showing how astrological remedies combined with prayer resolved critical challenges."
        />

        {/* Timeline vertical layout */}
        <div className="relative border-l-2 border-brand-gold/30 max-w-4xl mx-auto pl-8 md:pl-12 space-y-12">
          {stories.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline node point */}
              <span className="absolute left-[-41px] md:left-[-57px] top-4 w-6 h-6 rounded-full border-2 border-brand-gold bg-brand-cream dark:bg-brand-purple-dark text-xs flex items-center justify-center font-bold text-brand-purple dark:text-brand-gold">
                ★
              </span>

              <GlassCard 
                hoverEffect="lift"
                className="!p-6 bg-brand-cream/40 dark:bg-brand-purple/40 border-brand-gold/25"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <span className="text-2xl">{story.icon}</span>
                  <div>
                    <h3 className="font-serif font-bold text-lg md:text-xl text-brand-purple dark:text-brand-gold">
                      {story.title}
                    </h3>
                    <span className="text-[10px] text-brand-orange uppercase font-bold tracking-widest">
                      {story.category}
                    </span>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-gray-750 dark:text-brand-cream-dark leading-relaxed">
                  {story.narrative}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
