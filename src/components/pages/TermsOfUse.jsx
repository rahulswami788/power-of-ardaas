import { useEffect } from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import FloatingActions from '../layout/FloatingActions';
import SeoHead from '../../seo/SeoHead';
import { siteConfig } from '../../data/siteConfig';

export default function TermsOfUse() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SeoHead 
        title={`Terms of Use - ${siteConfig.businessName}`}
        description={`Terms of Use and terms of service guidelines for ${siteConfig.businessName}.`}
      />
      <Header />
      <main className="min-h-screen pt-32 pb-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-panel p-8 md:p-12 rounded-card border border-brand-gold/20 shadow-premium bg-white/40 dark:bg-[#0e0621]/40 backdrop-blur-md">
            <h1 className="font-serif font-bold text-3xl md:text-5xl text-brand-purple dark:text-brand-gold mb-2">Terms of Use</h1>
            <p className="text-xs text-brand-orange uppercase tracking-widest font-bold mb-8">Effective Date: July 21, 2026</p>
            
            <div className="h-[1px] bg-brand-gold/20 w-full mb-8"></div>
            
            <div className="space-y-6 text-sm leading-relaxed text-gray-700 dark:text-brand-cream-dark">
              <p>
                Welcome to <strong>{siteConfig.businessName}</strong>. By accessing our website or booking our spiritual and astrological services, you agree to comply with and be bound by the following Terms of Use. Please read these terms carefully.
              </p>
              
              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">1. Scope of Services</h2>
              <p>
                <strong>{siteConfig.businessName}</strong> offers astrological consulting, birth chart calculations (Kundli readings), Vastu consultations, and spiritual prayer services (Ardaas). All services are conducted directly by or under the guidance of Bibi Ranjit Kaur.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">2. Spiritual Disclaimer</h2>
              <p>
                Astrology, energy alignment, and prayer services are root-level guides and supportive therapies based on traditional Vedic systems. They represent path alignments and spiritual support:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 font-semibold text-brand-orange">
                <li>Astrological readings and predictions are subject to personal interpretation and individual choices.</li>
                <li>Spiritual guidance should never replace professional medical, legal, financial, or psychiatric advice.</li>
                <li>We make no absolute claims of guaranteed results, as individual outcomes depend on various factors, including personal action (Karma) and divine grace.</li>
              </ul>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">3. Accuracy of Information</h2>
              <p>
                To provide accurate predictions and remedies, you agree to provide complete and accurate details (Name, Date of Birth, Exact Time of Birth, and Place of Birth). Incomplete or incorrect parameters may lead to inaccurate chart computations.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">4. Payment and Cancellation Policy</h2>
              <p>
                Fees for consultations and prayer remedies must be paid in full prior to the session or service commencement.
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Rescheduling:</strong> You may request rescheduling of your consultation call up to 24 hours before the booked slot.</li>
                <li><strong>Refunds:</strong> Since consultations and spiritual prayers involve custom analysis and spiritual time devotion, refunds are generally not provided once a reading or prayer service has been performed.</li>
              </ul>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">5. Intellectual Property</h2>
              <p>
                All content on this website, including logo, text, graphics, design, layouts, and custom spiritual category illustrations, is the intellectual property of <strong>{siteConfig.businessName}</strong> and is protected by copyright laws. You may not copy, reproduce, or reuse any part of this site without prior written permission.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">6. Limitation of Liability</h2>
              <p>
                Under no circumstances shall <strong>{siteConfig.businessName}</strong>, Bibi Ranjit Kaur, or any associates be held liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our website, services, or suggested remedies.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">7. Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws of Punjab, India, without regard to its conflict of law provisions. Any legal disputes arising will be subject to the exclusive jurisdiction of the courts located in Jalandhar, Punjab, India.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">8. Contact Us</h2>
              <p>
                If you have any questions or require clarification regarding these Terms of Use, please contact us at:
              </p>
              <div className="bg-brand-cream-dark/15 dark:bg-[#0e0621]/20 p-5 rounded-xl border border-brand-gold/15 space-y-1 text-xs md:text-sm">
                <p><strong>Email:</strong> {siteConfig.email}</p>
                <p><strong>Phone:</strong> {siteConfig.phone}</p>
                <p><strong>Address:</strong> {siteConfig.address}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
