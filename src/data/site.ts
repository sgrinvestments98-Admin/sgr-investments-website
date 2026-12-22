// Central business details. Values in [square brackets] are still waiting on SGR.
export const site = {
  name: 'SGR Investments',
  tagline: 'Since 1998 · Chennai',
  legalName: 'SGR INVESTMENTS',
  address: 'No-14, 1st Floor, Raksha Complex, TM Maistry Street, Vannanthurai, Thiruvanmiyur, Chennai 600041',
  phone: '+91 98404 67989',
  phoneHref: 'tel:+919840467989',
  whatsapp: '919840467989',
  email: 'service@sgrinvestments.in',
  phones: [
    { label: '+91 98404 67989', href: 'tel:+919840467989' },
    { label: '+91 98401 75522', href: 'tel:+919840175522' },
    { label: '+91 99400 15144', href: 'tel:+919940015144' },
  ],
  portfolioUrl: '#', // [partner platform URL]
  hours: '[Mon–Sat, 10 am – 6 pm] · visits by appointment',
  arn: 'ARN-321706',
  arnValidTill: '13-Feb-2028',
  euin: '636921, 621698, 631114',
  sifCert: 'NISM Series V-D certified (Valid till: 18-Nov-2029)',
  social: {
    instagram: 'https://www.instagram.com/budgetbuddybalaji_/',
    youtube: 'https://www.youtube.com/@budgetbuddybalaji',
    facebook: 'https://www.facebook.com/share/19AmbcVfrw/',
    linkedin: 'https://www.linkedin.com/in/balaji-g-273478171',
    x: 'https://x.com/balajig88632262',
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

export const serviceCards = [
  { slug: 'mutual-funds', title: 'Mutual Funds & SIFs', short: 'SIPs, lump sums, STPs, SWPs and Specialised Investment Funds, across fund houses.', icon: 'trend' },
  { slug: 'insurance', title: 'Health & Term Insurance', short: 'Help comparing plans, understanding exclusions and waiting periods, and support at claim time.', icon: 'shield' },
  { slug: 'bonds', title: 'Bonds', short: 'Government and corporate bonds for investors who want regular income.', icon: 'doc' },
  { slug: 'corporate-fds', title: 'Corporate Fixed Deposits', short: 'Fixed-rate deposits with rated corporate issuers, with the risks spelt out.', icon: 'lock' },
  { slug: 'reits', title: 'REITs', short: 'Exposure to rent-earning real estate through exchange-listed REIT units.', icon: 'building' },
];

// Balaji's top 10. Covers live in /public/reels/<id>.jpg.
type Reel = { n: string; platform: 'Instagram' | 'YouTube' | 'Facebook'; url: string; embed?: string; cover?: string; title: string };
const ig = (id: string) => ({ platform: 'Instagram' as const, cover: `/reels/${id}.jpg`, url: `https://www.instagram.com/reel/${id}/`, embed: `https://www.instagram.com/reel/${id}/embed/` });
const yt = (id: string) => ({ platform: 'YouTube' as const, url: `https://www.youtube.com/shorts/${id}`, embed: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`, cover: `/reels/${id}.jpg` });
const fb = (id: string) => ({ platform: 'Facebook' as const, cover: `/reels/${id}.jpg`, url: `https://www.facebook.com/share/r/${id}/` });
const list: [Omit<Reel, 'n' | 'title'>, string][] = [
  [ig('DdgRZyET37F'), 'How compounding grows your SIP'],
  [ig('Dcya0x-qcHP'), 'SIP planning for couples'],
  [ig('Db0HbjsxjMo'), 'Step-up SIP: how it works'],
  [ig('DaIZYYGTMVR'), 'Choosing the right insurance for your family'],
  [ig('DctOlx5zqAG'), 'Combining investments for income and growth'],
  [ig('DfMuxezzE38'), 'Planning for your child’s future'],
  [yt('iiOv4Zmg9mQ'), '₹1 Crore Challenge: Build Wealth or Buy Luxury?'],
  [yt('wI4p7oytnhs'), 'Rich Mindset vs Poor Mindset'],
  [fb('1EqeSUfWya'), 'How long to reach ₹1 crore?'],
  [fb('1FHhdkgjMo'), 'Money Habits: Good, Bad & Ugly'],
];
export const reels: Reel[] = list.map(([r, title], i) => ({ ...r, title, n: String(i + 1).padStart(2, '0') }));
