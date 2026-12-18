// Content for the five service pages. Text in [square brackets] is waiting on SGR.
// FAQ answers were not visible in the design PDF; these are drafts for SGR to review.
export interface ServicePage {
  slug: string;
  title: string;
  eyebrow: string;
  heading: string;
  intro: string;
  art: string;
  helps: string[];
  steps: { t: string; d: string }[];
  goodToKnowTitle: string;
  goodToKnow: { t: string; d: string }[];
  note: string;
  faqs: { q: string; a: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'mutual-funds',
    title: 'Mutual Funds & SIFs',
    eyebrow: 'Services · Mutual funds',
    heading: 'SIPs and mutual funds, set up properly and followed up.',
    intro: 'We help you invest in schemes from leading fund houses through SIPs, lump sums and systematic transfer and withdrawal plans. We handle KYC and paperwork, track your SIPs and send you a periodic summary of what you hold.',
    art: 'Gold coin stacks',
    helps: [
      'SIPs from small monthly amounts, set up on your salary date',
      'Lump sum investments, spread out with an STP if you prefer',
      'Systematic withdrawal plans (SWP) for regular income later in life',
      'Specialised Investment Funds (SIFs): how they differ from regular funds, the higher minimum, the strategy and the risks',
      'KYC, nominee updates and all onboarding paperwork',
      'A periodic summary of your holdings and a yearly review call',
    ],
    steps: [
      { t: 'Tell us the goal', d: 'A home, a child’s education, retirement or tax saving. We note the amount and the timeline.' },
      { t: 'See the options', d: 'We walk you through suitable schemes with their costs, risks and the commission we earn.' },
      { t: 'Set it up', d: 'KYC, SIP mandates and nominees done for you, with every payment going straight to the fund house.' },
      { t: 'Stay on track', d: 'A yearly review, SIP step-ups when your income grows, and a call before you stop a SIP in a falling market.' },
    ],
    goodToKnowTitle: 'Before you invest',
    goodToKnow: [
      { t: 'Regular and direct plans', d: 'We distribute regular plans; our commission is paid by the fund house out of the scheme’s expense ratio. Direct plans are available from the AMC at a lower expense ratio.' },
      { t: 'Market risk', d: 'Fund values move with the markets and can fall. Equity funds suit goals that are five or more years away.' },
      { t: 'Exit loads and tax', d: 'Some schemes charge an exit load if you redeem early, and gains are taxed. We explain both before you invest.' },
    ],
    note: 'SGR Investments is an AMFI-registered Mutual Fund Distributor (ARN-321706, valid till 13-Feb-2028). Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. We distribute regular plans, in which our commission is paid by the AMC out of the scheme’s expense ratio. You can also invest in direct plans through the AMC at a lower expense ratio. Past performance may or may not be sustained in the future.',
    faqs: [
      { q: 'Can I start small?', a: 'Yes. Many schemes accept SIPs from a few hundred rupees a month. We help you start at an amount you can keep up, and step it up as your income grows.' },
      { q: 'Do you charge me a fee?', a: 'No. We do not charge you a separate fee. The fund house pays us a commission out of the scheme’s expense ratio on regular plans. We tell you what that commission is before you invest, and it is listed on our Commercial Disclosures page.' },
      { q: 'What is a Specialised Investment Fund?', a: 'A SIF is a SEBI-regulated product that sits between mutual funds and portfolio management services. It can use strategies regular funds cannot, needs a higher minimum investment, and carries its own risks. We explain whether it makes sense for you before you consider one.' },
      { q: 'What happens when markets fall?', a: 'Your fund values will fall too, sometimes sharply. We call you, walk through your goal and timeline, and help you decide with the facts in front of you rather than in a panic. For long-term goals, stopping a SIP in a fall often hurts more than it helps.' },
    ],
  },
  {
    slug: 'insurance',
    title: 'Health & Term Insurance',
    eyebrow: 'Services · Insurance',
    heading: 'Cover that works on the day you need it.',
    intro: 'We help you compare health and term insurance plans from the insurers we work with. We explain what is covered, what is excluded, the waiting periods and the claim process, and we stand with you at claim time and at every renewal. The decision on what to buy is yours.',
    art: 'Gold shield',
    helps: [
      'Health insurance for you, your family or your parents',
      'Term insurance sized to your income, loans and dependants',
      'A plain-language read of exclusions, waiting periods, room-rent limits and co-pays',
      'Help disclosing your health history correctly, so claims are not rejected later',
      'Support with paperwork when you make a claim',
      'Renewal reminders and a check that your cover still fits',
    ],
    steps: [
      { t: 'Understand your needs', d: 'Who needs cover, existing policies from work, health history and budget.' },
      { t: 'Compare plans', d: 'Side-by-side options from the insurers we work with ([list insurers]), with the trade-offs explained.' },
      { t: 'Apply', d: 'Proposal forms and medicals arranged, with the premium paid directly to the insurer.' },
      { t: 'Claims and renewals', d: 'We help you file claims and remind you before every renewal date.' },
    ],
    goodToKnowTitle: 'Before you buy',
    goodToKnow: [
      { t: 'Pay only the insurer', d: 'Premiums go to the insurer by cheque or online in the insurer’s name, never in cash and never to an individual.' },
      { t: 'Disclose honestly', d: 'Pre-existing conditions and habits must be declared on the proposal form. Non-disclosure is the most common reason claims are rejected.' },
      { t: 'Read the policy wording', d: 'Waiting periods, exclusions and sub-limits differ by plan. We point them out, but the policy document is what counts.' },
    ],
    note: 'IRDAI-licensed agent, licence no. [number], valid till [date]. Insurance is the subject matter of solicitation. Please pay premiums only to the insurer, by cheque or online in the insurer’s name.',
    faqs: [
      { q: 'My employer already covers me. Do I need my own policy?', a: 'Usually, yes. Employer cover ends when you change jobs or retire, and the sum insured is often too small for a family. A personal policy bought while you are healthy also builds up waiting-period credit for later.' },
      { q: 'How much term cover is enough?', a: 'A common starting point is enough to replace your income for the years your family depends on you, plus any loans. We work it out with your actual income, loans and dependants, not a rule of thumb.' },
      { q: 'Will you help if my claim is stuck?', a: 'Yes. We help you gather documents, follow up with the insurer, and if needed escalate to the insurer’s grievance cell, IRDAI’s Bima Bharosa portal or the Insurance Ombudsman.' },
    ],
  },
  {
    slug: 'bonds',
    title: 'Bonds',
    eyebrow: 'Services · Bonds',
    heading: 'Bonds for investors who want regular income.',
    intro: 'We help you look at government and corporate bonds. We explain the issuer’s credit rating, the maturity, the coupon and the yield, and how to exit before maturity, so you know what you are buying.',
    art: 'Gold bond certificate',
    helps: [
      'Government securities and state development loans',
      'Rated corporate bonds and PSU bonds',
      'How credit ratings, coupons and yields work in plain language',
      'Laddering bonds across maturities to match income needs',
      'What happens if you need to sell before maturity',
      'Help with the account opening and paperwork on the platform',
    ],
    steps: [
      { t: 'Your income need', d: 'How much regular income you want, when, and for how long.' },
      { t: 'Compare issues', d: 'Rating, maturity, coupon, yield and liquidity of suitable bonds, side by side.' },
      { t: 'You invest', d: 'You buy through [name and SEBI registration number of the broker or platform]; we explain the choices and help with the paperwork.' },
      { t: 'Track', d: 'Coupon dates, maturities and rating changes, with a reminder before money falls due.' },
    ],
    goodToKnowTitle: 'Before you invest',
    goodToKnow: [
      { t: 'Credit risk', d: 'If the issuer defaults, you can lose interest and capital. Lower ratings pay more because they carry more risk.' },
      { t: 'Interest-rate risk', d: 'Bond prices fall when interest rates rise. This matters if you sell before maturity.' },
      { t: 'Liquidity', d: 'Some bonds trade rarely, so selling early can take time or mean a lower price.' },
    ],
    note: 'Bonds carry credit, interest-rate and liquidity risk. A bond’s yield is not a guaranteed return if you sell before maturity or if the issuer defaults. Read the offer document and rating report before investing. Bonds are bought through [name and SEBI registration number of the broker or platform]; SGR Investments does not execute the transaction.',
    faqs: [
      { q: 'Is a bond’s yield guaranteed?', a: 'No. The coupon is fixed for most bonds, but you only earn the quoted yield if you hold to maturity and the issuer pays in full. Selling early or a default changes what you actually get.' },
      { q: 'How are bond returns taxed?', a: 'Interest is generally taxed at your income-tax slab rate. Gains on selling depend on the type of bond and how long you held it. Tax rules change, so check with your tax adviser; we explain the basics before you invest.' },
    ],
  },
  {
    slug: 'corporate-fds',
    title: 'Corporate Fixed Deposits',
    eyebrow: 'Services · Fixed deposits',
    heading: 'Corporate fixed deposits, with the risks spelt out.',
    intro: 'For investors who want a fixed interest rate over a chosen tenure, we help you place deposits with [issuers]. We share the issuer’s credit rating, rate, tenure and premature withdrawal terms before you decide.',
    art: 'Gold padlock',
    helps: [
      'Deposits with rated corporate and NBFC issuers',
      'Monthly, quarterly or cumulative interest options',
      'A side-by-side view of rating, rate, tenure and premature withdrawal terms',
      'Spreading deposits across issuers to limit risk',
      'Renewal reminders before maturity',
      'Help with forms, KYC and nominee details',
    ],
    steps: [
      { t: 'Your tenure and income need', d: 'How long the money can stay invested and whether you want regular interest.' },
      { t: 'Compare issuers', d: 'Credit rating, rate, tenure and early-exit rules, side by side.' },
      { t: 'Place the deposit', d: 'The application goes to the issuer, with payment made directly in the issuer’s name.' },
      { t: 'Before maturity', d: 'A reminder so you can renew, move or withdraw on time.' },
    ],
    goodToKnowTitle: 'Before you invest',
    goodToKnow: [
      { t: 'Not a bank deposit', d: 'Corporate and NBFC deposits are not covered by the deposit insurance that applies to bank deposits.' },
      { t: 'Credit risk', d: 'Higher rates usually mean higher risk. A rating can be downgraded during your tenure.' },
      { t: 'Early withdrawal', d: 'Premature withdrawal may not be allowed in the first months and usually carries a penalty.' },
    ],
    note: 'Corporate and NBFC deposits carry the credit risk of the issuer and are not insured like bank deposits. Rates change from time to time and are set by the issuer. Do not treat these deposits as risk-free.',
    faqs: [
      { q: 'Why is the rate higher than my bank FD?', a: 'Because the risk is higher. Corporate and NBFC deposits are not covered by deposit insurance, and the issuer’s ability to repay depends on its business. A higher rate is the compensation for that risk.' },
      { q: 'Can senior citizens get a better rate?', a: 'Many issuers offer senior citizens a slightly higher rate, often around 0.25 to 0.5 percentage points. We show you the current senior-citizen rate for each issuer before you invest.' },
    ],
  },
  {
    slug: 'reits',
    title: 'REITs',
    eyebrow: 'Services · REITs',
    heading: 'Real estate income, without buying a building.',
    intro: 'Real estate investment trusts are listed on stock exchanges and pass on income from rent-earning properties such as offices and malls. We explain the distributions, the price movements and the tax treatment. You buy through your own broker, [name and registration of your broker].',
    art: 'Gold office towers',
    helps: [
      'How REITs work and what they own',
      'Distributions: interest, dividend and capital repayment parts',
      'How REIT prices move on the exchange',
      'Tax treatment of each part of the distribution',
      'Help opening a demat and trading account if you need one',
      'Where REITs might sit next to your other investments',
    ],
    steps: [
      { t: 'Understand REITs', d: 'What you own, how income is earned and what can go wrong.' },
      { t: 'Compare REITs', d: 'Property type, occupancy, debt levels and distribution history.' },
      { t: 'Buy on the exchange', d: 'You buy through [name and registration of your broker], in your own demat account.' },
      { t: 'Track', d: 'Distribution dates and a yearly look at how your REIT units fit.' },
    ],
    goodToKnowTitle: 'Before you invest',
    goodToKnow: [
      { t: 'Price risk', d: 'REIT units trade on the exchange and their prices can fall as well as rise.' },
      { t: 'Income is not fixed', d: 'Distributions depend on rents and occupancy and are not guaranteed.' },
      { t: 'Tax', d: 'Different parts of a distribution are taxed differently. Check with your tax adviser.' },
    ],
    note: 'REIT units are traded on exchanges and their prices can fall as well as rise. Distributions are not guaranteed. Read the offer document and risk factors before investing. REIT purchases are made by you through [name and registration of the broker]; SGR Investments does not execute the transaction.',
    faqs: [
      { q: 'How much do I need to start?', a: 'REITs trade in units on the exchange, and you can usually buy a single unit, so the starting amount is the price of one unit plus brokerage. You need a demat and trading account.' },
      { q: 'Is a REIT the same as buying property?', a: 'No. You own units of a trust that owns many properties, not a building yourself. You get a share of rental income and can sell on the exchange, but you have no say in the property and the unit price moves with the market.' },
    ],
  },
];
