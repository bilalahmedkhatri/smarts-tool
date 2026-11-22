import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canonicalRoutes } from '../lib/site-routes.ts';
import { CALCULATOR_CLUSTERS } from '../components/RelatedCalculators.tsx';

const validPaths = new Set(canonicalRoutes.map((r) => r.path));

test('Internal Links: All routes configured in CALCULATOR_CLUSTERS exist in canonicalRoutes', () => {
  for (const [sourcePath, links] of Object.entries(CALCULATOR_CLUSTERS)) {
    assert.ok(validPaths.has(sourcePath), `Source path ${sourcePath} is not in canonicalRoutes`);
    assert.ok(links.length >= 2, `Source path ${sourcePath} should have at least 2 related calculators`);

    for (const link of links) {
      assert.ok(
        validPaths.has(link.href),
        `Link target ${link.href} from ${sourcePath} is not in canonicalRoutes`
      );
      assert.notEqual(
        link.href,
        sourcePath,
        `Self-linking detected: ${sourcePath} links to itself`
      );
      assert.ok(link.title.trim().length > 0, `Link title must not be empty on ${sourcePath}`);
      assert.ok(
        link.description.trim().length > 0,
        `Link description must not be empty on ${sourcePath}`
      );
    }

    // Check for duplicate links within same page
    const targetHrefs = links.map((l) => l.href);
    assert.equal(
      new Set(targetHrefs).size,
      targetHrefs.length,
      `Duplicate links found on ${sourcePath}`
    );
  }
});

test('Internal Links: Semantic cluster relevance and bidirectional reciprocity', () => {
  // Test mortgage and refinance reciprocity
  const mortgageLinks = CALCULATOR_CLUSTERS['/loans/mortgage-calculator'].map((l) => l.href);
  assert.ok(mortgageLinks.includes('/loans/refinance-calculator'));
  const refinanceLinks = CALCULATOR_CLUSTERS['/loans/refinance-calculator'].map((l) => l.href);
  assert.ok(refinanceLinks.includes('/loans/mortgage-calculator'));

  // Test card payoff and balance transfer reciprocity
  const cardPayoffLinks = CALCULATOR_CLUSTERS['/credit/credit-card-payoff-calculator'].map((l) => l.href);
  assert.ok(cardPayoffLinks.includes('/credit/balance-transfer-calculator'));
  const balanceTransferLinks = CALCULATOR_CLUSTERS['/credit/balance-transfer-calculator'].map((l) => l.href);
  assert.ok(balanceTransferLinks.includes('/credit/credit-card-payoff-calculator'));

  // Test 401k and retirement reciprocity
  const retirementLinks = CALCULATOR_CLUSTERS['/investing/retirement-calculator'].map((l) => l.href);
  assert.ok(retirementLinks.includes('/investing/401k-calculator'));
  const four01kLinks = CALCULATOR_CLUSTERS['/investing/401k-calculator'].map((l) => l.href);
  assert.ok(four01kLinks.includes('/investing/retirement-calculator'));

  // Test tax calculators reciprocity
  const incomeTaxLinks = CALCULATOR_CLUSTERS['/tax/income-tax-calculator'].map((l) => l.href);
  assert.ok(incomeTaxLinks.includes('/tax/paycheck-calculator'));
  const paycheckLinks = CALCULATOR_CLUSTERS['/tax/paycheck-calculator'].map((l) => l.href);
  assert.ok(paycheckLinks.includes('/tax/income-tax-calculator'));
});
