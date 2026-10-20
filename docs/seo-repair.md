# URL migration repair

## Verified deployment mismatch

Vercel inspection on 20 October 2026 (Asia/Karachi) confirmed:

- `www.e-sahulat.com` serves commit `1a48a1a2b33855b7910b21dfcbc0c49f8480c2dd`.
- The newer `435cf6ee80c7116e522b8bb7a626c362f94d7a66` deployment failed.
- Its CLI build logs identify the same three missing opportunity-cost imports repaired here: `ResponsiveCalculatorLayout`, `CalculatorHeader`, and `GenericSEO`.
- The failed deployment is `dpl_68tnTC7iWBEEDr23mZRCe75nvyzb`. No new production deployment has been performed by this repair.

## Contact publication

The contact page is prepared but intentionally returns a real 404 until the owner supplies verified public contact details.

Set `verifiedContact` in `lib/site-contact.ts` to `{ label, href }` only after verification. Use the actual public email with a `mailto:` href, or a verified HTTPS contact URL. Rebuild and deploy; the page, footer link, sitemap, llms.txt and IndexNow catalog activate together. Do not publish a placeholder contact address or add a form.

The unpublished route is rewritten to the built-in not-found route before rendering. A page-level `notFound()` alone can produce a streamed HTTP 200 under the root loading boundary.

## Checks

1. Run `npx tsc --noEmit --incremental false` and focused ESLint on the changed files.
2. Run `npm run build` (requires access to Google Fonts because of the existing root font configuration).
3. Run `npm run test:seo`. This starts and stops a local production server on port 3101 and checks aliases with query parameters, real 404s, self-canonicals, discovery consistency, rendered links and JSON-LD. It assumes contact publication remains disabled.
4. For an existing preview or production server, set `SEO_TEST_BASE_URL` to its origin and run `npm run test:seo`. Do not point the checks at production until the repair has actually been deployed.
5. Open the opportunity-cost calculator at desktop and 375px width. Verify inputs, drawer, global currency/number formatting and a copied query URL after reload.

The test suite never calls `/api/indexnow`; it must not submit URLs to an external provider during a local HTTP check.

### Local verification completed

- TypeScript and the production build passed after the import and streamed-404 repairs.
- Focused ESLint: 27 changed TypeScript/JavaScript files, zero errors; one existing footer `img` optimization warning.
- All six SEO regression tests passed, including all 33 canonical sitemap URLs, aliases with slash/query variants, retired URLs and the unpublished contact page.
- An isolated mocked invocation of the compiled IndexNow handler produced the same 33 URLs and the `www` host; no provider submission was made.
- Browser checks passed on desktop and a 375px viewport: input edits changed results and URL parameters, reload restored shared values, global EUR/European formatting reached results, and the mobile input drawer worked without horizontal overflow. Test preferences and viewport were reset afterward.
- Local browser logs included analytics-unavailable messages and a chart initialization-size warning; these did not prevent the tested calculator interactions.

## Release acceptance

- Repaired aliases return permanent redirects to the equivalent tool or legal page, then HTTP 200. Share parameters survive. Slash normalization may add one hop.
- Retired product/category/KYC URLs and `/&` retain genuine 404s. They must not redirect to the homepage.
- Sitemap, llms.txt and IndexNow use `lib/site-routes.ts`. Blog links share `lib/blog-posts.ts` with the blog index. No automatic modification dates are emitted.
- The existing calculators' math and shared URL parameter signatures are unchanged.
- After deployment, inspect the domain's Vercel commit/deployment ID, rerun HTTP checks, then use GSC URL Inspection and submit `https://www.e-sahulat.com/sitemap.xml`. Google recrawling and report refresh are external follow-up checks, not established by a passing build.
- Financial-content review of inconsistent tax-year labels and figures remains separate from this routing repair.
