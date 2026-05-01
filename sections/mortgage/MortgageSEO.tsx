import React from 'react';
import mortgageContentData from '@/lib/data/mortgage-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

export default function MortgageSEO() {
  return <GenericSEO content={mortgageContentData as SEOContent} />;
}
