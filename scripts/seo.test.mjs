import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { setTimeout as delay } from 'node:timers/promises';
import { after, before, test } from 'node:test';

const require = createRequire(import.meta.url);
const origin = process.env.SEO_TEST_BASE_URL || 'http://127.0.0.1:3101';
const canonicalOrigin = 'https://www.e-sahulat.com';
const pages = new Map();
let urls;
let server;
let serverOutput = '';

const request = (path, options = {}) => fetch(new URL(path, origin), {
  signal: AbortSignal.timeout(15000),
  ...options,
});
const canonical = (html) => html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];

before(async () => {
  // Set SEO_TEST_BASE_URL to check an existing deployment without starting a server.
  if (!process.env.SEO_TEST_BASE_URL) {
    const port = new URL(origin).port;
    server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-p', port, '-H', '127.0.0.1'], {
      cwd: process.cwd(), windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
    });
    server.stdout.on('data', (chunk) => { serverOutput += chunk; });
    server.stderr.on('data', (chunk) => { serverOutput += chunk; });
    for (let attempt = 0; attempt < 120; attempt++) {
      if (server.exitCode !== null) throw new Error(serverOutput);
      try {
        if ((await request('/robots.txt')).ok) break;
      } catch { /* Wait for next start to listen. */ }
      if (attempt === 119) throw new Error(`Server did not start: ${serverOutput}`);
      await delay(250);
    }
  }
  const response = await request('/sitemap.xml');
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.ok(!xml.includes('<lastmod>'), 'Do not manufacture modification dates');
  urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
}, { timeout: 60000 });

after(() => { server?.kill(); });

test('legacy aliases preserve query parameters and reach the correct canonical page', async () => {
  const aliases = {
    '/salary-tax': '/tax/income-tax-calculator',
    '/loans/student-loan-forgiveness-calculator': '/loans/student-loan-forgiveness',
    '/privacy-policy': '/privacy',
    '/terms-and-conditions': '/terms',
    '/student-loan-calculator': '/loans/student-loan-calculator',
    '/bmi': '/health-tools/bmi',
    '/investment': '/investing/compound-interest-calculator',
    '/loan-comparison': '/loans/loan-comparison',
  };
  for (const [source, destination] of Object.entries(aliases)) {
    for (const slash of ['', '/']) {
      let location = `${source}${slash}?audit=seo&value=123`;
      const visited = new Set();
      let done = false;
      for (let hop = 0; hop < 4; hop++) {
        assert.ok(!visited.has(location), `Redirect loop: ${source}`);
        visited.add(location);
        const response = await request(location, { redirect: 'manual' });
        if (response.status === 308 || response.status === 301) {
          location = response.headers.get('location');
          assert.ok(location);
          continue;
        }
        assert.equal(response.status, 200, source);
        const finalUrl = new URL(location, origin);
        assert.equal(finalUrl.pathname, destination);
        assert.equal(finalUrl.searchParams.get('audit'), 'seo');
        assert.equal(finalUrl.searchParams.get('value'), '123');
        assert.equal(canonical(await response.text()), canonicalOrigin + destination);
        done = true;
        break;
      }
      assert.ok(done, `Redirect chain did not complete: ${source}`);
    }
  }
});

test('removed URLs return their intended status and contact matches publication', async () => {
  for (const path of ['/&', '/en/blog/not-a-real-post']) {
    const response = await request(path);
    assert.equal(response.status, 404, path);
    const html = await response.text();
    assert.match(html, /name="robots" content="noindex"/);
    pages.set(path, html);
  }
  for (const path of ['/category/35/', '/category/36/', '/kyc/',
    '/products/men-kurta-13/', '/products/sports-mat/', '/products/home-fryer/', '/products/boys-kurta-7/']) {
    const response = await request(path);
    assert.equal(response.status, 410, path);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
  }
  const contact = await request('/contact-us/');
  const published = urls.includes(canonicalOrigin + '/contact-us');
  assert.equal(contact.status, published ? 200 : 404);
  pages.set('/contact-us/', await contact.text());
});

test('all sitemap URLs return 200 with self-canonicals and no noindex directive', async () => {
  assert.ok(urls.length >= 32);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    assert.equal(new URL(url).origin, canonicalOrigin);
    const path = new URL(url).pathname;
    const response = await request(path, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal(new URL(canonical(html)).href, new URL(url).href, path);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/);
    pages.set(path, html);
  }
});

test('llms.txt advertises published canonical pages and robots.txt lists the sitemap', async () => {
  const response = await request('/llms.txt');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/plain/);
  const text = await response.text();
  const links = [...text.matchAll(/\]\((https:[^)]+)\)/g)].map((match) => match[1]);
  const advertised = new Set(links);
  assert.ok(advertised.has(canonicalOrigin + '/sitemap.xml'));
  assert.ok(advertised.has(canonicalOrigin + '/robots.txt'));
  for (const url of urls) {
    assert.ok(advertised.has(url), `Missing from llms.txt: ${url}`);
  }
  for (const url of advertised) {
    assert.ok(urls.includes(url) || url === canonicalOrigin + '/sitemap.xml' || url === canonicalOrigin + '/robots.txt', `Unpublished URL in llms.txt: ${url}`);
  }
  assert.equal(links.length, advertised.size, 'Duplicate llms.txt links');
  assert.match(text, /\[Salary Tax Calculator 2025–2027\]/);
  assert.ok(!text.includes('/metadata.json'));
  assert.match(await (await request('/robots.txt')).text(), /Sitemap: https:\/\/www\.e-sahulat\.com\/sitemap.xml/);
});

test('rendered navigation and 404 recovery links point directly to existing pages', () => {
  const paths = new Set(urls.map((url) => new URL(url).pathname));
  for (const [page, html] of pages) {
    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"<>]+)"/g)) {
      const url = new URL(match[1].replaceAll('&amp;', '&'), origin + page);
      if (![new URL(origin).origin, canonicalOrigin].includes(url.origin)) continue;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) continue; // Assets and crawl resources.
      assert.ok(paths.has(url.pathname), `${page} links to missing or noncanonical ${url.pathname}`);
    }
  }
});

test('opportunity-cost SEO renders once with valid JSON-LD and no invented dates or images', async () => {
  const html = pages.get('/investing/retirement-opportunity-cost-calculator');
  assert.ok(html);
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]));
  assert.ok(scripts.some((schema) => schema['@type'] === 'SoftwareApplication'));
  const faq = scripts.find((schema) => schema['@type'] === 'FAQPage');
  assert.equal(faq.mainEntity.length, 3);
  const article = scripts.find((schema) => schema['@type'] === 'Article');
  assert.ok(article);
  assert.ok(!article.dateModified && !article.datePublished);
  assert.equal((await request(new URL(article.publisher.logo.url).pathname)).status, 200);
  assert.equal((html.match(/<h4[^>]*>What is a crossover age\?<\/h4>/g) || []).length, 1);
  for (const body of pages.values()) assert.ok(!body.includes('https://www.e-sahulat.com/sample.jpeg'));
});
