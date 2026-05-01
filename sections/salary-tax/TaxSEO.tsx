import React from 'react';
import taxContentData from '@/lib/data/tax-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

export default function TaxSEO() {
  return <GenericSEO content={taxContentData as SEOContent} />;
}
