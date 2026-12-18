// Central business details. Values in [square brackets] are still waiting on SGR.
export const site = {
  name: 'SGR Investments',
  tagline: 'Since 1998 · Chennai',
  legalName: '[Legal entity name]',
  address: 'No-14, 1st Floor, Raksha Complex, TM Maistry Street, Vannanthurai, Thiruvanmiyur, Chennai 600042',
  phone: '+91 98404 67989',
  phoneHref: 'tel:+919840467989',
  whatsapp: '919840467989',
  email: 'sgrinvestments@outlook.com',
  portfolioUrl: '#', // [partner platform URL]
  hours: '[Mon–Sat, 10 am – 6 pm] · visits by appointment',
  arn: 'ARN-321706',
  arnValidTill: '13-Feb-2028',
  euin: '636921, 621698, 631114',
  irdaiLicence: '[number]',
  irdaiValidTill: '[dd-mmm-yyyy]',
  sifCert: 'NISM Series V-D certified (Valid till: 12-Oct-2029)',
  grievance: '[name, email]',
  social: {
    instagram: 'https://www.instagram.com/budgetbuddybalaji_/',
    youtube: '#', // [channel URL]
    facebook: '#', // [page URL]
  },
};

export const waLink = (text = 'Hi SGR Investments, I would like some help with my investments.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Reels', href: '/reels' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const services = [
  { slug: 'mutual-funds', title: 'Mutual Funds & SIFs' },
  { slug: 'insurance', title: 'Health & Term Insurance' },
  { slug: 'bonds', title: 'Bonds' },
  { slug: 'corporate-fds', title: 'Corporate Fixed Deposits' },
  { slug: 'reits', title: 'REITs' },
];

export const legal = [
  { label: 'Commercial Disclosures', href: '/disclosures' },
  { label: 'Grievance Redressal', href: '/grievance-redressal' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
];
