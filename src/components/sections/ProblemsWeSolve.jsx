import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';

export default function ProblemsWeSolve() {
  const problems = [
    'Parents opposing marriage',
    'Repeated Visa rejections',
    'Stagnant business sales',
    'Sudden marital arguments',
    'Black magic signs',
    'Toxicity at workplace',
    'Delayed marriage matches',
    'Lack of child focus',
    'Debt traps & unpaid loans',
    'Evil eye (Nazar) fears',
    'Chronic anxiety & stress',
    'Stuck property conflicts',
    'Partnership disputes',
    'Weak concentration'
  ];

  return (
    <section 
      id="problems" 
      className="py-20 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream border-t border-brand-gold/15 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <SectionHeading 
          eyebrow="EMOTIONAL ALIGNMENT" 
          title="Common Stresses We Dissolve" 
          subtitle="Do you recognize any of these issues in your life? You are not alone. These cosmic blockages can be cleared."
        />

        {/* Interactive Chip tag cloud */}
        <div className="flex flex-wrap justify-center gap-3.5 max-w-4xl mx-auto">
          {problems.map((prob, idx) => (
            <motion.div
              key={prob}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, borderColor: '#D97706', color: '#D97706' }}
              className="px-5 py-3 rounded-full border border-brand-gold/30 bg-brand-cream-dark/30 dark:bg-brand-purple/40 text-gray-800 dark:text-brand-cream-dark text-xs md:text-sm font-bold cursor-pointer shadow-sm select-none transition-all duration-300 hover:shadow-md"
            >
              ⚠️ {prob}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
