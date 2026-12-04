import { useState } from 'react';
import { useForm } from 'react-hook-form';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';
import Button from '../common/Button';
import { siteConfig } from '../../data/siteConfig';

export default function Contact() {
  const [formStatus, setFormStatus] = useState('idle'); // idle, loading, success, error
  const [honeypot, setHoneypot] = useState('');

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    // Spam check via hidden honeypot field
    if (honeypot) return;

    setFormStatus('loading');
    console.log('Consultation Form Submitted:', data);
    
    try {
      // Short delay to simulate secure form submission
      await new Promise((resolve) => setTimeout(resolve, 800));
      setFormStatus('success');

      // Map service values to clean human-readable names
      const serviceLabels = {
        'love-marriage': 'Love Marriage Problems',
        'relationship': 'Relationship Issues',
        'family-problems': 'Family Disputes',
        'business-problems': 'Business Problems',
        'black-magic': 'Black Magic Removal',
        'negative-energy': 'Negative Energy Removal',
        'other': 'Other Astrological Remedy'
      };
      const serviceName = serviceLabels[data.service] || data.service;

      // Construct formatted message
      const formattedMessage = `Hello Bibi Ranjit Kaur,\n\nI would like to book a consultation on Power Of Ardaas. Here are my details:\n\n✨ *Name*: ${data.name}\n📞 *Phone*: ${data.phone}\n📧 *Email*: ${data.email || 'Not Provided'}\n🔮 *Interested Service*: ${serviceName}\n✍️ *Message*: ${data.message}\n\nThank you!`;

      // Redirect directly to WhatsApp with pre-filled details
      const whatsappNumber = '15068081335';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
      
      window.open(whatsappUrl, '_blank');
      reset();
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 bg-brand-cream dark:bg-brand-purple-dark text-gray-900 dark:text-brand-cream relative overflow-hidden"
    >
      {/* Bottom aurora background Bookend */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh]  pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <SectionHeading 
            eyebrow="BOOK CONSULTATION" 
            title="Start Your Healing Journey" 
            subtitle="Fill out our encrypted contact form. Bibi Ranjit Kaur will personally review your details to schedule a call."
            align="left"
            className="mb-8"
          />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Hidden honeypot field for spam mitigation */}
            <input 
              type="text" 
              value={honeypot} 
              onChange={(e) => setHoneypot(e.target.value)} 
              className="hidden" 
              tabIndex="-1" 
              autoComplete="off" 
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-brand-purple dark:text-brand-gold uppercase tracking-wider mb-2">Name *</label>
                <input 
                  type="text" 
                  {...register('name', { required: 'Name is required' })}
                  placeholder="Your full name"
                  disabled={formStatus === 'loading' || formStatus === 'success'}
                  className="w-full px-4 py-3.5 rounded-xl border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/50 text-text-charcoal dark:text-brand-cream focus:outline-none focus:border-brand-gold text-sm transition-all duration-300"
                />
                {errors.name && <p className="text-xs text-brand-orange mt-1">✕ {errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-brand-purple dark:text-brand-gold uppercase tracking-wider mb-2">Phone *</label>
                <input 
                  type="tel" 
                  {...register('phone', { 
                    required: 'Phone is required',
                    pattern: {
                      value: /^[6789]\d{9}$/,
                      message: 'Enter a valid 10-digit Indian mobile number'
                    }
                  })}
                  placeholder="10-digit phone number"
                  disabled={formStatus === 'loading' || formStatus === 'success'}
                  className="w-full px-4 py-3.5 rounded-xl border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/50 text-text-charcoal dark:text-brand-cream focus:outline-none focus:border-brand-gold text-sm transition-all duration-300"
                />
                {errors.phone && <p className="text-xs text-brand-orange mt-1">✕ {errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-brand-purple dark:text-brand-gold uppercase tracking-wider mb-2">Email</label>
                <input 
                  type="email" 
                  {...register('email', { 
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  placeholder="Your email address (optional)"
                  disabled={formStatus === 'loading' || formStatus === 'success'}
                  className="w-full px-4 py-3.5 rounded-xl border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/50 text-text-charcoal dark:text-brand-cream focus:outline-none focus:border-brand-gold text-sm transition-all duration-300"
                />
                {errors.email && <p className="text-xs text-brand-orange mt-1">✕ {errors.email.message}</p>}
              </div>

              {/* Service interested in */}
              <div>
                <label className="block text-xs font-bold text-brand-purple dark:text-brand-gold uppercase tracking-wider mb-2">Interested Service *</label>
                <select 
                  {...register('service', { required: 'Please select a service' })}
                  disabled={formStatus === 'loading' || formStatus === 'success'}
                  className="w-full px-4 py-3.5 rounded-xl border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/50 text-text-charcoal dark:text-brand-cream focus:outline-none focus:border-brand-gold text-sm transition-all duration-300"
                >
                  <option value="">Select a service...</option>
                  <option value="love-marriage">Love Marriage Problems</option>
                  <option value="relationship">Relationship Issues</option>
                  <option value="family-problems">Family Disputes</option>
                  <option value="business-problems">Business Problems</option>
                  <option value="black-magic">Black Magic Removal</option>
                  <option value="negative-energy">Negative Energy Removal</option>
                  <option value="other">Other Astrological Remedy</option>
                </select>
                {errors.service && <p className="text-xs text-brand-orange mt-1">✕ {errors.service.message}</p>}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-bold text-brand-purple dark:text-brand-gold uppercase tracking-wider mb-2">Your Message *</label>
              <textarea 
                rows="4"
                {...register('message', { required: 'Message is required' })}
                placeholder="Briefly describe your concerns..."
                disabled={formStatus === 'loading' || formStatus === 'success'}
                className="w-full px-4 py-3.5 rounded-xl border border-brand-gold/30 bg-brand-cream/50 dark:bg-brand-purple-dark/50 text-text-charcoal dark:text-brand-cream focus:outline-none focus:border-brand-gold text-sm transition-all duration-300 resize-none"
              ></textarea>
              {errors.message && <p className="text-xs text-brand-orange mt-1">✕ {errors.message.message}</p>}
            </div>

            {/* Submit actions */}
            <div className="pt-2">
              <Button 
                type="submit"
                variant="primary"
                disabled={formStatus === 'loading' || formStatus === 'success'}
                className="w-full "
              >
                {formStatus === 'loading' ? 'Securing Connection...' : formStatus === 'success' ? '✓ Booked Successfully' : 'Submit Consultation Request '}
              </Button>
            </div>

            {/* Global Feedback States */}
            {formStatus === 'success' && (
              <div className="p-4 rounded-xl border border-brand-green/30 bg-brand-green/10 text-brand-green text-sm font-semibold flex items-center gap-2">
                ✓ Your details have been submitted securely. Bibi Ranjit Kaur will connect with you shortly.
              </div>
            )}
            {formStatus === 'error' && (
              <div className="p-4 rounded-xl border border-[#ff4d4d]/30 bg-[#ff4d4d]/10 text-[#ff4d4d] text-sm font-semibold flex items-center gap-2">
                ✕ Submit failed. Please check network and try again.
              </div>
            )}
          </form>
        </div>

        {/* Right Side: Contact info, Google map placeholder inside organic frame */}
        <div className="lg:col-span-5 space-y-6">
          {/* Timings and support card */}
          <GlassCard hoverEffect="none" className="!p-6 bg-brand-cream-dark/20 dark:bg-brand-purple/40 border-brand-gold/25">
            <h4 className="font-serif font-bold text-lg text-brand-purple dark:text-brand-gold mb-4">Office Details & Timing</h4>
            <ul className="space-y-3.5 text-sm text-gray-800 dark:text-brand-cream-dark">
              <li className="flex gap-2">
                <span className="text-brand-gold">⏰</span>
                <span>{siteConfig.timings}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold">📍</span>
                <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">{siteConfig.address}</a>
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold">🔒</span>
                <span>100% encrypted, private calls only.</span>
              </li>
            </ul>
          </GlassCard>

          {/* Mock Google Map inside Organic gold outline shape */}
       
        </div>
      </div>
    </section>
  );
}
