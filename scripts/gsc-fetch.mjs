// GSC API Test + Live 404 Coverage Fetch
// Usage: node --env-file=.env.local scripts/gsc-fetch.mjs

import { google } from 'googleapis';
import { readFileSync, writeFileSync } from 'fs';

const KEY_FILE = 'C:\\Users\\Bilal\\.gemini\\config\\credentials\\gsc-service-account.json';
const SITE_URL  = 'sc-domain:e-sahulat.com';
const SITE_URL2 = 'https://www.e-sahulat.com/';

async function getAuth() {
  const keyData = JSON.parse(readFileSync(KEY_FILE, 'utf8'));
  const auth = new google.auth.JWT({
    email: keyData.client_email,
    key: keyData.private_key,
    scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
  });
  await auth.authorize();
  return auth;
}

async function listSites(sc) {
  const res = await sc.sites.list();
  return res.data.siteEntry || [];
}

async function getIndexCoverage(sc, siteUrl) {
  const today = new Date();
  const end = today.toISOString().split('T')[0];
  const start = new Date(today - 28 * 86400000).toISOString().split('T')[0];

  const res = await sc.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate: start,
      endDate: end,
      dimensions: ['page'],
      rowLimit: 50,
      dataState: 'all',
    },
  });
  return res.data.rows || [];
}

async function getUrlInspection(sc, siteUrl, inspectUrl) {
  const res = await sc.urlInspection.index.inspect({
    requestBody: {
      inspectionUrl: inspectUrl,
      siteUrl,
    },
  });
  return res.data;
}

async function main() {
  try {
    const auth = await getAuth();
    const sc = google.searchconsole({ version: 'v1', auth });

    // 1. List all verified sites
    console.log('\n=== VERIFIED SITES ===');
    const sites = await listSites(sc);
    if (sites.length === 0) {
      console.log('No sites found — service account may not have GSC property access yet.');
      console.log('Ask the property owner to add: antigravity-search-seo@gen-lang-client-0819520413.iam.gserviceaccount.com');
      process.exit(0);
    }
    sites.forEach(s => console.log(`  ${s.permissionLevel}: ${s.siteUrl}`));

    // 2. Determine which site URL to use
    const verifiedUrl = sites.find(s => s.siteUrl.includes('e-sahulat'))?.siteUrl || SITE_URL2;
    console.log(`\nUsing site: ${verifiedUrl}`);

    // 3. Fetch search analytics (top pages)
    console.log('\n=== SEARCH ANALYTICS (last 28 days, top 50 pages) ===');
    const rows = await getIndexCoverage(sc, verifiedUrl);
    rows.slice(0, 10).forEach(r => {
      console.log(`  clicks:${r.clicks} impr:${r.impressions} pos:${r.position?.toFixed(1)} | ${r.keys?.[0]}`);
    });

    // 4. Spot-check the two critical blog 404s
    const urlsToInspect = [
      'https://www.e-sahulat.com/en/blog/how-to-calculate-mortgage-payments',
      'https://www.e-sahulat.com/en/blog/50-30-20-budgeting-rule-guide',
      'https://www.e-sahulat.com/contact-us',
    ];

    console.log('\n=== URL INSPECTION (live index status) ===');
    for (const url of urlsToInspect) {
      try {
        const result = await getUrlInspection(sc, verifiedUrl, url);
        const verdict = result.inspectionResult?.indexStatusResult;
        console.log(`\n  URL: ${url}`);
        console.log(`  Verdict: ${verdict?.verdict}`);
        console.log(`  Coverage State: ${verdict?.coverageState}`);
        console.log(`  Crawled As: ${verdict?.crawledAs}`);
        console.log(`  Last Crawl: ${verdict?.lastCrawlTime}`);
        console.log(`  Robots.txt Allowed: ${verdict?.robotsTxtState}`);
      } catch (e) {
        console.log(`  ${url} → inspection error: ${e.message}`);
      }
    }

    // 5. Write raw output to file
    const output = { sites, rows };
    writeFileSync('gsc/gsc-live-data.json', JSON.stringify(output, null, 2));
    console.log('\n✅ Raw data saved to gsc/gsc-live-data.json');

  } catch (err) {
    console.error('GSC API Error:', err.message);
    if (err.message.includes('invalid_grant') || err.message.includes('unauthorized')) {
      console.error('\n⚠ Service account key is valid but may not have GSC property access.');
      console.error('Ask the GSC property owner to add the service account email as a user.');
    }
  }
}

main();
