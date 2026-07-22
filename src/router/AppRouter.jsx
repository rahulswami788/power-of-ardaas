import { Routes, Route, Navigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FloatingActions from '../components/layout/FloatingActions';
import SeoHead from '../seo/SeoHead';
import { useTheme } from '../context/ThemeContext';

// Main Landing Page Assembly
import Hero from '../components/sections/Hero';
import TrustStrip from '../components/sections/TrustStrip';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import ConsultationProcess from '../components/sections/ConsultationProcess';
import ProblemsWeSolve from '../components/sections/ProblemsWeSolve';
import SuccessStories from '../components/sections/SuccessStories';
import Contact from '../components/sections/Contact';
import PrivacyPolicy from '../components/pages/PrivacyPolicy';
import TermsOfUse from '../components/pages/TermsOfUse';

// Vue Widgets wrappers
import VueWidgetWrapper from '../vue-widgets/vueMount';
import TestimonialsWidget from '../vue-widgets/TestimonialsWidget/TestimonialsWidget.vue';
import StatisticsWidget from '../vue-widgets/StatisticsWidget/StatisticsWidget.vue';
import FaqWidget from '../vue-widgets/FaqWidget/FaqWidget.vue';

// Import data lists for Vue widgets
import { testimonialsData } from '../data/testimonialsData';
import { faqData } from '../data/faqData';

function LandingPage() {
  const { theme } = useTheme();

  return (
    <>
      <SeoHead />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <WhyChooseUs />
        <ConsultationProcess />
        <ProblemsWeSolve />
        <SuccessStories />
        
        {/* Vue Testimonials Widget */}
        <section id="testimonials" className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream border-t border-brand-gold/15 text-center">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="block text-xs font-bold text-brand-orange uppercase tracking-[0.25em] mb-3">TESTIMONIALS</span>
            <h2 className="font-serif font-bold text-3xl md:text-5xl text-brand-purple dark:text-brand-cream">Trusted Global Voices</h2>
            <div className="h-[2px] bg-brand-gold w-20 my-4 mx-auto"></div>
            <p className="text-gray-700 dark:text-brand-cream-dark text-base">Read how simple remedies and dedicated spiritual prayers resolved critical blocks for our clients.</p>
          </div>
          <VueWidgetWrapper 
            component={TestimonialsWidget} 
            props={{ testimonialsData: testimonialsData, theme: theme }} 
          />
        </section>

        {/* Vue Statistics Widget */}
        <section id="stats" className="py-16 bg-brand-purple-dark text-brand-cream">
          <VueWidgetWrapper component={StatisticsWidget} props={{ theme: theme }} />
        </section>


        {/* Vue FAQ Widget */}
        <section id="faq" className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream border-t border-brand-gold/15">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="block text-xs font-bold text-brand-orange uppercase tracking-[0.25em] mb-3">QUESTIONS ANSWERED</span>
            <h2 className="font-serif font-bold text-3xl md:text-5xl text-brand-purple dark:text-brand-cream">Frequently Asked Questions</h2>
            <div className="h-[2px] bg-brand-gold w-20 my-4 mx-auto"></div>
            <p className="text-gray-700 dark:text-brand-cream-dark text-base">Your spiritual and astrological queries answered clearly. Reach out for specific doubts.</p>
          </div>
          <VueWidgetWrapper 
            component={FaqWidget} 
            props={{ faqData: faqData, theme: theme }} 
          />
        </section>

        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-brand-purple-dark text-brand-cream flex flex-col justify-center items-center p-6 text-center">
      <h1 className="font-serif font-bold text-6xl text-brand-gold mb-4">404</h1>
      <h2 className="font-serif text-2xl mb-6">Page Not Found</h2>
      <p className="text-brand-cream/70 max-w-[40ch] mb-8 leading-relaxed">
        The spiritual coordinates you are trying to reach do not exist. Return to the main sanctuary.
      </p>
      <a 
        href="/"
        className="px-8 py-3.5 rounded-full bg-gradient-cta text-brand-purple-dark font-bold text-sm tracking-wider uppercase shadow-premium hover:brightness-105 transition-all duration-300"
      >
        Return Home
      </a>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-use" element={<TermsOfUse />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
