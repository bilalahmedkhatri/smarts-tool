import investingContent from '../data/investing-content.json';
import type { SEOContent } from '../../components/common/GenericSEO';

export const retirementProjectionSEO: SEOContent = {
  ...investingContent,
  seo: { ...investingContent.seo, metaTitle: 'Retirement & Investment Growth Calculators 2026–2027', metaDescription: 'Explore hypothetical retirement account growth and general contribution limits for 2026 and 2027.' },
  educationalSections: investingContent.educationalSections.map(section => section._id === 'SEC_02'
    ? { ...section, title: 'Roth IRA and 401(k) tax treatment', content: 'Traditional and Roth accounts have different contribution and withdrawal rules. Qualified Roth distributions can be tax-free; nonqualified distributions may incur taxes or penalties. This projection does not determine eligibility or tax liability.' }
    : section),
  faqs: investingContent.faqs.map(faq => faq._id === 'FAQ_05'
    ? { ...faq, answer: 'Roth contributions are after-tax and qualified distributions may be tax-free. Traditional IRA contributions may be deductible and withdrawals are generally taxable. Eligibility and individual circumstances matter.' }
    : faq._id === 'FAQ_06'
      ? { ...faq, answer: 'Regular Roth IRA contributions generally can be withdrawn without tax or penalty. Qualified earnings withdrawals require the five-tax-year rule and an eligible event such as age 59½; conversion and nonqualified withdrawal rules differ.' }
      : faq),
};
