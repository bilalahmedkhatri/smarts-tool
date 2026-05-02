import React from 'react';

interface CalculatorSchemaProps {
  name: string;
  description: string;
  url: string;
  category?: string;
}

export default function CalculatorSchema({ name, description, url, category = 'FinanceApplication' }: CalculatorSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "operatingSystem": "All",
    "applicationCategory": category,
    "description": description,
    "url": `https://www.e-sahulat.com${url}`,
    "image": "https://www.e-sahulat.com/sample.jpeg",
    "softwareVersion": "1.0.0",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Real-time calculations",
      "Interactive data visualization",
      "Professional financial reports",
      "No registration required"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
