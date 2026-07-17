// Central place for all dummy content so it's easy to swap later.

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const SERVICES = [
  {
    id: 'web',
    index: '01',
    title: 'Web Development',
    tag: 'Web',
    accent: '#8b7bff',
    short: 'Fast, scalable, conversion-focused websites and web apps.',
    description:
      'We design and engineer high-performance web experiences — from marketing sites to complex SaaS dashboards — built on modern frameworks with pixel-perfect motion and rock-solid architecture.',
    deliverables: [
      'Marketing & landing pages',
      'SaaS dashboards & portals',
      'Headless CMS & e-commerce',
      'Design systems & component libraries',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node', 'Tailwind', 'GSAP'],
  },
  {
    id: 'android',
    index: '02',
    title: 'Android Development',
    tag: 'Mobile',
    accent: '#c6ff5e',
    short: 'Native-feeling Android apps people keep on their home screen.',
    description:
      'From concept to Play Store, we build fluid, reliable Android applications with delightful micro-interactions, offline-first data, and analytics baked in from day one.',
    deliverables: [
      'Native Kotlin apps',
      'Cross-platform (Flutter / RN)',
      'Play Store launch & ASO',
      'Push, analytics & CI/CD',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Flutter', 'Firebase', 'GraphQL'],
  },
  {
    id: 'ads',
    index: '03',
    title: 'Running Ads',
    tag: 'Growth',
    accent: '#4de3ff',
    short: 'Performance campaigns engineered around real revenue.',
    description:
      'We plan, launch, and optimize paid campaigns across Meta, Google, and TikTok — pairing sharp creative with relentless testing so every dollar is tracked to outcomes.',
    deliverables: [
      'Meta, Google & TikTok ads',
      'Creative testing & UGC',
      'Landing page CRO',
      'Attribution & reporting',
    ],
    stack: ['Meta Ads', 'Google Ads', 'GA4', 'Looker', 'A/B Testing'],
  },
  {
    id: 'web3',
    index: '04',
    title: 'Web3 Development',
    tag: 'Web3',
    accent: '#ff7bd0',
    short: 'Smart contracts and dApps that are secure by design.',
    description:
      'We ship audited smart contracts, token systems, and slick dApp frontends — bridging on-chain logic with experiences that feel as smooth as any modern web app.',
    deliverables: [
      'Smart contracts & audits',
      'Token & NFT systems',
      'dApp frontends & wallets',
      'On-chain integrations',
    ],
    stack: ['Solidity', 'Hardhat', 'Ethers.js', 'Wagmi', 'IPFS'],
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    body: 'We dig into your goals, users, and market. Workshops, audits, and research turn fuzzy ambitions into a sharp, measurable plan.',
  },
  {
    step: '02',
    title: 'Design',
    body: 'Strategy becomes tangible. We craft the flows, interfaces, and motion language — validated with prototypes before a line of code is written.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'Our engineers turn design into clean, scalable, tested code. You watch it come alive with weekly demos and total transparency.',
  },
  {
    step: '04',
    title: 'Launch & Scale',
    body: 'We ship, measure, and iterate. Post-launch we optimize performance, growth, and conversion so the orbit keeps rising.',
  },
]

export const STATS = [
  { value: 120, suffix: '+', label: 'Products shipped' },
  { value: 38, suffix: 'M', prefix: '$', label: 'Revenue driven' },
  { value: 4.9, suffix: '/5', label: 'Client rating', decimals: 1 },
  { value: 14, suffix: '', label: 'Countries served' },
]

export const CLIENTS = [
  'Nova Labs',
  'Quantly',
  'Peakform',
  'Hyperion',
  'Lumen',
  'Vertex',
  'Kinetic',
  'Northwind',
  'Solaris',
  'Driftly',
]

export const PROJECTS = [
  {
    id: 'p1',
    title: 'Nebula Finance',
    category: 'Web3 · Web',
    year: '2025',
    accent: '#8b7bff',
    blurb: 'A DeFi dashboard and audited staking contracts driving $12M TVL.',
  },
  {
    id: 'p2',
    title: 'Peakform',
    category: 'Android · Growth',
    year: '2025',
    accent: '#c6ff5e',
    blurb: 'A fitness app with 4.8★ rating and a 3.2x paid-acquisition ROAS.',
  },
  {
    id: 'p3',
    title: 'Lumen Studio',
    category: 'Web',
    year: '2024',
    accent: '#4de3ff',
    blurb: 'An award-shortlisted portfolio with buttery scroll-driven motion.',
  },
  {
    id: 'p4',
    title: 'Driftly',
    category: 'Growth · Web',
    year: '2024',
    accent: '#ff7bd0',
    blurb: 'Scaled a travel startup from 0 to 80k MRR with paid + CRO.',
  },
  {
    id: 'p5',
    title: 'Vertex OS',
    category: 'Web · SaaS',
    year: '2024',
    accent: '#8b7bff',
    blurb: 'A complex analytics platform rebuilt for speed and clarity.',
  },
  {
    id: 'p6',
    title: 'Solaris NFT',
    category: 'Web3',
    year: '2023',
    accent: '#ffb14d',
    blurb: 'A gas-optimized NFT drop that sold out in under 9 minutes.',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Growth Orbit rebuilt our web app and it finally feels like the product we always described. Speed, polish, and zero drama.',
    name: 'Sarah Whitman',
    role: 'CPO, Quantly',
  },
  {
    quote:
      'The ad team treats our budget like their own money. ROAS went up 3x in one quarter and the reporting is crystal clear.',
    name: 'Diego Ramirez',
    role: 'Founder, Driftly',
  },
  {
    quote:
      'Their Web3 engineers actually understand security. The audit was painless and the dApp is gorgeous.',
    name: 'Amara Okafor',
    role: 'CEO, Nebula Finance',
  },
]

export const FAQS = [
  {
    q: 'What services does Growth Orbit offer?',
    a: 'We cover the full digital lifecycle: web development, Android app development, paid advertising, and Web3 / smart-contract development. You can engage us for a single service or an end-to-end build.',
  },
  {
    q: 'How does a typical project start?',
    a: 'Every engagement begins with a discovery phase — a short paid or complimentary sprint where we align on goals, scope, and success metrics before committing to a full timeline and quote.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most projects run between 4 and 12 weeks depending on scope. Landing pages ship in days; complex apps and dApps take longer. We work in weekly milestones so you always know where things stand.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Absolutely. A large part of our work is helping founders get from idea to launch, then scaling what works with paid growth and iterative product improvements.',
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes. We offer retainers for maintenance, growth, and optimization — from performance monitoring and A/B testing to feature development and campaign management.',
  },
  {
    q: 'How do we get started?',
    a: 'Head to the contact page and tell us a little about your project. We reply within one business day and set up a discovery call.',
  },
]

export const FOUNDER = {
  name: 'Ethan Cole',
  role: 'Founder & CEO',
  bio: 'With over a decade shipping products across startups and enterprise, I started Growth Orbit on one belief: great design, solid engineering, and sharp marketing should live under one roof. Too many teams hand off between silos and lose the plot. We keep strategy, craft, and growth in a single orbit — so the thing we build actually moves your business.',
}

export const SOCIALS = [
  { label: 'Twitter / X', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Dribbble', href: '#' },
  { label: 'GitHub', href: '#' },
]

export const CONTACT = {
  email: 'hello@growthorbit.studio',
  phone: '+1 (415) 555-0117',
  location: 'Remote-first · San Francisco, CA',
}
