export interface StateMortgageInfo {
  slug: string;
  name: string;
  abbr: string;
  effectivePropertyTaxRate: number; // e.g. 0.016 for 1.60%
  avgHomeInsuranceYearly: number;
  medianHomePrice: number;
  homesteadExemption: string;
  closingNote: string;
  faqs: { question: string; answer: string }[];
}

export const US_STATES_MORTGAGE_DATA: StateMortgageInfo[] = [
  {
    slug: 'alabama',
    name: 'Alabama',
    abbr: 'AL',
    effectivePropertyTaxRate: 0.0039,
    avgHomeInsuranceYearly: 2450,
    medianHomePrice: 245000,
    homesteadExemption: 'Class III residential assessment at 10% of market value plus state/county homestead exemptions.',
    closingNote: 'Alabama has one of the lowest effective property tax rates in the US, though homeowners insurance can be higher along the Gulf Coast.',
    faqs: [{ question: 'Why are Alabama property taxes so low?', answer: 'Alabama assesses owner-occupied residential property at only 10% of appraised value and applies homestead exemptions, keeping effective rates near 0.39%.' }]
  },
  {
    slug: 'alaska',
    name: 'Alaska',
    abbr: 'AK',
    effectivePropertyTaxRate: 0.0117,
    avgHomeInsuranceYearly: 1350,
    medianHomePrice: 375000,
    homesteadExemption: 'Up to $150,000 exemption for seniors (65+) and disabled veterans.',
    closingNote: 'Property taxes in Alaska vary significantly by borough; Anchorage and Fairbanks carry higher millage rates while some rural areas have zero property tax.',
    faqs: [{ question: 'Are there areas in Alaska with no property tax?', answer: 'Yes, several unorganized boroughs in Alaska do not levy municipal property taxes, though major hubs like Anchorage average around 1.17%.' }]
  },
  {
    slug: 'arizona',
    name: 'Arizona',
    abbr: 'AZ',
    effectivePropertyTaxRate: 0.0052,
    avgHomeInsuranceYearly: 1950,
    medianHomePrice: 435000,
    homesteadExemption: 'Arizona protects up to $400,000 in home equity from creditors; primary residences are taxed on Limited Property Value (LPV).',
    closingNote: 'Arizona caps annual Limited Property Value growth at 5%, protecting existing homeowners from sudden property tax spikes.',
    faqs: [{ question: 'How does Arizona calculate property taxes on a new home?', answer: 'Arizona uses Limited Property Value (LPV) rather than full cash value, resulting in a low effective rate around 0.52%.' }]
  },
  {
    slug: 'arkansas',
    name: 'Arkansas',
    abbr: 'AR',
    effectivePropertyTaxRate: 0.0057,
    avgHomeInsuranceYearly: 2750,
    medianHomePrice: 215000,
    homesteadExemption: 'Up to $425 direct annual property tax credit on primary residences.',
    closingNote: 'Arkansas offers affordable median home prices and a $425 homestead credit, though tornado/hail coverage raises insurance premiums.',
    faqs: [{ question: 'What is the Arkansas homestead property tax credit?', answer: 'Primary homeowners in Arkansas receive up to a $425 annual credit directly off their county property tax bill.' }]
  },
  {
    slug: 'california',
    name: 'California',
    abbr: 'CA',
    effectivePropertyTaxRate: 0.0071,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 785000,
    homesteadExemption: '$7,000 reduction in assessed value under the Homeowners\' Exemption plus Prop 13 protection.',
    closingNote: 'Under Proposition 13, California base property taxes are capped at 1% of purchase price (plus local Mello-Roos bonds) with annual assessment increases capped at 2%.',
    faqs: [
      { question: 'How does Proposition 13 affect California mortgage payments?', answer: 'Prop 13 caps the base property tax rate at 1% of your purchase price and limits annual assessed value growth to 2%, making escrow payments predictable.' },
      { question: 'What are Mello-Roos taxes in California?', answer: 'Mello-Roos are special community facilities district assessments common in newer California developments that add to your monthly property tax escrow.' }
    ]
  },
  {
    slug: 'colorado',
    name: 'Colorado',
    abbr: 'CO',
    effectivePropertyTaxRate: 0.0049,
    avgHomeInsuranceYearly: 2850,
    medianHomePrice: 545000,
    homesteadExemption: '50% of the first $200,000 of actual value exempt for qualifying seniors (65+) and disabled veterans.',
    closingNote: 'Colorado has low residential assessment rates (~6.7%), keeping effective property taxes near 0.49%, though hail risk drives higher hazard insurance.',
    faqs: [{ question: 'Why is homeowners insurance relatively high in Colorado?', answer: 'Frequent Front Range hailstorms make Colorado one of the pricier states for hazard insurance, averaging $2,850/year.' }]
  },
  {
    slug: 'connecticut',
    name: 'Connecticut',
    abbr: 'CT',
    effectivePropertyTaxRate: 0.0196,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 410000,
    homesteadExemption: 'Local municipal exemptions and state property tax credits up to $300 on income tax.',
    closingNote: 'Connecticut has one of the highest effective property tax rates in the nation (~1.96%), making PITI escrow a major factor in monthly mortgage affordability.',
    faqs: [{ question: 'How much do property taxes add to a Connecticut mortgage?', answer: 'At an average 1.96% effective rate, a $410,000 home in Connecticut carries roughly $670/month in property taxes.' }]
  },
  {
    slug: 'delaware',
    name: 'Delaware',
    abbr: 'DE',
    effectivePropertyTaxRate: 0.0055,
    avgHomeInsuranceYearly: 1150,
    medianHomePrice: 385000,
    homesteadExemption: 'Senior school property tax credit up to $500 for residents 65+.',
    closingNote: 'Delaware has low property taxes (~0.55%) and no state sales tax, though realty transfer taxes (typically 4% split between buyer and seller) are notable at closing.',
    faqs: [{ question: 'Who pays the Delaware realty transfer tax?', answer: 'Delaware charges a 4% combined state and local transfer tax at closing, customarily split 50/50 (2% each) between buyer and seller.' }]
  },
  {
    slug: 'district-of-columbia',
    name: 'District of Columbia',
    abbr: 'DC',
    effectivePropertyTaxRate: 0.0058,
    avgHomeInsuranceYearly: 1350,
    medianHomePrice: 635000,
    homesteadExemption: 'DC Homestead Deduction reduces assessed value by $87,100+ for owner-occupied homes.',
    closingNote: 'Owner-occupants in Washington D.C. benefit from a low $0.85 per $100 residential rate plus a generous Homestead Deduction and 10% assessment cap.',
    faqs: [{ question: 'How much does the DC Homestead Deduction save?', answer: 'The DC Homestead Deduction removes over $87,000 from your home\'s taxable assessed value, saving roughly $740+ annually.' }]
  },
  {
    slug: 'florida',
    name: 'Florida',
    abbr: 'FL',
    effectivePropertyTaxRate: 0.0082,
    avgHomeInsuranceYearly: 4200,
    medianHomePrice: 410000,
    homesteadExemption: 'Up to $50,000 Homestead Exemption plus Save Our Homes (SOH) 3% annual assessment cap.',
    closingNote: 'While Florida property taxes are moderate (0.82%) with strong homestead protections, hurricane and flood risk make Florida homeowners insurance the highest in the US.',
    faqs: [
      { question: 'How does Florida\'s Save Our Homes cap work?', answer: 'Once you qualify for the Florida Homestead Exemption, your home\'s assessed value cannot increase by more than 3% per year (or CPI, whichever is lower).' },
      { question: 'Why is homeowners insurance so important in a Florida mortgage calculation?', answer: 'Florida insurance premiums average $4,200+/year ($350/month), often exceeding property taxes in your monthly PITI escrow.' }
    ]
  },
  {
    slug: 'georgia',
    name: 'Georgia',
    abbr: 'GA',
    effectivePropertyTaxRate: 0.0083,
    avgHomeInsuranceYearly: 2100,
    medianHomePrice: 345000,
    homesteadExemption: 'Standard $2,000 state exemption plus higher local county homestead exemptions.',
    closingNote: 'Georgia assesses homes at 40% of fair market value, with local school and county millage rates creating moderate property taxes (~0.83%).',
    faqs: [{ question: 'How is property tax assessed in Georgia?', answer: 'Georgia counties assess residential property at 40% of fair market value before applying local millage rates and homestead exemptions.' }]
  },
  {
    slug: 'hawaii',
    name: 'Hawaii',
    abbr: 'HI',
    effectivePropertyTaxRate: 0.0027,
    avgHomeInsuranceYearly: 1250,
    medianHomePrice: 845000,
    homesteadExemption: 'Honolulu offers $120,000+ homeowner exemptions ($160,000 for age 65+).',
    closingNote: 'Hawaii has the lowest effective property tax rate in the United States (0.27%), which helps offset the highest median home prices in the country.',
    faqs: [{ question: 'Does Hawaii really have the lowest property tax rate?', answer: 'Yes, owner-occupied homes in Hawaii enjoy effective property tax rates around 0.27%, the lowest nationwide.' }]
  },
  {
    slug: 'idaho',
    name: 'Idaho',
    abbr: 'ID',
    effectivePropertyTaxRate: 0.0056,
    avgHomeInsuranceYearly: 1350,
    medianHomePrice: 445000,
    homesteadExemption: 'Idaho Homeowner\'s Exemption exempts 50% of home value up to $125,000.',
    closingNote: 'Idaho\'s Homeowner\'s Exemption removes up to $125,000 from taxable value on primary residences, keeping effective rates around 0.56%.',
    faqs: [{ question: 'How do I qualify for the Idaho Homeowner\'s Exemption?', answer: 'You must own and occupy the home as your primary residence and apply with your county assessor.' }]
  },
  {
    slug: 'illinois',
    name: 'Illinois',
    abbr: 'IL',
    effectivePropertyTaxRate: 0.0208,
    avgHomeInsuranceYearly: 1850,
    medianHomePrice: 275000,
    homesteadExemption: 'General Homestead Exemption reduces equalized assessed value by $6,000 ($10,000 in Cook County).',
    closingNote: 'Illinois has the second-highest effective property tax rate in the US (~2.08%), making property tax escrow a critical component of monthly mortgage planning.',
    faqs: [{ question: 'How much are property taxes on a $300,000 home in Illinois?', answer: 'At Illinois\'s 2.08% average effective rate, property taxes on a $300,000 home run roughly $6,240/year ($520/month).' }]
  },
  {
    slug: 'indiana',
    name: 'Indiana',
    abbr: 'IN',
    effectivePropertyTaxRate: 0.0079,
    avgHomeInsuranceYearly: 1650,
    medianHomePrice: 245000,
    homesteadExemption: 'Constitutional 1% property tax cap on homesteads, plus standard $48,000 deduction.',
    closingNote: 'Indiana\'s constitution strictly caps primary residential property taxes at 1% of gross assessed value, providing strong payment predictability.',
    faqs: [{ question: 'What is Indiana\'s 1% property tax cap?', answer: 'Under the Indiana Constitution, owner-occupied homestead property taxes cannot exceed 1% of gross assessed value (excluding voter-approved referendums).' }]
  },
  {
    slug: 'iowa',
    name: 'Iowa',
    abbr: 'IA',
    effectivePropertyTaxRate: 0.0143,
    avgHomeInsuranceYearly: 1950,
    medianHomePrice: 225000,
    homesteadExemption: '$4,850 taxable value homestead credit.',
    closingNote: 'Iowa combines affordable home prices with moderate-to-high effective property tax rates (~1.43%) driven by county and school district levies.',
    faqs: [{ question: 'What is the Iowa residential rollback?', answer: 'Iowa applies an annual rollback percentage that limits the taxable portion of residential assessed value to keep tax growth predictable.' }]
  },
  {
    slug: 'kansas',
    name: 'Kansas',
    abbr: 'KS',
    effectivePropertyTaxRate: 0.0134,
    avgHomeInsuranceYearly: 2950,
    medianHomePrice: 235000,
    homesteadExemption: 'First $42,000 of appraised value exempt from the 20-mill statewide school tax.',
    closingNote: 'Kansas features affordable home prices alongside above-average property taxes (1.34%) and higher homeowners insurance due to Plains wind and hail exposure.',
    faqs: [{ question: 'Why is Kansas homeowners insurance above average?', answer: 'Severe convective storms, wind, and hail in the Plains raise average Kansas hazard insurance premiums to nearly $2,950/year.' }]
  },
  {
    slug: 'kentucky',
    name: 'Kentucky',
    abbr: 'KY',
    effectivePropertyTaxRate: 0.0080,
    avgHomeInsuranceYearly: 2350,
    medianHomePrice: 220000,
    homesteadExemption: '$46,350 exemption for homeowners aged 65+ or totally disabled.',
    closingNote: 'Kentucky offers low median home prices and moderate 0.80% property taxes, keeping overall monthly PITI payments very attainable.',
    faqs: [{ question: 'Who qualifies for the Kentucky homestead exemption?', answer: 'Kentucky\'s $46,350 homestead exemption is available to primary homeowners aged 65 or older or classified as totally disabled.' }]
  },
  {
    slug: 'louisiana',
    name: 'Louisiana',
    abbr: 'LA',
    effectivePropertyTaxRate: 0.0055,
    avgHomeInsuranceYearly: 3650,
    medianHomePrice: 215000,
    homesteadExemption: 'First $75,000 of fair market value is exempt from parish property taxes.',
    closingNote: 'Louisiana\'s generous $75,000 Homestead Exemption keeps property taxes very low (0.55%), though coastal hurricane risk results in high homeowners insurance.',
    faqs: [{ question: 'How does the Louisiana $75,000 Homestead Exemption work?', answer: 'The first $75,000 of your primary home\'s market value is completely exempt from state and parish property taxes (except certain municipal levies).' }]
  },
  {
    slug: 'maine',
    name: 'Maine',
    abbr: 'ME',
    effectivePropertyTaxRate: 0.0110,
    avgHomeInsuranceYearly: 1250,
    medianHomePrice: 395000,
    homesteadExemption: '$25,000 Homestead Exemption on primary residences.',
    closingNote: 'Maine offers a $25,000 homestead exemption and low homeowners insurance (~$1,250/yr), balancing its 1.10% effective property tax rate.',
    faqs: [{ question: 'What is Maine\'s Homestead Exemption amount?', answer: 'Maine exempts $25,000 of assessed value for homeowners who have owned and occupied their primary residence for at least 12 months.' }]
  },
  {
    slug: 'maryland',
    name: 'Maryland',
    abbr: 'MD',
    effectivePropertyTaxRate: 0.0102,
    avgHomeInsuranceYearly: 1650,
    medianHomePrice: 425000,
    homesteadExemption: 'Maryland Homestead Tax Credit caps annual taxable assessment growth (at most 10%, often lower by county).',
    closingNote: 'Maryland effective property taxes average 1.02%, and the state Homestead Tax Credit prevents sharp increases in taxable value after purchase.',
    faqs: [{ question: 'What is the Maryland Homestead Tax Credit?', answer: 'It limits how much a primary home\'s taxable assessment can increase each year—capped at 10% statewide and as low as 0%–5% in several counties.' }]
  },
  {
    slug: 'massachusetts',
    name: 'Massachusetts',
    abbr: 'MA',
    effectivePropertyTaxRate: 0.0114,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 615000,
    homesteadExemption: 'Automatic $500,000 equity protection from creditors; Boston and select cities offer residential tax exemptions.',
    closingNote: 'High home values in Greater Boston combine with a 1.14% effective tax rate, though several municipalities offer substantial owner-occupied residential exemptions.',
    faqs: [{ question: 'Which Massachusetts cities offer a residential tax exemption?', answer: 'Boston, Cambridge, Somerville, Brookline, and several other cities exempt up to 35% of average residential value for owner-occupants.' }]
  },
  {
    slug: 'michigan',
    name: 'Michigan',
    abbr: 'MI',
    effectivePropertyTaxRate: 0.0138,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 255000,
    homesteadExemption: 'Principal Residence Exemption (PRE) exempts homes from local school operating taxes (up to 18 mills).',
    closingNote: 'Filing Michigan\'s Principal Residence Exemption (PRE) substantially reduces property taxes, and Proposal A caps annual taxable value growth at inflation or 5%.',
    faqs: [{ question: 'What does Michigan\'s Principal Residence Exemption do?', answer: 'The PRE exempts your primary home from up to 18 mills of local school operating tax, saving roughly 30%–40% compared to non-homestead properties.' }]
  },
  {
    slug: 'minnesota',
    name: 'Minnesota',
    abbr: 'MN',
    effectivePropertyTaxRate: 0.0105,
    avgHomeInsuranceYearly: 2250,
    medianHomePrice: 345000,
    homesteadExemption: 'Homestead Market Value Exclusion reduces taxable value on homes up to $517,200.',
    closingNote: 'Minnesota provides both a Homestead Market Value Exclusion and a state Property Tax Refund program for eligible homeowners.',
    faqs: [{ question: 'Does Minnesota offer a Homestead Market Value Exclusion?', answer: 'Yes, Minnesota excludes a portion of a primary home\'s market value (up to $38,000 max exclusion) from property taxation.' }]
  },
  {
    slug: 'mississippi',
    name: 'Mississippi',
    abbr: 'MS',
    effectivePropertyTaxRate: 0.0075,
    avgHomeInsuranceYearly: 2650,
    medianHomePrice: 195000,
    homesteadExemption: 'Class I owner-occupied homes assessed at 10% with up to $300 homestead tax credit.',
    closingNote: 'Mississippi has the lowest median home prices in the US and moderate 0.75% property taxes, keeping monthly mortgage payments highly affordable.',
    faqs: [{ question: 'How are primary homes taxed differently in Mississippi?', answer: 'Primary residences are assessed at 10% of true value (versus 15% for second homes/rentals) and receive a homestead tax credit.' }]
  },
  {
    slug: 'missouri',
    name: 'Missouri',
    abbr: 'MO',
    effectivePropertyTaxRate: 0.0091,
    avgHomeInsuranceYearly: 2350,
    medianHomePrice: 255000,
    homesteadExemption: 'Senior property tax freeze options available in participating counties.',
    closingNote: 'Missouri assesses residential real estate at 19% of market value, yielding an average 0.91% effective property tax rate.',
    faqs: [{ question: 'What is Missouri\'s residential assessment ratio?', answer: 'Missouri assesses residential real property at 19% of its appraised market value before applying local tax rates.' }]
  },
  {
    slug: 'montana',
    name: 'Montana',
    abbr: 'MT',
    effectivePropertyTaxRate: 0.0074,
    avgHomeInsuranceYearly: 1950,
    medianHomePrice: 465000,
    homesteadExemption: 'Property tax rebates and reduced tax rates for qualifying low-income and disabled veterans.',
    closingNote: 'Montana has moderate 0.74% property taxes and no state sales tax, though rapid home price appreciation has raised median loan amounts.',
    faqs: [{ question: 'Does Montana have a statewide sales tax or transfer tax?', answer: 'No, Montana has neither a general sales tax nor a real estate transfer tax.' }]
  },
  {
    slug: 'nebraska',
    name: 'Nebraska',
    abbr: 'NE',
    effectivePropertyTaxRate: 0.0154,
    avgHomeInsuranceYearly: 3150,
    medianHomePrice: 265000,
    homesteadExemption: 'Nebraska Property Tax Incentive Act provides refundable income tax credits for school property taxes.',
    closingNote: 'Nebraska has above-average property tax rates (~1.54%) and storm-driven insurance costs, though state income tax credits offset part of school property levies.',
    faqs: [{ question: 'How does Nebraska offset high property taxes?', answer: 'Nebraska offers a refundable state income tax credit equal to a percentage of school district property taxes paid.' }]
  },
  {
    slug: 'nevada',
    name: 'Nevada',
    abbr: 'NV',
    effectivePropertyTaxRate: 0.0050,
    avgHomeInsuranceYearly: 1250,
    medianHomePrice: 445000,
    homesteadExemption: 'Annual property tax bill increases capped at 3% for primary residences.',
    closingNote: 'Nevada combines 0% state income tax with very low effective property taxes (0.50%) and a 3% annual tax-bill cap on owner-occupied homes.',
    faqs: [{ question: 'What is Nevada\'s 3% property tax cap?', answer: 'Nevada caps annual property tax bill increases on primary owner-occupied residences at 3% per year.' }]
  },
  {
    slug: 'new-hampshire',
    name: 'New Hampshire',
    abbr: 'NH',
    effectivePropertyTaxRate: 0.0161,
    avgHomeInsuranceYearly: 1150,
    medianHomePrice: 485000,
    homesteadExemption: 'Elderly and veteran local municipal property tax exemptions.',
    closingNote: 'Because New Hampshire has no state income tax or sales tax, municipalities rely heavily on property taxes (~1.61% effective rate).',
    faqs: [{ question: 'Why are New Hampshire property taxes higher than average?', answer: 'New Hampshire has 0% state sales tax and 0% earned income tax, so local towns and schools are funded primarily through property taxes.' }]
  },
  {
    slug: 'new-jersey',
    name: 'New Jersey',
    abbr: 'NJ',
    effectivePropertyTaxRate: 0.0223,
    avgHomeInsuranceYearly: 1450,
    medianHomePrice: 525000,
    homesteadExemption: 'ANCHOR property tax relief program provides direct rebates ($1,500–$1,750) to qualifying homeowners.',
    closingNote: 'New Jersey carries the highest average effective property tax rate in the nation (2.23%), often adding $900+/month to a typical mortgage escrow.',
    faqs: [
      { question: 'How much are property taxes on a $500,000 home in New Jersey?', answer: 'At New Jersey\'s 2.23% average effective rate, property taxes on a $500,000 home average roughly $11,150/year ($929/month).' },
      { question: 'Does New Jersey offer property tax relief?', answer: 'Yes, New Jersey\'s ANCHOR program and Senior Freeze provide annual property tax rebates to eligible primary homeowners.' }
    ]
  },
  {
    slug: 'new-mexico',
    name: 'New Mexico',
    abbr: 'NM',
    effectivePropertyTaxRate: 0.0072,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 315000,
    homesteadExemption: '$2,000 head-of-family exemption plus 3% annual valuation cap.',
    closingNote: 'New Mexico caps annual residential valuation increases at 3% and maintains a moderate 0.72% effective property tax rate.',
    faqs: [{ question: 'Does New Mexico cap property tax assessment increases?', answer: 'Yes, residential property valuations in New Mexico cannot increase by more than 3% per year unless the home is sold or improved.' }]
  },
  {
    slug: 'new-york',
    name: 'New York',
    abbr: 'NY',
    effectivePropertyTaxRate: 0.0162,
    avgHomeInsuranceYearly: 1650,
    medianHomePrice: 465000,
    homesteadExemption: 'STAR (School Tax Relief) program provides substantial school property tax exemptions or credits.',
    closingNote: 'New York property taxes vary widely—upstate and suburban Long Island/Westchester counties carry high rates (~1.62% average), while NYC Class 1 homes have lower effective rates.',
    faqs: [{ question: 'What is the New York STAR property tax benefit?', answer: 'The Basic and Enhanced STAR programs reduce school property taxes for primary New York homeowners earning under program income limits.' }]
  },
  {
    slug: 'north-carolina',
    name: 'North Carolina',
    abbr: 'NC',
    effectivePropertyTaxRate: 0.0073,
    avgHomeInsuranceYearly: 1850,
    medianHomePrice: 345000,
    homesteadExemption: '50% or $25,000 exclusion for qualifying low-income seniors (65+) and disabled homeowners.',
    closingNote: 'North Carolina offers moderate 0.73% property taxes and competitive closing costs, making it popular for relocating homebuyers.',
    faqs: [{ question: 'How often are North Carolina homes reassessed?', answer: 'North Carolina counties are required to reappraise real property at least once every 8 years (many urban counties reappraise every 4 years).' }]
  },
  {
    slug: 'north-dakota',
    name: 'North Dakota',
    abbr: 'ND',
    effectivePropertyTaxRate: 0.0094,
    avgHomeInsuranceYearly: 2250,
    medianHomePrice: 275000,
    homesteadExemption: 'Primary Residence Credit provides up to $500 direct property tax reduction.',
    closingNote: 'North Dakota offers a $500 Primary Residence Credit alongside affordable home prices and moderate 0.94% property taxes.',
    faqs: [{ question: 'What is the North Dakota Primary Residence Credit?', answer: 'North Dakota provides an annual $500 credit directly against property taxes on owner-occupied primary residences.' }]
  },
  {
    slug: 'ohio',
    name: 'Ohio',
    abbr: 'OH',
    effectivePropertyTaxRate: 0.0143,
    avgHomeInsuranceYearly: 1450,
    medianHomePrice: 235000,
    homesteadExemption: '2.5% owner-occupied property tax rollback plus $26,200+ exemption for seniors/disabled.',
    closingNote: 'Ohio has affordable home prices ($235k median) and low insurance costs, balancing its 1.43% effective property tax rate.',
    faqs: [{ question: 'What is Ohio\'s 2.5% owner-occupancy credit?', answer: 'Owner-occupied homes in Ohio automatically receive a 2.5% reduction on qualifying property tax levies.' }]
  },
  {
    slug: 'oklahoma',
    name: 'Oklahoma',
    abbr: 'OK',
    effectivePropertyTaxRate: 0.0085,
    avgHomeInsuranceYearly: 3450,
    medianHomePrice: 215000,
    homesteadExemption: '$1,000 assessed value homestead exemption plus 3% cap on annual fair cash value growth.',
    closingNote: 'Oklahoma features low home prices and 0.85% property taxes, though severe storm risk makes hazard insurance one of the highest expenses in PITI.',
    faqs: [{ question: 'Why is homeowners insurance expensive in Oklahoma?', answer: 'Tornado and hail frequency in Oklahoma drives average homeowners insurance to ~$3,450/year.' }]
  },
  {
    slug: 'oregon',
    name: 'Oregon',
    abbr: 'OR',
    effectivePropertyTaxRate: 0.0088,
    avgHomeInsuranceYearly: 1250,
    medianHomePrice: 495000,
    homesteadExemption: 'Measure 50 caps annual Maximum Assessed Value growth at 3% per year.',
    closingNote: 'Under Oregon\'s Measure 50, taxable assessed value can only rise 3% annually, keeping property taxes moderate (0.88%) with no state sales tax.',
    faqs: [{ question: 'How does Oregon Measure 50 protect homeowners?', answer: 'Measure 50 permanently limits annual Maximum Assessed Value (MAV) increases to 3% per year regardless of market appreciation.' }]
  },
  {
    slug: 'pennsylvania',
    name: 'Pennsylvania',
    abbr: 'PA',
    effectivePropertyTaxRate: 0.0141,
    avgHomeInsuranceYearly: 1350,
    medianHomePrice: 275000,
    homesteadExemption: 'Act 1 Homestead Exclusion lowers school property taxes for approved primary residences.',
    closingNote: 'Pennsylvania combines moderate home prices and low insurance with 1.41% property taxes and a 2% combined realty transfer tax at closing.',
    faqs: [{ question: 'What is Pennsylvania\'s realty transfer tax?', answer: 'Pennsylvania charges a 1% state transfer tax plus typically 1% local transfer tax (2% total), usually split equally between buyer and seller.' }]
  },
  {
    slug: 'rhode-island',
    name: 'Rhode Island',
    abbr: 'RI',
    effectivePropertyTaxRate: 0.0132,
    avgHomeInsuranceYearly: 1750,
    medianHomePrice: 455000,
    homesteadExemption: 'Many cities (including Providence and Pawtucket) offer steep owner-occupied homestead exemptions.',
    closingNote: 'Check local municipal homestead exemptions in Rhode Island—cities like Providence cut owner-occupied rates by up to 40% compared to non-owner rates.',
    faqs: [{ question: 'Does Providence offer a homestead exemption?', answer: 'Yes, Providence and several other Rhode Island municipalities offer significant tax rate reductions for owner-occupied primary residences.' }]
  },
  {
    slug: 'south-carolina',
    name: 'South Carolina',
    abbr: 'SC',
    effectivePropertyTaxRate: 0.0052,
    avgHomeInsuranceYearly: 2250,
    medianHomePrice: 315000,
    homesteadExemption: 'Primary residences assessed at 4% (vs 6% for second homes) and exempt from school operating taxes.',
    closingNote: 'South Carolina offers massive tax savings for primary homeowners: a 4% assessment ratio and exemption from local school operating levies keeps effective rates near 0.52%.',
    faqs: [{ question: 'What is the South Carolina 4% legal residence tax rate?', answer: 'Owner-occupied primary homes in South Carolina are assessed at 4% of value and exempt from school operating taxes, cutting bills by over 60% compared to 6% second homes.' }]
  },
  {
    slug: 'south-dakota',
    name: 'South Dakota',
    abbr: 'SD',
    effectivePropertyTaxRate: 0.0108,
    avgHomeInsuranceYearly: 2350,
    medianHomePrice: 305000,
    homesteadExemption: 'Owner-occupied dwellings pay substantially lower school general fund rates than commercial/non-owner property.',
    closingNote: 'South Dakota has 0% state income tax, moderate 1.08% property taxes, and owner-occupied tax classifications.',
    faqs: [{ question: 'Do owner-occupied homes get a lower tax rate in South Dakota?', answer: 'Yes, owner-occupied residential properties pay a reduced school general fund levy compared to rentals or second homes.' }]
  },
  {
    slug: 'tennessee',
    name: 'Tennessee',
    abbr: 'TN',
    effectivePropertyTaxRate: 0.0055,
    avgHomeInsuranceYearly: 2150,
    medianHomePrice: 325000,
    homesteadExemption: 'Tax relief available for qualifying elderly, disabled, and disabled veteran homeowners.',
    closingNote: 'Tennessee pairs 0% state income tax with very low effective property taxes (0.55%) based on a 25% residential assessment ratio.',
    faqs: [{ question: 'How are residential properties assessed in Tennessee?', answer: 'Tennessee assesses residential real estate at 25% of appraised market value before applying county and city tax rates.' }]
  },
  {
    slug: 'texas',
    name: 'Texas',
    abbr: 'TX',
    effectivePropertyTaxRate: 0.0160,
    avgHomeInsuranceYearly: 3850,
    medianHomePrice: 345000,
    homesteadExemption: '$100,000 mandatory school district homestead exemption plus 10% annual appraisal cap.',
    closingNote: 'Texas has 0% state income tax, so schools and counties rely on property taxes (~1.60% effective), though the $100,000 school homestead exemption saves ~$1,200+/yr.',
    faqs: [
      { question: 'How much does the Texas $100,000 Homestead Exemption save?', answer: 'Texas exempts $100,000 of your home\'s value from school district property taxes, typically saving homeowners $1,100 to $1,400 every year.' },
      { question: 'Why is Texas PITI higher than the principal & interest alone?', answer: 'Because Texas property taxes (~1.60%) and homeowners insurance (~$3,850/yr) are both above the national average, escrow often makes up 30%+ of your monthly payment.' }
    ]
  },
  {
    slug: 'utah',
    name: 'Utah',
    abbr: 'UT',
    effectivePropertyTaxRate: 0.0052,
    avgHomeInsuranceYearly: 1250,
    medianHomePrice: 515000,
    homesteadExemption: '45% primary residential exemption—primary homes are taxed on only 55% of fair market value.',
    closingNote: 'Utah automatically exempts 45% of a primary residence\'s fair market value, keeping effective property taxes low (~0.52%) alongside low hazard insurance.',
    faqs: [{ question: 'How does Utah\'s 45% primary residential exemption work?', answer: 'Primary residences in Utah are taxed on only 55% of their assessed market value, cutting property tax bills nearly in half.' }]
  },
  {
    slug: 'vermont',
    name: 'Vermont',
    abbr: 'VT',
    effectivePropertyTaxRate: 0.0176,
    avgHomeInsuranceYearly: 1150,
    medianHomePrice: 385000,
    homesteadExemption: 'Income-based Property Tax Credit caps education taxes based on household income.',
    closingNote: 'Vermont has high headline property tax rates (~1.76%), but most primary residents qualify for income-adjusted Property Tax Credits on their state return.',
    faqs: [{ question: 'How does Vermont\'s Homestead Property Tax Credit work?', answer: 'Eligible Vermont homeowners with household income under statutory limits receive a direct credit applied to their municipal property tax bill.' }]
  },
  {
    slug: 'virginia',
    name: 'Virginia',
    abbr: 'VA',
    effectivePropertyTaxRate: 0.0079,
    avgHomeInsuranceYearly: 1550,
    medianHomePrice: 395000,
    homesteadExemption: 'Local senior and disabled veteran property tax exemptions.',
    closingNote: 'Virginia offers moderate 0.79% property taxes and reasonable homeowners insurance (~$1,550/yr), though Northern Virginia home prices are higher.',
    faqs: [{ question: 'Are Virginia property taxes assessed at 100% of market value?', answer: 'Yes, Virginia cities and counties assess real estate at 100% of estimated fair market value, with local tax rates set per $100 of value.' }]
  },
  {
    slug: 'washington',
    name: 'Washington',
    abbr: 'WA',
    effectivePropertyTaxRate: 0.0084,
    avgHomeInsuranceYearly: 1450,
    medianHomePrice: 595000,
    homesteadExemption: 'Senior and disabled homeowner property tax exemptions based on income.',
    closingNote: 'Washington pairs 0% state income tax with moderate 0.84% property taxes and a 1% annual levy growth cap for local taxing districts.',
    faqs: [{ question: 'Does Washington have a property tax limit?', answer: 'Yes, Washington limits local taxing districts to a 1% annual increase in total property tax revenue (excluding new construction and voter-approved levies).' }]
  },
  {
    slug: 'west-virginia',
    name: 'West Virginia',
    abbr: 'WV',
    effectivePropertyTaxRate: 0.0054,
    avgHomeInsuranceYearly: 1550,
    medianHomePrice: 165000,
    homesteadExemption: '$20,000 homestead exemption for seniors (65+) and permanently disabled homeowners.',
    closingNote: 'West Virginia features the lowest median home prices in the nation alongside a low 0.54% effective property tax rate.',
    faqs: [{ question: 'How are primary homes taxed in West Virginia?', answer: 'Owner-occupied residential properties are Class II properties taxed at half the rate of commercial or rental properties.' }]
  },
  {
    slug: 'wisconsin',
    name: 'Wisconsin',
    abbr: 'WI',
    effectivePropertyTaxRate: 0.0151,
    avgHomeInsuranceYearly: 1450,
    medianHomePrice: 305000,
    homesteadExemption: 'Lottery and Gaming Credit (~$200–$300) and First Dollar Credit for primary residences.',
    closingNote: 'Wisconsin has above-average property taxes (~1.51%), partially offset by moderate home prices, low insurance, and state lottery tax credits.',
    faqs: [{ question: 'What is Wisconsin\'s Lottery and Gaming Credit?', answer: 'Primary Wisconsin homeowners receive an automatic Lottery and Gaming Credit directly on their December property tax bill.' }]
  },
  {
    slug: 'wyoming',
    name: 'Wyoming',
    abbr: 'WY',
    effectivePropertyTaxRate: 0.0056,
    avgHomeInsuranceYearly: 1850,
    medianHomePrice: 355000,
    homesteadExemption: 'Homeowner property tax refund and 25% exemption on first $1M of fair market value.',
    closingNote: 'Wyoming offers 0% state income tax and a low 0.56% effective property tax rate backed by mineral extraction revenues.',
    faqs: [{ question: 'Why are Wyoming property taxes so low?', answer: 'Wyoming taxes residential property at 9.5% of fair market value and funds schools heavily through mineral severance taxes.' }]
  }
];

export function getStateMortgageInfo(slug: string): StateMortgageInfo | undefined {
  return US_STATES_MORTGAGE_DATA.find(s => s.slug.toLowerCase() === slug.toLowerCase());
}
