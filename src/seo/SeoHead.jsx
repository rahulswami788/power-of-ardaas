import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteConfig';
import { faqData } from '../data/faqData';
import { testimonialsData } from '../data/testimonialsData';

export default function SeoHead() {
  const pageTitle = `${siteConfig.businessName} — Premium Astrology & Spiritual Guidance`;
  const pageDescription = `Consult directly with Bibi Ranjit Kaur at ${siteConfig.businessName}. Offering Love Marriage solutions, Black Magic removal, Vastu alignments, and Ardaas prayer services. MSME Registered.`;
  const canonicalUrl = 'https://www.powerofardaas.com/';

  // 1. Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${canonicalUrl}#organization`,
    'name': siteConfig.businessName,
    'url': canonicalUrl,
    'logo': `${canonicalUrl}favicon.png`,
    'sameAs': [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.youtube
    ]
  };

  // 2. Local Business Schema
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${canonicalUrl}#localbusiness`,
    'name': siteConfig.businessName,
    'image': 'https://images.unsplash.com/photo-1602192103300-47e66756152e?auto=format&fit=crop&q=80&w=800',
    'telephone': siteConfig.phone,
    'email': siteConfig.email,
    'url': canonicalUrl,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '2nd Floor, Model Town Market',
      'addressLocality': 'Jalandhar',
      'addressRegion': 'Punjab',
      'postalCode': '144003',
      'addressCountry': 'IN'
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '09:00',
      'closes': '20:00'
    },
    'priceRange': '$$'
  };

  // 3. FAQ Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqData.slice(0, 10).map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  // 4. Reviews/Aggregate Rating Schema
  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': 'Astrology and Spiritual Consultation',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'reviewCount': testimonialsData.length.toString()
    },
    'review': testimonialsData.map((t) => ({
      '@type': 'Review',
      'author': {
        '@type': 'Person',
        'name': t.name
      },
      'reviewRating': {
        '@type': 'Rating',
        'ratingValue': t.rating.toString()
      },
      'reviewBody': t.quote
    }))
  };

  // 5. Speakable Schema (AI Assistant Search Optimization)
  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': siteConfig.businessName,
    'speakable': {
      '@type': 'SpeakableSpecification',
      'xpath': [
        '/html/head/title',
        '/html/head/meta[@name="description"]/@content',
        '//*[@id="hero"]//h1',
        '//*[@id="faq"]//button'
      ]
    }
  };

  return (
    <Helmet>
      {/*  Standard Meta Tags  */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />

      {/*  Open Graph / Facebook  */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteConfig.businessName} />

      {/*  Twitter Cards  */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />

      {/*  Schema injection  */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(reviewSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(speakableSchema)}
      </script>
    </Helmet>
  );
}
