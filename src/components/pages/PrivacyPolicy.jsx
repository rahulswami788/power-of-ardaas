import { useEffect } from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import FloatingActions from '../layout/FloatingActions';
import SeoHead from '../../seo/SeoHead';
import { siteConfig } from '../../data/siteConfig';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SeoHead 
        title={`Privacy Policy - ${siteConfig.businessName}`}
        description={`Privacy Policy and data protection terms for ${siteConfig.businessName}.`}
      />
      <Header />
      <main className="min-h-screen pt-32 pb-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass-panel p-8 md:p-12 rounded-card border border-brand-gold/20 shadow-premium bg-white/40 dark:bg-[#0e0621]/40 backdrop-blur-md">
            <h1 className="font-serif font-bold text-3xl md:text-5xl text-brand-purple dark:text-brand-gold mb-2">Privacy Policy</h1>
            <p className="text-xs text-brand-orange uppercase tracking-widest font-bold mb-8">Effective Date: July 21, 2026</p>
            
            <div className="h-[1px] bg-brand-gold/20 w-full mb-8"></div>
            
            <div className="space-y-6 text-sm leading-relaxed text-gray-700 dark:text-brand-cream-dark">
              <p>
                At <strong>{siteConfig.businessName}</strong>, we are committed to protecting your privacy. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website or use our spiritual and astrological consulting services.
              </p>
              
              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">1. Information We Collect</h2>
              <p>
                We may collect personal information that you voluntarily provide to us when you book a consultation, subscribe to our newsletter, or contact us. This information may include:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Personal details (Name, Date of Birth, Time of Birth, Place of Birth) which are critical for accurate astrological birth chart (Kundli) analysis.</li>
                <li>Contact information (Email address, Phone number).</li>
                <li>Payment details (collected securely through third-party processors).</li>
                <li>Any personal details or life situations you choose to share during consultations.</li>
              </ul>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Generate and analyze your birth chart (Kundli) for consultations.</li>
                <li>Provide, operate, and maintain our services.</li>
                <li>Process transactions and send related details, including booking confirmations.</li>
                <li>Send you monthly newsletters, astrological transits updates, and promotional materials (only if you opt-in).</li>
                <li>Respond to your comments, questions, and provide customer support.</li>
              </ul>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">3. Confidentiality and Security</h2>
              <p>
                Spiritual guidance is a sacred relationship. We guarantee <strong>100% security and privacy</strong>. Your birth details, family background, and personal queries shared during consultations are held in absolute confidence and will never be shared, rented, or sold to third parties.
              </p>
              <p>
                We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">4. Cookies and Tracking Technologies</h2>
              <p>
                We may use cookies and similar tracking technologies to track activity on our website and hold certain information to enhance your browsing experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">5. Third-Party Links</h2>
              <p>
                Our website may contain links to other websites (such as social media profiles or payment gateways). If you click on a third-party link, you will be directed to that site. We strongly advise you to review the Privacy Policy of every site you visit.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">6. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top of this policy.
              </p>

              <h2 className="font-serif font-bold text-xl md:text-2xl text-brand-purple dark:text-brand-gold pt-4">7. Contact Us</h2>
              <p>
                If you have any questions or concerns about this Privacy Policy, please contact us at:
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
