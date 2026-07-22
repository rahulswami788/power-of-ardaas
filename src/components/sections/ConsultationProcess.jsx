import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';

export default function ConsultationProcess() {
  const steps = [
    {
      step: '1',
      title: 'Initiate Contact',
      desc: 'Submit your query on our secure site form, call directly, or text our WhatsApp line at +91 62844 50055.'
    },
    {
      step: '2',
      title: 'Share Birth Details',
      desc: 'Provide your name, date, exact time, and city of birth. If unavailable, share a photo of your face/palm.'
    },
    {
      step: '3',
      title: 'Detailed Reading',
      desc: 'Bibi Ranjit Kaur studies your Kundli (chart) to identify planetary blockages (dashas) and Vastu energy blocks.'
    },
    {
      step: '4',
      title: 'Remedy Consultation',
      desc: 'Have a pre-scheduled detailed consultation call to discuss insights, simple remedies, and custom Ardaas prayers.'
    },
    {
      step: '5',
      title: 'Active Follow-up',
      desc: 'Connect with us to evaluate energetic improvements over 21-41 days. We adjust protection shields (Kavach) as needed.'
    }
  ];

  return (
    <section 
      id="process" 
      className="py-24 bg-brand-purple-dark text-brand-cream relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading 
          eyebrow="5-STEP SYSTEM" 
          title="The Consultation Pathway" 
          subtitle="Clear steps to bring your life back into alignment. Clean, structured, and entirely confidential."
          isDark={true}
        />

        {/* Step path layout */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((st, idx) => (
            <motion.div
              key={st.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              {/* Step Circle indicator */}
              <div className="w-16 h-16 rounded-full border-2 border-brand-gold flex items-center justify-center font-serif text-3xl font-bold text-brand-gold bg-brand-purple-dark/80 relative mb-6">
                {st.step}
                {/* Progress connector line (desktop only) */}
                {idx < 4 && (
                  <div className="hidden md:block absolute right-[-100%] top-1/2 -translate-y-1/2 w-[180%] h-[2px] bg-brand-gold/30 z-[-1]"></div>
                )}
              </div>

              {/* Explicitly dark cards for dark section layout */}
              <div 
                className="bg-brand-purple/70 dark:bg-brand-purple-dark/40 border border-brand-gold/30 rounded-card p-6 flex-grow flex flex-col justify-start w-full"
              >
                <h3 className="font-serif font-bold text-lg text-brand-gold mb-2">
                  {st.title}
                </h3>
                <p className="text-xs text-brand-cream/90 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
