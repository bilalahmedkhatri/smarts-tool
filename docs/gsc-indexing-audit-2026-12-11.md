# e-sahulat.com indexing audit | 11 December 2026

## Google ke coverage export mein kya badla

11 December ko export ki gayi dono workbooks ka aakhri observation **7 December** hai. “All known pages” mein **37 indexed aur 131 not indexed**, yani 168 mein se 22.0% indexed thay. Is denominator mein purane aur redirect hone wale URLs bhi aa sakte hain.

| Google ka reason | URLs | Validation | Is ka matlab aur agla qadam |
|---|---:|---|---|
| Discovered – currently not indexed | 121 | Passed | Google URL jaanta tha. Is group mein crawl report nahi hua. Neeche diye gaye state-page groups se shuru karein. Validation pass hone se 121 pages indexed sabit nahi hote. |
| Crawled – currently not indexed | 4 | Failed | Google page fetch kar chuka tha. Rendered main content, Google-selected canonical aur milte-julte pages compare karein. |
| Redirect error | 3 | Failed | Is issue ka alag URL export lein. Har original URL ka poora redirect path, destination aur Google ka last crawl compare karein. |
| Page with redirect | 2 | Failed | Agar redirect intended hai aur final canonical page sahi khulta hai, source URL ka index se bahar rehna theek hai. Sitemap aur apne links mein final URL use karein. |
| Not found (404) | 1 | Started | Intended deletion ho to 404/410 theek hai. Agar page ab bhi chahiye to restore karein, ya haqeeqi equivalent par permanent redirect dein. |

**24 November ko sab se bara farq aaya.** 17 November ko 28 indexed aur 18 excluded thay. 24 November ko 34 indexed aur 134 excluded thay. Discovered group isi interval mein 8 se 124 ho gaya. 7 December tak indexed count 37 hua aur discovered count 121 reh gaya. Yani coverage percentage girne ke dauran indexed pages ki tadaad barhi. Data naye URLs ki discovery se mail khata hai. Publication ki exact date is chart se maloom nahi hoti.

121 affected URLs mein **51 state mortgage, 51 state paycheck, 7 blog posts, 7 doosre calculators, 4 contributor URLs aur 1 write-for-us page** thay. Dono state groups akelay discovered queue ka **84.3%** thay. Workbook mein 1970 wali crawl date ko valid Googlebot visit samajhna ghalat hoga.

## State pages par content ka ek tasdeeq-shuda masla

State paycheck template mein 2026 scenarios ke liye single standard deduction **$14,600** aur Social Security wage base **$168,600** hardcode hain. Official 2026 figures **$16,100** aur **$184,500** hain. Deduction ka farq example results ko affect karta hai. Listed examples $150,000 tak hain, is liye wage cap ka farq un chaar rows par apply nahi hota. Graduated-tax states ki example table bhi state tax ke liye ek estimated effective rate use karti hai. Interactive calculator aur example table ko alag verify karein. Yeh financial accuracy ka concrete issue hai. GSC kisi particular formula ko exclusion ki wajah identify nahi karta. [Paycheck template](../app/tax/paycheck-calculator/%5Bstate%5D/page.tsx) · [IRS 2026 figures](https://www.irs.gov/publications/p505) · [SSA wage base](https://www.ssa.gov/OACT/COLA/cbb.html)

Mortgage aur paycheck templates local rates, examples, FAQs aur apne canonical URLs banate hain. Pehle pilot pages ke assumptions, applicable year aur official data sources verify karein. Mortgage example mein local property tax aur insurance ka monthly payment par farq dikhayein. Paycheck example mein filing status, pay frequency aur estimated state withholding wazeh karein. Jahan user ko waqai alag result milta hai wahan state-specific page rakhna munasib hai.


## 11 December ki live website aur Google inspection

Read-only access se domain property, submitted sitemap, search performance aur URL Inspection records dekhe. Live XML mein **161 unique URLs** thay. In mein **161** ne seedha HTTP 200 diya aur **161** par apne URL ka canonical mila (homepage ka trailing slash equivalent maana hai). Kisi fetched sitemap page par robots meta ya X-Robots-Tag mein noindex nahi mila. Public robots.txt sab paths allow karta hai. GSC ne sitemap 10 December ko download kiya, 161 submitted URLs, zero errors aur zero warnings report kiye. [Live sitemap](https://www.e-sahulat.com/sitemap.xml) · [Robots](https://www.e-sahulat.com/robots.txt)

| 11 December ko URL Inspection ka jawab | Poora sitemap | 7 December ke 121 affected URLs |
|---|---:|---:|
| Discovered - currently not indexed | 33 | 31 |
| Submitted and indexed | 43 | 7 |
| URL is unknown to Google | 85 | 83 |

URL Inspection Google ke stored index record ko dikhata hai. Is liye 7 December ko discovered aur 11 December ko “unknown” dikhne se URL ke delete ya deindex hone ka nateeja nahi nikalta. Saat purane affected URLs ab indexed mile, jin mein Arizona mortgage page, chaar contributor pages aur do articles shamil hain. Sitemap aur coverage report ke denominators aur dates alag hain. [Google Page Indexing report](https://support.google.com/webmasters/answer/7440203)

**102 state URLs ka current result:** Mortgage group mein 1 indexed (Arizona), 13 discovered aur 37 unknown. Paycheck group mein 0 indexed, 16 discovered aur 35 unknown. Is waqt indexing ki sab se bari opportunity yehi do groups hain.

**State pages homepage se do links door hain.** Public HTML ke link graph mein tamam 161 sitemap URLs homepage se do clicks ke andar mile. Mortgage aur paycheck parent pages ke HTML mein apne tamam 51 state links thay. Alabama state pages mein page-specific H1 aur apni directory ke links bhi thay. Is liye sirf aur footer links lagana ya sitemap dobara submit karna sab se pehla kaam nahi banta. Arizona mortgage indexed hai, jabke Alabama mortgage discovered hai. Dono template share karte hain. Google ne crawl priority ki exact wajah nahi batayi.

**Rendering ki ek focused jaanch banti hai.** Retirement opportunity-cost page ke fetched HTML mein H1 nahi mila. Auto loan, BMI, card payoff, retirement aur compound interest pages mein bhi yahi observation tha aur ye paanch indexed mile. Opportunity-cost page ka main heading aur explanatory copy JavaScript ke baghair aur Google ke rendered view mein compare karein. Sirf missing H1 se indexing failure establish nahi hota.

**Redirects aur 404.** Current inspection mein student-loan-forgiveness-calculator aur terms-and-conditions aliases par “Page with redirect” mila. Dono ek 308 ke baad sahi destination par 200 dete hain. Malformed path `/&` Google aur live dono mein 404 hai. Retired products aur KYC routes 410 dete hain. Bare HTTPS host homepage par 307 aur bare HTTP host par 308 phir 307 ke baad www homepage 200 mila. Permanent www preference ho to direct permanent host redirect plan karein. Blog alias do 308 hops ke baad /en/blog par pahunchta hai. Ye successful examples export ke teen “Redirect error” URLs ki pehchan nahi karte. Un teen aur chaar crawled exclusions ke URL-level drilldowns supplied files mein maujood nahi thay.

**Search visibility.** 9 November se 6 December tak GSC web page-dimension query ne balance-transfer calculator par 3 impressions aur 0 clicks return kiye. Kam impressions indexed pages ki ginti ka substitute nahi hain.

## Kaam ki tarteeb aur success ki paimaish

1. **51 paycheck pages ka shared example pehle theek karein.** 2026 federal figures ek verified source se lein, estimate assumptions label karein aur ek graduated-tax aur ek no-income-tax state par example ko calculate karke milayein. Phir same template ke baqi states spot-check karein.
2. **Crawl aur page selection alag measure karein.** Arizona mortgage ko indexed comparison rakhein. Alabama aur Texas ki mortgage aur paycheck pages par Google ka last crawl, canonical aur coverage state baseline ke saath record karein. GSC Crawl Stats mein 24 November ke baad host availability, robots fetch aur 5xx trends dekhein. Server logs mein Googlebot access mile to timestamps compare karein. Is audit mein historical host saturation verify nahi hui. [Google crawl troubleshooting](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)
3. **Saat uncertain cases ki exact list nikalein.** GSC Pages mein “Redirect error” aur “Crawled – currently not indexed” ke separate exports lein. Redirects ke original URL se har hop check karein. Crawled pages ka main content, Google-selected canonical aur competing article/calculator intent compare karein. Intentional aliases aur retired URLs par indexing request karne ki zarurat nahi.
4. **Pilot publish hone ke baad usi cohort ko 7, 14 aur 28 din par compare karein.** Kitne unknown/discovered se crawled hue, kitne indexed hue, aur kitnon ka Google canonical apna URL hai? Agar crawl hua magar indexing ruki, tab page value aur overlap par focus karein. Agar crawl hi nahi hua aur host errors bhi hain, pehle availability address karein. General calculator URLs ke liye bulk Google Indexing API supported workflow nahi hai. [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api)

**Scope.** Public HTML fetch, local templates, dono supplied GSC workbooks aur read-only API records use kiye. Timed public requests historical Googlebot availability ya Google ka rendered screenshot reproduce nahi karte. Is audit mein production, code, sitemap submissions aur indexing requests mein koi change nahi kiya.

## URL-wise inspection register

HTTP current public fetch ka status hai. Google state aur last crawl, URL Inspection ke stored records hain. Dash ka matlab field available nahi thi. Map = live XML sitemap, Dec 7 = discovered drilldown. HTTP column mein redirect ke baad ka final status diya hai.

| URL | Map | Dec 7 | HTTP | Google state | Last crawl (UTC) |
|---|---|---|---:|---|---|
| [http://e-sahulat.com/](http://e-sahulat.com/) | - | - | 200 | Page with redirect | 2026-12-06T11:31:23Z |
| [http://www.e-sahulat.com/](http://www.e-sahulat.com/) | - | - | 200 | Page with redirect | 2026-12-10T22:58:18Z |
| [https://e-sahulat.com/](https://e-sahulat.com/) | - | - | 200 | Page with redirect | 2026-12-06T11:31:23Z |
| [/](https://www.e-sahulat.com/) | yes | - | 200 | Submitted and indexed | 2026-12-10T22:58:18Z |
| [/blog](https://www.e-sahulat.com/blog) | - | - | 200 | Submitted and indexed | 2026-11-01T19:15:54Z |
| [/contact-us](https://www.e-sahulat.com/contact-us) | yes | - | 200 | Discovered - currently not indexed | - |
| [/contributors](https://www.e-sahulat.com/contributors) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:18:49Z |
| [/contributors/alexander-john](https://www.e-sahulat.com/contributors/alexander-john) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:22:08Z |
| [/contributors/ania-dmitri](https://www.e-sahulat.com/contributors/ania-dmitri) | yes | - | 200 | Submitted and indexed | 2026-12-09T21:22:10Z |
| [/contributors/ashaaz-ahmed](https://www.e-sahulat.com/contributors/ashaaz-ahmed) | yes | - | 200 | Submitted and indexed | 2026-12-05T10:17:38Z |
| [/contributors/bilal-ahmed](https://www.e-sahulat.com/contributors/bilal-ahmed) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:22:08Z |
| [/contributors/david-chen](https://www.e-sahulat.com/contributors/david-chen) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:23:07Z |
| [/contributors/elena-rostova](https://www.e-sahulat.com/contributors/elena-rostova) | yes | - | 200 | Submitted and indexed | 2026-12-09T21:23:07Z |
| [/credit/balance-transfer-calculator](https://www.e-sahulat.com/credit/balance-transfer-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-23T14:47:17Z |
| [/credit/credit-card-payoff-calculator](https://www.e-sahulat.com/credit/credit-card-payoff-calculator) | yes | - | 200 | Submitted and indexed | 2026-12-07T15:16:02Z |
| [/credit/credit-score-loan-calculator](https://www.e-sahulat.com/credit/credit-score-loan-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-16T05:20:53Z |
| [/credit/credit-utilization-calculator](https://www.e-sahulat.com/credit/credit-utilization-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-16T06:27:26Z |
| [/disclaimer](https://www.e-sahulat.com/disclaimer) | yes | - | 200 | Submitted and indexed | 2026-11-03T01:50:05Z |
| [/en/blog](https://www.e-sahulat.com/en/blog) | yes | - | 200 | Submitted and indexed | 2026-11-25T10:06:12Z |
| [/en/blog/401-k-calculator-how-much-could-your-retirement-savings-grow](https://www.e-sahulat.com/en/blog/401-k-calculator-how-much-could-your-retirement-savings-grow) | yes | - | 200 | Submitted and indexed | 2026-11-25T20:42:55Z |
| [/en/blog/calculate-monthly-mortgage-payments-total-interest-and-full-amortizat](https://www.e-sahulat.com/en/blog/calculate-monthly-mortgage-payments-total-interest-and-full-amortizat) | yes | yes | 200 | URL is unknown to Google | - |
| [/en/blog/can-i-get-a-car-loan-after-bankruptcy](https://www.e-sahulat.com/en/blog/can-i-get-a-car-loan-after-bankruptcy) | yes | - | 200 | Submitted and indexed | 2026-11-25T20:27:53Z |
| [/en/blog/can-i-trade-in-a-car-with-a-loan](https://www.e-sahulat.com/en/blog/can-i-trade-in-a-car-with-a-loan) | yes | - | 200 | Submitted and indexed | 2026-11-25T20:27:52Z |
| [/en/blog/canada-mortgage-calculator-payments-cmhc-insurance-land-transfer](https://www.e-sahulat.com/en/blog/canada-mortgage-calculator-payments-cmhc-insurance-land-transfer) | yes | - | 200 | Submitted and indexed | 2026-11-25T20:33:51Z |
| [/en/blog/how-much-house-can-i-afford-free-mortgage-affordability-calculator](https://www.e-sahulat.com/en/blog/how-much-house-can-i-afford-free-mortgage-affordability-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/en/blog/how-much-interest-does-a-roth-ira-earn-historical-returns-explained](https://www.e-sahulat.com/en/blog/how-much-interest-does-a-roth-ira-earn-historical-returns-explained) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:28:26Z |
| [/en/blog/how-to-calculate-mortgage-payments](https://www.e-sahulat.com/en/blog/how-to-calculate-mortgage-payments) | - | - | 200 | URL is unknown to Google | - |
| [/en/blog/how-to-forecast-business-cash-flow-and-avoid-cash-shortfalls](https://www.e-sahulat.com/en/blog/how-to-forecast-business-cash-flow-and-avoid-cash-shortfalls) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:28:26Z |
| [/en/blog/how-to-get-pre-approved-for-a-home-loan](https://www.e-sahulat.com/en/blog/how-to-get-pre-approved-for-a-home-loan) | yes | - | 200 | Submitted and indexed | 2026-11-25T20:29:56Z |
| [/en/blog/mortgage-calculator-estimate-your-monthly-home-payments](https://www.e-sahulat.com/en/blog/mortgage-calculator-estimate-your-monthly-home-payments) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/en/blog/roth-ira-vs-savings-account-which-is-better-for-your-financial-goals](https://www.e-sahulat.com/en/blog/roth-ira-vs-savings-account-which-is-better-for-your-financial-goals) | yes | yes | 200 | URL is unknown to Google | - |
| [/en/blog/the-power-of-tax-free-growth-what-roth-ira-returns-really-mean](https://www.e-sahulat.com/en/blog/the-power-of-tax-free-growth-what-roth-ira-returns-really-mean) | yes | yes | 200 | URL is unknown to Google | - |
| [/en/blog/top-5-banks-in-canada-compare-the-big-five-and-their-services](https://www.e-sahulat.com/en/blog/top-5-banks-in-canada-compare-the-big-five-and-their-services) | yes | - | 200 | URL is unknown to Google | - |
| [/en/blog/websites-that-accept-guest-posts-in-2026-verified-write-for-us-pages](https://www.e-sahulat.com/en/blog/websites-that-accept-guest-posts-in-2026-verified-write-for-us-pages) | yes | - | 200 | Discovered - currently not indexed | - |
| [/health-tools/bmi](https://www.e-sahulat.com/health-tools/bmi) | yes | - | 200 | Submitted and indexed | 2026-11-19T18:23:55Z |
| [/investing/401k-calculator](https://www.e-sahulat.com/investing/401k-calculator) | yes | - | 200 | Submitted and indexed | 2026-10-25T11:05:01Z |
| [/investing/compound-interest-calculator](https://www.e-sahulat.com/investing/compound-interest-calculator) | yes | - | 200 | Submitted and indexed | 2026-12-06T11:05:40Z |
| [/investing/dividend-calculator](https://www.e-sahulat.com/investing/dividend-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-29T11:49:22Z |
| [/investing/retirement-calculator](https://www.e-sahulat.com/investing/retirement-calculator) | yes | - | 200 | Submitted and indexed | 2026-10-25T13:16:48Z |
| [/investing/retirement-opportunity-cost-calculator](https://www.e-sahulat.com/investing/retirement-opportunity-cost-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/investing/roth-ira-calculator](https://www.e-sahulat.com/investing/roth-ira-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-17T06:36:13Z |
| [/loans/611-credit-score-auto-loan-calculator](https://www.e-sahulat.com/loans/611-credit-score-auto-loan-calculator) | yes | - | 200 | Submitted and indexed | 2026-12-10T16:59:21Z |
| [/loans/auto-loan-calculator](https://www.e-sahulat.com/loans/auto-loan-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-29T09:59:01Z |
| [/loans/debt-consolidation-calculator](https://www.e-sahulat.com/loans/debt-consolidation-calculator) | yes | - | 200 | Submitted and indexed | 2026-12-10T03:12:06Z |
| [/loans/debt-to-income-calculator](https://www.e-sahulat.com/loans/debt-to-income-calculator) | yes | - | 200 | Submitted and indexed | 2026-12-10T05:24:46Z |
| [/loans/fha-loan-calculator](https://www.e-sahulat.com/loans/fha-loan-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/home-equity-loan-calculator](https://www.e-sahulat.com/loans/home-equity-loan-calculator) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/home-improvement-loan-calculator](https://www.e-sahulat.com/loans/home-improvement-loan-calculator) | yes | - | 200 | URL is unknown to Google | - |
| [/loans/home-loan-approval-calculator](https://www.e-sahulat.com/loans/home-loan-approval-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/loan-comparison](https://www.e-sahulat.com/loans/loan-comparison) | yes | - | 200 | Submitted and indexed | 2026-11-17T18:05:19Z |
| [/loans/mortgage-calculator](https://www.e-sahulat.com/loans/mortgage-calculator) | yes | - | 200 | Submitted and indexed | 2026-10-24T22:54:37Z |
| [/loans/mortgage-calculator/alabama](https://www.e-sahulat.com/loans/mortgage-calculator/alabama) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/alaska](https://www.e-sahulat.com/loans/mortgage-calculator/alaska) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/arizona](https://www.e-sahulat.com/loans/mortgage-calculator/arizona) | yes | yes | 200 | Submitted and indexed | 2026-12-09T21:27:09Z |
| [/loans/mortgage-calculator/arkansas](https://www.e-sahulat.com/loans/mortgage-calculator/arkansas) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/california](https://www.e-sahulat.com/loans/mortgage-calculator/california) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/colorado](https://www.e-sahulat.com/loans/mortgage-calculator/colorado) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/connecticut](https://www.e-sahulat.com/loans/mortgage-calculator/connecticut) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/delaware](https://www.e-sahulat.com/loans/mortgage-calculator/delaware) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/district-of-columbia](https://www.e-sahulat.com/loans/mortgage-calculator/district-of-columbia) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/florida](https://www.e-sahulat.com/loans/mortgage-calculator/florida) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/georgia](https://www.e-sahulat.com/loans/mortgage-calculator/georgia) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/hawaii](https://www.e-sahulat.com/loans/mortgage-calculator/hawaii) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/idaho](https://www.e-sahulat.com/loans/mortgage-calculator/idaho) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/illinois](https://www.e-sahulat.com/loans/mortgage-calculator/illinois) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/indiana](https://www.e-sahulat.com/loans/mortgage-calculator/indiana) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/iowa](https://www.e-sahulat.com/loans/mortgage-calculator/iowa) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/kansas](https://www.e-sahulat.com/loans/mortgage-calculator/kansas) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/kentucky](https://www.e-sahulat.com/loans/mortgage-calculator/kentucky) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/louisiana](https://www.e-sahulat.com/loans/mortgage-calculator/louisiana) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/maine](https://www.e-sahulat.com/loans/mortgage-calculator/maine) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/maryland](https://www.e-sahulat.com/loans/mortgage-calculator/maryland) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/massachusetts](https://www.e-sahulat.com/loans/mortgage-calculator/massachusetts) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/michigan](https://www.e-sahulat.com/loans/mortgage-calculator/michigan) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/minnesota](https://www.e-sahulat.com/loans/mortgage-calculator/minnesota) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/mississippi](https://www.e-sahulat.com/loans/mortgage-calculator/mississippi) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/missouri](https://www.e-sahulat.com/loans/mortgage-calculator/missouri) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/montana](https://www.e-sahulat.com/loans/mortgage-calculator/montana) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/nebraska](https://www.e-sahulat.com/loans/mortgage-calculator/nebraska) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/nevada](https://www.e-sahulat.com/loans/mortgage-calculator/nevada) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/new-hampshire](https://www.e-sahulat.com/loans/mortgage-calculator/new-hampshire) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/new-jersey](https://www.e-sahulat.com/loans/mortgage-calculator/new-jersey) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/new-mexico](https://www.e-sahulat.com/loans/mortgage-calculator/new-mexico) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/new-york](https://www.e-sahulat.com/loans/mortgage-calculator/new-york) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/north-carolina](https://www.e-sahulat.com/loans/mortgage-calculator/north-carolina) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/north-dakota](https://www.e-sahulat.com/loans/mortgage-calculator/north-dakota) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/ohio](https://www.e-sahulat.com/loans/mortgage-calculator/ohio) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/oklahoma](https://www.e-sahulat.com/loans/mortgage-calculator/oklahoma) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/oregon](https://www.e-sahulat.com/loans/mortgage-calculator/oregon) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/pennsylvania](https://www.e-sahulat.com/loans/mortgage-calculator/pennsylvania) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/rhode-island](https://www.e-sahulat.com/loans/mortgage-calculator/rhode-island) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/south-carolina](https://www.e-sahulat.com/loans/mortgage-calculator/south-carolina) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/south-dakota](https://www.e-sahulat.com/loans/mortgage-calculator/south-dakota) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/tennessee](https://www.e-sahulat.com/loans/mortgage-calculator/tennessee) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/texas](https://www.e-sahulat.com/loans/mortgage-calculator/texas) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/utah](https://www.e-sahulat.com/loans/mortgage-calculator/utah) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/vermont](https://www.e-sahulat.com/loans/mortgage-calculator/vermont) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/virginia](https://www.e-sahulat.com/loans/mortgage-calculator/virginia) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/washington](https://www.e-sahulat.com/loans/mortgage-calculator/washington) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/west-virginia](https://www.e-sahulat.com/loans/mortgage-calculator/west-virginia) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/mortgage-calculator/wisconsin](https://www.e-sahulat.com/loans/mortgage-calculator/wisconsin) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/loans/mortgage-calculator/wyoming](https://www.e-sahulat.com/loans/mortgage-calculator/wyoming) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/personal-loan-calculator](https://www.e-sahulat.com/loans/personal-loan-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/refinance-calculator](https://www.e-sahulat.com/loans/refinance-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-16T12:36:11Z |
| [/loans/student-loan-calculator](https://www.e-sahulat.com/loans/student-loan-calculator) | yes | - | 200 | Submitted and indexed | 2026-10-24T19:19:03Z |
| [/loans/student-loan-forgiveness](https://www.e-sahulat.com/loans/student-loan-forgiveness) | yes | - | 200 | Submitted and indexed | 2026-12-10T21:58:59Z |
| [/loans/student-loan-refinance](https://www.e-sahulat.com/loans/student-loan-refinance) | yes | - | 200 | Submitted and indexed | 2026-11-19T01:45:17Z |
| [/loans/usda-loan-calculator](https://www.e-sahulat.com/loans/usda-loan-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/loans/va-loan-calculator](https://www.e-sahulat.com/loans/va-loan-calculator) | yes | yes | 200 | URL is unknown to Google | - |
| [/privacy](https://www.e-sahulat.com/privacy) | yes | - | 200 | Submitted and indexed | 2026-11-16T18:01:47Z |
| [/tax/capital-gains-tax-calculator](https://www.e-sahulat.com/tax/capital-gains-tax-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-26T11:15:14Z |
| [/tax/income-tax-calculator](https://www.e-sahulat.com/tax/income-tax-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-19T15:14:36Z |
| [/tax/paycheck-calculator](https://www.e-sahulat.com/tax/paycheck-calculator) | yes | - | 200 | Submitted and indexed | 2026-11-17T00:48:54Z |
| [/tax/paycheck-calculator/alabama](https://www.e-sahulat.com/tax/paycheck-calculator/alabama) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/alaska](https://www.e-sahulat.com/tax/paycheck-calculator/alaska) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/arizona](https://www.e-sahulat.com/tax/paycheck-calculator/arizona) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/arkansas](https://www.e-sahulat.com/tax/paycheck-calculator/arkansas) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/california](https://www.e-sahulat.com/tax/paycheck-calculator/california) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/colorado](https://www.e-sahulat.com/tax/paycheck-calculator/colorado) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/connecticut](https://www.e-sahulat.com/tax/paycheck-calculator/connecticut) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/delaware](https://www.e-sahulat.com/tax/paycheck-calculator/delaware) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/district-of-columbia](https://www.e-sahulat.com/tax/paycheck-calculator/district-of-columbia) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/florida](https://www.e-sahulat.com/tax/paycheck-calculator/florida) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/georgia](https://www.e-sahulat.com/tax/paycheck-calculator/georgia) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/hawaii](https://www.e-sahulat.com/tax/paycheck-calculator/hawaii) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/idaho](https://www.e-sahulat.com/tax/paycheck-calculator/idaho) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/illinois](https://www.e-sahulat.com/tax/paycheck-calculator/illinois) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/indiana](https://www.e-sahulat.com/tax/paycheck-calculator/indiana) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/iowa](https://www.e-sahulat.com/tax/paycheck-calculator/iowa) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/kansas](https://www.e-sahulat.com/tax/paycheck-calculator/kansas) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/kentucky](https://www.e-sahulat.com/tax/paycheck-calculator/kentucky) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/louisiana](https://www.e-sahulat.com/tax/paycheck-calculator/louisiana) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/maine](https://www.e-sahulat.com/tax/paycheck-calculator/maine) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/maryland](https://www.e-sahulat.com/tax/paycheck-calculator/maryland) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/massachusetts](https://www.e-sahulat.com/tax/paycheck-calculator/massachusetts) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/michigan](https://www.e-sahulat.com/tax/paycheck-calculator/michigan) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/minnesota](https://www.e-sahulat.com/tax/paycheck-calculator/minnesota) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/mississippi](https://www.e-sahulat.com/tax/paycheck-calculator/mississippi) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/missouri](https://www.e-sahulat.com/tax/paycheck-calculator/missouri) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/montana](https://www.e-sahulat.com/tax/paycheck-calculator/montana) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/nebraska](https://www.e-sahulat.com/tax/paycheck-calculator/nebraska) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/nevada](https://www.e-sahulat.com/tax/paycheck-calculator/nevada) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/new-hampshire](https://www.e-sahulat.com/tax/paycheck-calculator/new-hampshire) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/new-jersey](https://www.e-sahulat.com/tax/paycheck-calculator/new-jersey) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/new-mexico](https://www.e-sahulat.com/tax/paycheck-calculator/new-mexico) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/new-york](https://www.e-sahulat.com/tax/paycheck-calculator/new-york) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/north-carolina](https://www.e-sahulat.com/tax/paycheck-calculator/north-carolina) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/north-dakota](https://www.e-sahulat.com/tax/paycheck-calculator/north-dakota) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/ohio](https://www.e-sahulat.com/tax/paycheck-calculator/ohio) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/oklahoma](https://www.e-sahulat.com/tax/paycheck-calculator/oklahoma) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/oregon](https://www.e-sahulat.com/tax/paycheck-calculator/oregon) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/pennsylvania](https://www.e-sahulat.com/tax/paycheck-calculator/pennsylvania) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/rhode-island](https://www.e-sahulat.com/tax/paycheck-calculator/rhode-island) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/south-carolina](https://www.e-sahulat.com/tax/paycheck-calculator/south-carolina) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/south-dakota](https://www.e-sahulat.com/tax/paycheck-calculator/south-dakota) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/tennessee](https://www.e-sahulat.com/tax/paycheck-calculator/tennessee) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/texas](https://www.e-sahulat.com/tax/paycheck-calculator/texas) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/utah](https://www.e-sahulat.com/tax/paycheck-calculator/utah) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/vermont](https://www.e-sahulat.com/tax/paycheck-calculator/vermont) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/virginia](https://www.e-sahulat.com/tax/paycheck-calculator/virginia) | yes | yes | 200 | Discovered - currently not indexed | - |
| [/tax/paycheck-calculator/washington](https://www.e-sahulat.com/tax/paycheck-calculator/washington) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/west-virginia](https://www.e-sahulat.com/tax/paycheck-calculator/west-virginia) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/wisconsin](https://www.e-sahulat.com/tax/paycheck-calculator/wisconsin) | yes | yes | 200 | URL is unknown to Google | - |
| [/tax/paycheck-calculator/wyoming](https://www.e-sahulat.com/tax/paycheck-calculator/wyoming) | yes | yes | 200 | URL is unknown to Google | - |
| [/terms](https://www.e-sahulat.com/terms) | yes | - | 200 | Submitted and indexed | 2026-12-10T22:31:42Z |
| [/write-for-us](https://www.e-sahulat.com/write-for-us) | yes | yes | 200 | URL is unknown to Google | - |
| [/en/blog?page=2](https://www.e-sahulat.com/en/blog?page=2) | - | - | 200 | URL is unknown to Google | - |

### Legacy routes aur redirect tests

| Original URL | HTTP chain | Destination | Google state |
|---|---|---|---|
| https://e-sahulat.com/robots.txt | 307 > 200 | https://www.e-sahulat.com/robots.txt | URL is unknown to Google |
| https://www.e-sahulat.com/& | 404 | https://www.e-sahulat.com/& | Not found (404) |
| https://www.e-sahulat.com/401k-calculator | 308 > 200 | https://www.e-sahulat.com/investing/401k-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/auto-loan-calculator | 308 > 200 | https://www.e-sahulat.com/loans/auto-loan-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/balance-transfer-calculator | 308 > 200 | https://www.e-sahulat.com/credit/balance-transfer-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/bmi | 308 > 200 | https://www.e-sahulat.com/health-tools/bmi | URL is unknown to Google |
| https://www.e-sahulat.com/capital-gains-tax-calculator | 308 > 200 | https://www.e-sahulat.com/tax/capital-gains-tax-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/compound-interest-calculator | 308 > 200 | https://www.e-sahulat.com/investing/compound-interest-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/contact-us | 200 | https://www.e-sahulat.com/contact-us | Discovered - currently not indexed |
| https://www.e-sahulat.com/credit-card-payoff-calculator | 308 > 200 | https://www.e-sahulat.com/credit/credit-card-payoff-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/credit-utilization-calculator | 308 > 200 | https://www.e-sahulat.com/credit/credit-utilization-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/debt-consolidation-calculator | 308 > 200 | https://www.e-sahulat.com/loans/debt-consolidation-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/dividend-calculator | 308 > 200 | https://www.e-sahulat.com/investing/dividend-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/en/blog/how-to-calculate-mortgage-payments | 308 > 200 | https://www.e-sahulat.com/en/blog/mortgage-calculator-estimate-your-monthly-home-payments | URL is unknown to Google |
| https://www.e-sahulat.com/income-tax-calculator | 308 > 200 | https://www.e-sahulat.com/tax/income-tax-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/investment | 308 > 200 | https://www.e-sahulat.com/investing/compound-interest-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/kyc | 410 | https://www.e-sahulat.com/kyc | URL is unknown to Google |
| https://www.e-sahulat.com/loan-comparison | 308 > 200 | https://www.e-sahulat.com/loans/loan-comparison | URL is unknown to Google |
| https://www.e-sahulat.com/loans/student-loan-forgiveness-calculator | 308 > 200 | https://www.e-sahulat.com/loans/student-loan-forgiveness | Page with redirect |
| https://www.e-sahulat.com/mortgage-calculator | 308 > 200 | https://www.e-sahulat.com/loans/mortgage-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/paycheck-calculator | 308 > 200 | https://www.e-sahulat.com/tax/paycheck-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/personal-loan-calculator | 308 > 200 | https://www.e-sahulat.com/loans/personal-loan-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/privacy-policy | 308 > 200 | https://www.e-sahulat.com/privacy | URL is unknown to Google |
| https://www.e-sahulat.com/products | 410 | https://www.e-sahulat.com/products | URL is unknown to Google |
| https://www.e-sahulat.com/refinance-calculator | 308 > 200 | https://www.e-sahulat.com/loans/refinance-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/retirement-calculator | 308 > 200 | https://www.e-sahulat.com/investing/retirement-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/roth-ira-calculator | 308 > 200 | https://www.e-sahulat.com/investing/roth-ira-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/salary-tax | 308 > 200 | https://www.e-sahulat.com/tax/income-tax-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/student-loan-calculator | 308 > 200 | https://www.e-sahulat.com/loans/student-loan-calculator | URL is unknown to Google |
| https://www.e-sahulat.com/terms-and-conditions | 308 > 200 | https://www.e-sahulat.com/terms | Page with redirect |
