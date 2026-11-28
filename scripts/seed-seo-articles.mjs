import postgres from 'postgres';
import { validateDocument } from '../lib/blog/document.ts';

const connection = process.env.BLOG_DATABASE_URL;
if (!connection) {
  console.error('Missing BLOG_DATABASE_URL');
  process.exit(1);
}

const sql = postgres(connection, { ssl: 'verify-full', max: 2 });

// Helpers for TipTap document construction
function p(...parts) {
  return {
    type: 'paragraph',
    content: parts.map(part => {
      if (typeof part === 'string') return { type: 'text', text: part };
      const marks = [];
      if (part.bold) marks.push({ type: 'bold' });
      if (part.italic) marks.push({ type: 'italic' });
      if (part.href) marks.push({ type: 'link', attrs: { href: part.href } });
      return { type: 'text', text: part.text, ...(marks.length ? { marks } : {}) };
    })
  };
}

function h(level, text) {
  return {
    type: 'heading',
    attrs: { level },
    content: [{ type: 'text', text }]
  };
}

function ul(items) {
  return {
    type: 'bulletList',
    content: items.map(text => ({
      type: 'listItem',
      content: [typeof text === 'string' ? p(text) : text]
    }))
  };
}

function ol(items) {
  return {
    type: 'orderedList',
    content: items.map(text => ({
      type: 'listItem',
      content: [typeof text === 'string' ? p(text) : text]
    }))
  };
}

function blockquote(text) {
  return {
    type: 'blockquote',
    content: [p(text)]
  };
}

function table(headers, rows) {
  return {
    type: 'table',
    content: [
      {
        type: 'tableRow',
        content: headers.map(header => ({
          type: 'tableHeader',
          attrs: { colspan: 1, rowspan: 1 },
          content: [p({ text: header, bold: true })]
        }))
      },
      ...rows.map(row => ({
        type: 'tableRow',
        content: row.map(cell => ({
          type: 'tableCell',
          attrs: { colspan: 1, rowspan: 1 },
          content: [p(cell)]
        }))
      }))
    ]
  };
}

// -------------------------------------------------------------
// ARTICLE 1: How to Get Pre-Approved for a Home Loan
// -------------------------------------------------------------
const article1Doc = {
  type: 'doc',
  content: [
    p(
      'Navigating the path to homeownership requires more than browsing listings. In 2026, sellers and real estate agents expect buyers to have verified purchasing power before submitting an offer. Learning ',
      { text: 'how to get pre approved for a home loan', bold: true },
      ' is the critical first step that separates casual shoppers from serious buyers. More importantly, understanding what happens once your application moves from initial review to ',
      { text: 'conditional loan approval', bold: true },
      ' and final sign-off gives you the confidence to negotiate from strength.'
    ),
    h(2, 'What Is Home Loan Pre-Approval?'),
    p(
      'A ',
      { text: 'home loan pre approval', bold: true },
      ' is an official, conditional commitment from a licensed mortgage lender stating the exact loan amount, interest rate, and loan program you qualify for based on a thorough review of your financial records. Unlike a basic prequalification—which relies entirely on self-reported estimates—a formal pre-approval involves a hard credit check and documentation verification.'
    ),
    table(
      ['Stage', 'Credit Check', 'Document Verification', 'Seller Weight'],
      [
        ['Prequalification', 'Soft pull or self-reported', 'None (Self-reported)', 'Low / Informational'],
        ['Pre-Approval', 'Hard credit pull', 'W-2s, 1099s, Bank Statements', 'High / Offer-Ready'],
        ['Conditional Approval', 'Full Underwriter Review', 'Appraisal & Title pending', 'Very High / Loan In Underwriting'],
        ['Clear-to-Close', 'Final verification', 'All conditions satisfied', '100% / Ready to Fund']
      ]
    ),
    h(2, 'Step-by-Step: How to Get Pre Approved for a Home Loan'),
    ol([
      'Check Your Credit Profile: Request your credit reports from Equifax, Experian, and TransUnion. Aim for a minimum credit score of 620 for conventional loans or 580 for FHA loans (or 500 with a 10% down payment).',
      'Calculate Your Debt-to-Income (DTI) Ratio: Lenders generally follow the 28/36 rule, capping housing costs at 28% of gross monthly income and total recurring debts at 36% to 43% (up to 50% for special automated underwriting systems).',
      'Gather Required Documentation: Prepare 2 years of W-2 statements and federal tax returns, 2 months of full bank statements, recent pay stubs covering 30 days, proof of funds for down payment and closing costs, and photo identification.',
      'Shop and Compare Multiple Lenders: Apply with 2 to 3 lenders within a 14-day shopping window. Under FICO scoring models, multiple mortgage credit inquiries within a 14 to 45-day window count as a single inquiry.',
      'Receive Your Loan Estimate & Pre-Approval Letter: Carefully review your Loan Estimate (LE), which outlines estimated monthly principal, interest, taxes, and insurance (PITI), along with itemized closing costs.'
    ]),
    blockquote(
      'Pro Tip: You can test your purchase limits in real-time with our interactive Home Loan Approval Calculator and Mortgage Calculator before submitting paperwork to lenders.'
    ),
    p(
      'Use our ',
      { text: 'Home Loan Approval Calculator', bold: true, href: '/loans/home-loan-approval-calculator' },
      ' to benchmark your qualifying loan amount based on your credit score tier and monthly income, or estimate full monthly PITI costs with the ',
      { text: 'Mortgage Calculator', bold: true, href: '/loans/mortgage-calculator' },
      '.'
    ),
    h(2, 'What Happens After Underwriter Approved Loan?'),
    p(
      'One of the most frequent questions borrowers ask during the escrow process is: ',
      { text: 'what happens after underwriter approved loan', bold: true },
      '? When an underwriter reviews your file, they rarely issue an unconditional final approval immediately. Instead, they grant a ',
      { text: 'conditional loan approval', bold: true },
      ', also known as "Approved with Conditions."'
    ),
    p(
      'Understanding the timeline between underwriting approval and closing helps prevent delays:'
    ),
    ul([
      'Prior-to-Docs (PTD) Conditions: These are stipulations that must be satisfied before closing documents can be drawn. Examples include an updated bank statement showing recent earnest money deposit clearance, explanation letters for recent large deposits, or updated paystubs.',
      'Property Appraisal and Title Search: The lender assigns an independent appraiser to confirm the home’s fair market value meets or exceeds the purchase price. Simultaneously, a title company performs a municipal lien search and title examination.',
      'Prior-to-Funding (PTF) Conditions: Final checks performed 24 to 48 hours before closing, including a verbal Verification of Employment (VOE) and a "soft" credit refresh to confirm you haven\'t opened new debts or financed new purchases.',
      'Closing Disclosure (CD) Issuance: Federal TRID rules require lenders to provide your Closing Disclosure at least 3 business days before closing, giving you time to review final cash-to-close figures against your initial Loan Estimate.',
      'Clear-to-Close (CTC): Once all conditions are cleared, the underwriter signs off on the Clear-to-Close. Funds are wired to escrow, closing papers are signed, and deed ownership transfers.'
    ]),
    h(2, 'Critical Rules to Protect Your Conditional Loan Approval'),
    p(
      'A conditional loan approval can be revoked at any point up to the moment loan proceeds fund. Follow these ironclad rules while in underwriting:'
    ),
    ul([
      'Do not apply for new credit cards, personal loans, or auto loans.',
      'Do not make large cash deposits into bank accounts without an auditable paper trail (gift letters, bill of sale).',
      'Do not change jobs, switch from W-2 to 1099 contractor status, or quit your employment.',
      'Do not make major luxury purchases that reduce your liquid cash reserves below lender post-closing reserve requirements.'
    ]),
    h(2, 'Frequently Asked Questions (FAQ)'),
    p({ text: 'How long does a home loan pre approval letter stay valid?', bold: true }),
    p('Most pre-approval letters remain valid for 60 to 90 days. Because credit reports and financial documents age, lenders require updated bank statements and a refreshed credit pull if your search extends past 90 days.'),
    p({ text: 'Can a lender deny a loan after issuing pre-approval?', bold: true }),
    p('Yes. Pre-approval is contingent upon property appraisal, title clearance, and unchanged borrower credit and employment status. Any material change in your debt-to-income ratio or job status can cause an underwriter to reject the file.'),
    p({ text: 'What is the difference between conditional approval and clear-to-close?', bold: true }),
    p('Conditional approval means the lender will fund the loan provided you furnish specific outstanding documents (PTD conditions). Clear-to-close means all underwriting conditions have been satisfied, and loan documents are ready for final signing.')
  ]
};

// -------------------------------------------------------------
// ARTICLE 2: Can I Get a Car Loan After Bankruptcy or 500 Credit Score
// -------------------------------------------------------------
const article2Doc = {
  type: 'doc',
  content: [
    p(
      'Experiencing financial hardship, filing for bankruptcy, or having a low credit score can make securing transportation feel overwhelming. Borrowers frequently ask: ',
      { text: 'can i get a car loan after bankruptcy', bold: true },
      ', and ',
      { text: 'can you get a car loan with 500 credit score', bold: true },
      '? The short answer is yes. However, interest rates, lender qualifications, and down payment mandates vary dramatically depending on the type of bankruptcy and your credit profile.'
    ),
    h(2, 'Can I Get a Car Loan After Bankruptcy? (Chapter 7 vs. Chapter 13)'),
    p(
      'Qualifying for vehicle financing depends primarily on whether you filed Chapter 7 liquidation or Chapter 13 wage earner reorganization, and whether your case is active or discharged:'
    ),
    ul([
      'Can you get a car loan while in chapter 7? Yes, but it requires strategic timing. While in active Chapter 7 (before discharge), any new debt must be formally authorized by your bankruptcy trustee or the court via a Motion to Incur Debt. Most subprime lenders prefer waiting until after your 341 Meeting of Creditors or until final discharge (typically 3 to 4 months after filing).',
      'Can you get a car loan after filing bankruptcy? Absolutely. Once you receive your official Bankruptcy Discharge order, you are legally free to take on new financing without court approval. Specialized auto lenders and local credit unions work specifically with discharged borrowers to help rebuild their credit standing.',
      'Reaffirmation Agreements: If you had a vehicle loan during filing and stayed current on payments, signing a reaffirmation agreement allowed you to keep the car. If the vehicle was surrendered, the deficiency balance was wiped clean, freeing up your debt-to-income ratio.'
    ]),
    table(
      ['Credit Scenario', 'Typical APR Range', 'Minimum Down Payment', 'Key Requirement'],
      [
        ['Discharged Chapter 7', '12.0% – 18.9%', '10% or $1,000', 'Discharge Notice & Steady W-2 Income'],
        ['Active Chapter 13', '14.0% – 21.0%', '10% – 15%', 'Trustee Approval Order'],
        ['500 Credit Score', '15.5% – 22.9%', '15% – 20%', 'Proof of $1,800+/mo income & residence'],
        ['Previous Repossession', '16.0% – 24.0%', '20% down', 'Minimum 12 months since repo date']
      ]
    ),
    h(2, 'Can You Get a Car Loan with a 500 Credit Score?'),
    p(
      'Securing a car loan with a 500 credit score falls into the "deep subprime" lending bracket. While traditional big banks (like Chase or Bank of America) generally require scores above 640, numerous non-prime lenders, regional credit unions, and subprime auto finance companies approve borrowers with scores at or around 500.'
    ),
    p(
      'To maximize your chances of approval with a 500 score:'
    ),
    ol([
      'Provide a Solid Down Payment: Putting down $1,500 to $3,000 (or 15%–20% of the vehicle price) lowers the lender’s loan-to-value (LTV) exposure, dramatically improving approval odds.',
      'Seek Pre-Approval With Soft Pulls: Look for lenders that offer a pre approved car loan without affecting credit through a soft credit inquiry before submitting to hard checks.',
      'Keep Payments Under 15% of Gross Income: Subprime lenders evaluate Payment-to-Income (PTI) ratios strictly. Your monthly car payment plus insurance should not exceed 15% to 20% of your gross pay.'
    ]),
    blockquote(
      'Calculate Your Payments: Use our specialized 611 Credit Score Auto Loan Calculator and standard Auto Loan Calculator to estimate payments and compare rates before visiting a dealership.'
    ),
    p(
      'Explore our ',
      { text: '611 Credit Score Auto Loan Calculator', bold: true, href: '/loans/611-credit-score-auto-loan-calculator' },
      ' and the full ',
      { text: 'Auto Loan Calculator', bold: true, href: '/loans/auto-loan-calculator' },
      ' to test realistic monthly payments across various subprime interest rate scenarios.'
    ),
    h(2, 'Special Situations: Repos, Salvage Titles, and Age Limits'),
    p(
      'Subprime car financing often brings unique edge cases. Here is how underwriters evaluate them in 2026:'
    ),
    ul([
      'Can you get a car loan with a repo? Yes, but approval depends on seasoning time. If the repossession occurred within the last 12 months, major lenders will decline the application unless you have a qualified cosigner or substantial cash down. If more than 12 to 24 months have elapsed and you have maintained clean utility and rent records, subprime lenders will finance you.',
      'Can you get a car loan with a salvage title? Most conventional and subprime lenders will NOT finance a vehicle with a salvage or rebuilt title because the vehicle’s book value cannot be reliably determined and insurance companies refuse comprehensive/collision coverage. If you must finance a salvage car, personal loans or specialized credit unions are your only viable options.',
      'Can i get a car loan at 17? In nearly all US jurisdictions, minors under the age of 18 cannot legally enter into a binding financial contract. A 17-year-old cannot independently obtain an auto loan unless legally emancipated by court decree; an adult parent or guardian must serve as the primary borrower or co-owner.'
    ]),
    h(2, 'What Do You Need to Get a Car Loan? (Underwriter Checklist)'),
    p(
      'When applying for auto credit with compromised credit or post-bankruptcy status, bring the following documentation to the lender:'
    ),
    ul([
      'Proof of Income: Recent pay stubs showing year-to-date earnings (minimum $1,800 to $2,000 monthly gross income is typical for subprime programs).',
      'Proof of Residence: Utility bill (electric, gas, water) or bank statement dated within the past 30 days matching your application address.',
      'Valid Government Photo ID: Driver’s license or state ID.',
      'Personal References: A list of 5 to 8 personal references with distinct addresses and contact numbers.',
      'Bankruptcy Paperwork: Schedule D/G, Schedule 7/13 discharge notice, or trustee authorization letter (if active).'
    ]),
    h(2, 'Frequently Asked Questions (FAQ)'),
    p({ text: 'How soon after Chapter 7 bankruptcy can I buy a car?', bold: true }),
    p('You can purchase a car the day after your Chapter 7 discharge is entered (typically 90 to 120 days after filing). Some subprime lenders even finance borrowers after the 341 creditor meeting prior to final discharge with trustee consent.'),
    p({ text: 'Does getting pre-approved for a car loan hurt my credit score?', bold: true }),
    p('If the lender uses a soft inquiry for pre-qualification, your score is completely unaffected. Once you submit a formal credit application for final contract funding, a hard inquiry will appear, typically deducting fewer than 5 points.'),
    p({ text: 'What is the highest APR legal on a subprime auto loan?', bold: true }),
    p('Usury laws vary by state, but subprime auto loan APRs can legally reach 21% to 29.99% in many states. Borrowers should aim to refinance after 12 months of on-time payments once their credit score improves.')
  ]
};

// -------------------------------------------------------------
// ARTICLE 3: Can I Trade In a Car With a Loan? Negative Equity, Transfers & Cosigners
// -------------------------------------------------------------
const article3Doc = {
  type: 'doc',
  content: [
    p(
      'Managing an existing vehicle loan often involves changing circumstances—whether you want a newer model, need to lower monthly expenses, or need to separate financial ties from a cosigner. Borrowers regularly ask: ',
      { text: 'can i trade in a car with a loan', bold: true },
      ', ',
      { text: 'how do i get a cosigner off my car loan', bold: true },
      ', and ',
      { text: 'how often can you refinance a car loan', bold: true },
      '? This comprehensive guide breaks down how auto loan mechanics, negative equity, and debt payoffs operate in 2026.'
    ),
    h(2, 'Can I Trade in a Car With a Loan? (Positive vs. Negative Equity)'),
    p(
      'Yes, you can trade in a vehicle even if you currently owe money on your auto loan. The dealership will contact your current lender to obtain the 10-day payoff amount and handle the paperwork. However, the financial outcome depends entirely on your vehicle’s equity:'
    ),
    ul([
      'Positive Equity: Your car is worth MORE than your loan payoff. For example, if your trade-in value is $18,000 and your remaining loan balance is $14,000, you have $4,000 in positive equity. The dealer pays off the $14,000 lien and credits the $4,000 balance directly toward your new vehicle down payment.',
      'Negative Equity ("Underwater" or "Upside Down"): Your vehicle is worth LESS than your payoff. For instance, if your car is valued at $15,000 but you owe $19,000, you have $4,000 in negative equity. To trade in the car, you must either pay the $4,000 difference in cash or "roll" the unpaid balance into the new car financing.'
    ]),
    table(
      ['Trade-In Metric', 'Vehicle Valued at $18,000', 'Vehicle Valued at $12,000'],
      [
        ['Current Loan Payoff Balance', '$15,000', '$15,000'],
        ['Equity Position', '+$3,000 (Positive Equity)', '-$3,000 (Negative Equity)'],
        ['Impact on New Purchase', '$3,000 Down Payment Credit', '+$3,000 added to new loan balance'],
        ['Lender LTV Risk', 'Low (Favorable Rates)', 'High (Requires GAP Insurance)']
      ]
    ),
    blockquote(
      'Warning on Rolling Negative Equity: Rolling negative equity into a new loan increases your Loan-to-Value (LTV) ratio above 100%, causing higher interest rates and putting you immediately upside down on the replacement car.'
    ),
    h(2, 'How Do I Get a Cosigner Off My Car Loan?'),
    p(
      'Removing a cosigner is one of the most common auto finance requests. Borrowers ask: ',
      { text: 'how do i get a cosigner off my car loan', bold: true },
      ', and ',
      { text: 'can you take your name off a car loan', bold: true },
      '? Because a loan agreement is a legally binding contract, a lender will not simply "erase" a party upon verbal request. You have three established paths:'
    ),
    ol([
      'Refinance the Auto Loan in Your Name Alone: The cleanest and most effective method. Apply for a refinance loan as a solo applicant. If your credit score and debt-to-income ratio meet lender criteria, the new loan pays off the existing joint loan and issues a new title in your name only.',
      'Lender Cosigner Release Clause: Some lenders (including major credit unions and captive auto lenders) offer a contractual "cosigner release" option. This typically requires 12 to 24 consecutive months of on-time payments, no 30-day delinquencies, and a solo credit check confirming you qualify on your own.',
      'Sell the Vehicle or Pay Off the Balance: Selling the vehicle to a private party or dealership satisfies the existing debt and terminates all liability for both parties.'
    ]),
    h(2, 'How to Transfer a Car Loan to Someone Else'),
    p(
      'Borrowers searching for ',
      { text: 'how to transfer loan car on someone else', bold: true },
      ' must understand loan assumption rules. Unlike mortgages, the majority of standard auto loans do NOT allow loan assumption (simply transferring your monthly payment obligation to another individual). Instead, the recipient must apply for their own auto loan through their bank or credit union, buy the vehicle from you, and pay off your existing loan balance to transfer the vehicle title.'
    ),
    h(2, 'How Often Can You Refinance a Car Loan?'),
    p(
      'Technically, there is no federal limit on ',
      { text: 'how often can you refinance a car loan', bold: true },
      '. You can refinance as soon as the initial vehicle title has transferred and registered with the state DMV (typically 60 to 90 days after purchase). However, you should only refinance when it provides demonstrable financial benefit:'
    ),
    ul([
      'When your credit score has increased by 50+ points since initial purchase.',
      'When market interest rates have dropped by at least 1.5% to 2.0%.',
      'When you need to lower monthly payments by extending loan term (though this increases total interest paid).'
    ]),
    p(
      'Calculate potential refinancing savings with our ',
      { text: 'Auto Loan Calculator', bold: true, href: '/loans/auto-loan-calculator' },
      ' and ',
      { text: 'Loan Comparison Tool', bold: true, href: '/loans/loan-comparison' },
      '.'
    ),
    h(2, 'Is It Worth Paying Off a Car Loan Early?'),
    p(
      'Deciding whether ',
      { text: 'is it worth paying off a car loan early', bold: true },
      ' depends on your interest rate and alternative investment yields. If your auto APR is 8% to 15%, paying off the principal early delivers an immediate, risk-free guaranteed return equal to that interest rate. If your APR is under 4% and high-yield savings accounts or index funds yield more, maintaining the loan may be financially advantageous.'
    ),
    p(
      'To discover ',
      { text: 'how to get out of car loan early', bold: true },
      ', consider making bi-weekly payments (which creates 13 full payments per year), making dedicated principal-only extra payments, or selling the vehicle privately to settle the lien.'
    ),
    h(2, 'Understanding Car Financing Terms, APRs, and Credit Unions'),
    p(
      'To master your vehicle purchase, familiarize yourself with these key automotive finance standards in 2026:'
    ),
    ul([
      'How car financing works and what car financing means: Car financing means a lender provides upfront funds to purchase a vehicle, while retaining a security lien on the vehicle title until the principal and simple interest are repaid in equal monthly installments.',
      'What is a good APR on a car? In 2026, a "good" new car APR for prime borrowers (credit score 720+) ranges between 4.9% and 6.5%. Used car APRs for prime borrowers range between 6.5% and 8.0%. Non-prime or fair credit borrowers typically encounter APRs of 9.5% to 13.5%.',
      'Do credit unions require a down payment on a car? Many credit unions offer 0% down payment financing for members with qualified credit (up to 100% or 110% of vehicle book value to include taxes and registration). However, providing even 10% down secures better interest tiers.',
      'Who offers 96-month car loans? Several national credit unions and non-bank auto lenders offer 84 to 96-month (8-year) car loans to make high-priced vehicles appear affordable on a monthly basis. However, 96-month loans drastically increase total finance charges and keep borrowers underwater for 4 to 6 years.',
      'Can you finance a car under $10,000? Yes, but fewer traditional lenders finance vehicles below $7,500 to $10,000 due to administrative costs and older vehicle mileage limits. Community credit unions and personal loans are the primary vehicles for cars under $10k.',
      'How do you get a title loan on your car? A car title loan requires owning your vehicle free and clear. The lender inspects the vehicle and lends 25% to 50% of its market value while holding your pink slip title. Beware: Title loans carry exorbitant APRs (often 100% to 300%+) and carry extreme repossession risk.',
      'Can you cancel a car loan within 30 days in Louisiana? A widespread myth claims buyers have a 30-day "right of rescission" to return a car. In Louisiana (and most US states), there is NO 30-day cooling-off period for automotive dealership sales once the contract is signed, unless the dealer explicitly provided a written return guarantee in the purchase agreement.',
      'How to get a car loan in Missoula: For borrowers in Missoula, Montana, local member-owned credit unions (such as Clearwater Credit Union, Park Side Credit Union, and Missoula Federal Credit Union) provide significantly lower APRs and flexible underwriting compared to dealership captive financing.',
      'How to get a loan for a car wash: Commercial car wash financing differs completely from consumer auto loans. Acquiring or building a car wash requires SBA 7(a) or SBA 504 loans, equipment leasing financing, or commercial real estate loans requiring 15% to 25% equity injection and proven pro forma cash flow projections.'
    ]),
    h(2, 'Frequently Asked Questions (FAQ)'),
    p({ text: 'How do I figure out monthly car payments accurately?', bold: true }),
    p('Monthly car payments are determined using standard loan amortization based on principal amount, APR, and term length in months. Use our interactive Auto Loan Calculator to see monthly payments, interest totals, and full amortization schedules.'),
    p({ text: 'How do I remove my name from a car loan if my ex-partner won’t cooperate?', bold: true }),
    p('If your name is on the loan and title, you cannot unilaterally remove yourself without the lender’s consent or refinancing. If the co-borrower refuses to refinance, you can petition a civil court for a partition sale to force the sale of the vehicle and payoff of the underlying debt.'),
    p({ text: 'What happens to GAP insurance when you trade in a car early?', bold: true }),
    p('When you trade in a vehicle with active GAP insurance or an extended service contract, you are entitled to a pro-rated refund for the unused months. Contact your GAP administrator or originating dealer with proof of loan payoff to claim your refund check.')
  ]
};

async function main() {
  console.log('Testing document validation...');
  const v1 = validateDocument(article1Doc, 1);
  const v2 = validateDocument(article2Doc, 1);
  const v3 = validateDocument(article3Doc, 1);
  console.log('Doc 1 valid:', !!v1);
  console.log('Doc 2 valid:', !!v2);
  console.log('Doc 3 valid:', !!v3);

  if (!v1 || !v2 || !v3) {
    console.error('Document validation failed!');
    process.exit(1);
  }

  // Ensure 'Auto Loans' category exists
  let [autoCat] = await sql`SELECT id FROM public.blog_categories WHERE slug = 'auto-loans'`;
  if (!autoCat) {
    [autoCat] = await sql`
      INSERT INTO public.blog_categories (name, normalized_name, slug)
      VALUES ('Auto Loans', 'auto loans', 'auto-loans')
      RETURNING id
    `;
    console.log('Created Auto Loans category with ID:', autoCat.id);
  } else {
    console.log('Existing Auto Loans category ID:', autoCat.id);
  }

  // 1. Insert Article 1
  const post1 = {
    locale: 'en',
    title: 'How to Get Pre-Approved for a Home Loan: 2026 Process & What Happens After Underwriter Approval',
    slug: 'how-to-get-pre-approved-for-a-home-loan',
    excerpt: 'Step-by-step 2026 guide on how to get pre-approved for a home loan, qualifying credit and DTI criteria, and exactly what happens after an underwriter issues conditional loan approval.',
    category_id: 2, // Home Finance
    content_json: article1Doc,
    content_schema_version: 1,
    metadata_json: {
      seo_title: 'How to Get Pre-Approved for a Home Loan: 2026 Guide & Underwriter Approval',
      meta_description: 'Learn how to get pre approved for a home loan in 2026. Discover DTI requirements, documentation checklists, and what happens after underwriter conditional loan approval.',
      primary_keyword: 'get pre approved for a home loan',
      secondary_keywords: ['home loan pre approval', 'what happens after underwriter approved loan', 'conditional loan approval', 'home loan approval calculator'],
    },
    blog_details_json: {
      seo: {
        seo_title: 'How to Get Pre-Approved for a Home Loan: 2026 Guide & Underwriter Approval',
        meta_description: 'Learn how to get pre approved for a home loan in 2026. Discover DTI requirements, documentation checklists, and what happens after underwriter conditional loan approval.',
        primary_keyword: 'get pre approved for a home loan',
        secondary_keywords: ['home loan pre approval', 'what happens after underwriter approved loan', 'conditional loan approval', 'home loan approval calculator'],
      }
    },
    author_name: 'Bilal Khan',
    author_designation: 'Lead Financial Architect',
    author_description: 'Specializes in consumer lending, algorithmic loan structures, and mortgage underwriting standards.',
    author_avatar_url: null,
    status: 'published',
    published_at: new Date('2026-02-15T09:00:00Z'),
    updated_at: new Date('2026-02-15T09:00:00Z')
  };

  // 2. Insert Article 2
  const post2 = {
    locale: 'en',
    title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026 Rules)',
    slug: 'can-i-get-a-car-loan-after-bankruptcy',
    excerpt: 'Detailed 2026 guide explaining how to get a car loan after Chapter 7 or 13 bankruptcy, qualifying with a 500 credit score, pre-approvals without credit damage, and handling repos or salvage titles.',
    category_id: autoCat.id,
    content_json: article2Doc,
    content_schema_version: 1,
    metadata_json: {
      seo_title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026)',
      meta_description: 'Can you get a car loan after bankruptcy or with a 500 credit score? Learn 2026 Chapter 7 & 13 rules, pre-approvals with no credit harm, and financing with repos or salvage titles.',
      primary_keyword: 'can i get a car loan after bankruptcy',
      secondary_keywords: ['can you get a car loan after filing bankruptcy', 'can you get a car loan while in chapter 7', 'can you get a car loan with 500 credit score', 'pre approved car loan without affecting credit', 'can you get a car loan with a repo', 'can you get a car loan with a salvage title', 'can i get a car loan at 17', 'what do you need to get car loan'],
    },
    blog_details_json: {
      seo: {
        seo_title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026)',
        meta_description: 'Can you get a car loan after bankruptcy or with a 500 credit score? Learn 2026 Chapter 7 & 13 rules, pre-approvals with no credit harm, and financing with repos or salvage titles.',
        primary_keyword: 'can i get a car loan after bankruptcy',
        secondary_keywords: ['can you get a car loan after filing bankruptcy', 'can you get a car loan while in chapter 7', 'can you get a car loan with 500 credit score', 'pre approved car loan without affecting credit', 'can you get a car loan with a repo', 'can you get a car loan with a salvage title', 'can i get a car loan at 17', 'what do you need to get car loan'],
      }
    },
    author_name: 'Bilal Khan',
    author_designation: 'Lead Financial Architect',
    author_description: 'Specializes in consumer lending, algorithmic loan structures, and mortgage underwriting standards.',
    author_avatar_url: null,
    status: 'published',
    published_at: new Date('2026-02-18T10:00:00Z'),
    updated_at: new Date('2026-02-18T10:00:00Z')
  };

  // 3. Insert Article 3
  const post3 = {
    locale: 'en',
    title: 'Can I Trade in a Car With a Loan? Refinancing, Negative Equity & Removing Cosigners',
    slug: 'can-i-trade-in-a-car-with-a-loan',
    excerpt: 'Complete 2026 guide on trading in a car with an existing loan, managing negative equity, how to get a cosigner off your car loan, refinancing frequency, and early payoff strategies.',
    category_id: autoCat.id,
    content_json: article3Doc,
    content_schema_version: 1,
    metadata_json: {
      seo_title: 'Can I Trade in a Car With a Loan? Negative Equity, Transfers & Cosigners',
      meta_description: 'Can you trade in a car with a loan? Discover how to handle negative equity, get a cosigner off your loan, transfer auto debt, refinance timing, and 96-month loan risks.',
      primary_keyword: 'can i trade in a car with a loan',
      secondary_keywords: ['how do i get a cosigner off my car loan', 'how to transfer loan car on someone else', 'how often can you refinance a car loan', 'is it worth paying off a car loan early', 'can you cancel a car loan within 30 days louisiana', 'how do you get a title loan on your car', 'who offers 96 month car loans', 'what is a good apr on a car', 'how car financing works'],
    },
    blog_details_json: {
      seo: {
        seo_title: 'Can I Trade in a Car With a Loan? Negative Equity, Transfers & Cosigners',
        meta_description: 'Can you trade in a car with a loan? Discover how to handle negative equity, get a cosigner off your loan, transfer auto debt, refinance timing, and 96-month loan risks.',
        primary_keyword: 'can i trade in a car with a loan',
        secondary_keywords: ['how do i get a cosigner off my car loan', 'how to transfer loan car on someone else', 'how often can you refinance a car loan', 'is it worth paying off a car loan early', 'can you cancel a car loan within 30 days louisiana', 'how do you get a title loan on your car', 'who offers 96 month car loans', 'what is a good apr on a car', 'how car financing works'],
      }
    },
    author_name: 'Bilal Khan',
    author_designation: 'Lead Financial Architect',
    author_description: 'Specializes in consumer lending, algorithmic loan structures, and mortgage underwriting standards.',
    author_avatar_url: null,
    status: 'published',
    published_at: new Date('2026-02-20T11:00:00Z'),
    updated_at: new Date('2026-02-20T11:00:00Z')
  };

  const posts = [post1, post2, post3];

  for (const post of posts) {
    const existing = await sql`SELECT id FROM public.blog_posts WHERE locale = ${post.locale} AND slug = ${post.slug}`;
    if (existing.length > 0) {
      console.log(`Updating existing post: ${post.slug}`);
      await sql`
        UPDATE public.blog_posts
        SET title = ${post.title},
            excerpt = ${post.excerpt},
            category_id = ${post.category_id},
            content_json = ${sql.json(post.content_json)},
            content_schema_version = ${post.content_schema_version},
            metadata_json = ${sql.json(post.metadata_json)},
            blog_details_json = ${sql.json(post.blog_details_json)},
            author_name = ${post.author_name},
            author_designation = ${post.author_designation},
            author_description = ${post.author_description},
            status = ${post.status},
            published_at = ${post.published_at},
            updated_at = ${post.updated_at}
        WHERE id = ${existing[0].id}
      `;
    } else {
      console.log(`Inserting new post: ${post.slug}`);
      await sql`
        INSERT INTO public.blog_posts (
          locale, title, slug, excerpt, category_id, content_json, content_schema_version,
          metadata_json, blog_details_json, author_name, author_designation, author_description,
          status, published_at, updated_at
        ) VALUES (
          ${post.locale}, ${post.title}, ${post.slug}, ${post.excerpt}, ${post.category_id},
          ${sql.json(post.content_json)}, ${post.content_schema_version}, ${sql.json(post.metadata_json)},
          ${sql.json(post.blog_details_json)}, ${post.author_name}, ${post.author_designation},
          ${post.author_description}, ${post.status}, ${post.published_at}, ${post.updated_at}
        )
      `;
    }
  }

  console.log('Seeding completed successfully!');
  await sql.end();
}

main().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
