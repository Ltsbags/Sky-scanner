export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SkyScanner',
    alternateName: 'SkyScanner Travel Metasearch',
    url: 'https://skyscanner.com',
    logo: 'https://skyscanner.com/logo.png',
    description: 'Smart Travel Starts Here - AI-powered travel metasearch for flights, hotels, and vacation deals.',
    sameAs: [
      'https://twitter.com/skyscanner',
      'https://facebook.com/skyscanner',
      'https://instagram.com/skyscanner',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-800-555-SKYS',
      contactType: 'customer service',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Spanish', 'French', 'Japanese'],
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SkyScanner',
    url: 'https://skyscanner.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://skyscanner.com/flights?from={from}&to={to}',
      },
      'query-input': 'required name=from,to',
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  authorName: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'SkyScanner',
      logo: {
        '@type': 'ImageObject',
        url: 'https://skyscanner.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
