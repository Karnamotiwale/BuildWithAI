/* ─────────────────────────────────────────
   DESIGN TOKENS
   ───────────────────────────────────────── */
export const COLORS = {
  bgPrimary: '#0F172A',
  bgAlt: '#1E293B',
  accent: '#3B82F6',
  purple: '#7C3AED',
  cta: '#F97316',
  ctaHover: '#EA580C',
  green: '#10B981',
  text: '#E2E8F0',
  muted: '#94A3B8',
  white: '#FFFFFF',
  cardBg: '#1E293B',
  cardBorder: '#334155',
};

export const ENROLLMENT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeZ4ZkPsfZFHvs31SUBXt1ioWnPV2gDqxK2SYWYseNjXgwt2w/viewform?usp=dialog';

/* ─────────────────────────────────────────
   HERO
   ───────────────────────────────────────── */
export const HERO_STATS = [
  { num: '2 hrs', label: 'Hours of Live Instruction' },
  { num: '1',     label: 'Real Portfolio Project' },
  { num: '100%',  label: 'Beginner Friendly' },
];

/* ─────────────────────────────────────────
   PROBLEM
   ───────────────────────────────────────── */
export const COMPARISON_ROWS = [
  ['Pre-recorded videos',             'Live instructor, every single session'],
  ['Theoretical sandbox assignments', 'Real websites visible on the internet'],
  ['Generic participation certificate','Portfolio of your own'],
  ['No instructor access',            'WhatsApp support throughout the program'],
];

/* ─────────────────────────────────────────
   PORTFOLIO
   ───────────────────────────────────────── */
export const PROJECTS = [
  {
    week: '2 Hours',
    icon: '🌐',
    title: 'Personal Portfolio Website',
    desc: 'A professional personal website with About, Skills, and Contact sections — built from scratch using HTML and CSS. Fully live on the internet.',
    tags: ['HTML', 'CSS', 'Layout Design'],
  },
];

/* ─────────────────────────────────────────
   CURRICULUM
   ───────────────────────────────────────── */
export const WEEKS = [
  {
    tag: 'Week 1', icon: '📐', title: 'Foundations',
    learns: 'How the internet works, HTML structure, CSS styling fundamentals',
    builds: 'Their first complete webpage, live on the internet',
    tools: 'VS Code, HTML5, CSS3',
    sessions: '5 sessions · 10 hours',
  },
  {
    tag: 'Week 2', icon: '🎨', title: 'Design & Layout',
    learns: 'Professional layouts, mobile-responsive design, color and typography basics',
    builds: 'Complete personal portfolio website',
    tools: 'CSS Flexbox/Grid, Google Fonts',
    sessions: '5 sessions · 10 hours',
  },
  {
    tag: 'Week 3', icon: '🤖', title: 'AI + Interactivity',
    learns: 'JavaScript basics, making pages interactive, using AI tools to write and debug code faster',
    builds: 'AI-powered business landing page',
    tools: 'JavaScript, ChatGPT/Claude for coding, Figma basics',
    sessions: '6 sessions · 12 hours',
  },
  {
    tag: 'Week 4', icon: '🎓', title: 'Final Project + Career',
    learns: 'Hosting websites live, presenting technical work, portfolio review',
    builds: 'Final interactive web app + complete portfolio',
    tools: 'GitHub Pages, Netlify',
    sessions: '6 sessions · 12 hours + Certificate Ceremony',
  },
];

export const CURRICULUM_STATS = [
  '22 Live Sessions',
  '44 Hours of Instruction',
  '3 Portfolio Projects',
  '1 Certificate',
];

/* ─────────────────────────────────────────
   INSTRUCTOR
   ───────────────────────────────────────── */
export const TECH_BADGES = ['HTML', 'CSS', 'JavaScript', 'React', 'AI Tools'];

export const TRUST_CARDS = [
  { icon: '🏆', title: 'Industry Experience', sub: 'Built for real clients' },
  { icon: '👨‍🏫', title: 'Small Cohorts',        sub: 'Max 20 students, real attention' },
  { icon: '💬', title: 'Always Available',     sub: 'WhatsApp support throughout' },
];

/* ─────────────────────────────────────────
   LOGISTICS
   ───────────────────────────────────────── */
export const LOGISTICS_TILES = [
  { icon: '📅', title: 'Duration',    val: '2 Hours · Starting Soon' },
  { icon: '⏰', title: 'Schedule',    val: 'Weekend · 6:00–8:00 PM IST' },
  { icon: '💻', title: 'Format',      val: '100% Live Online via Google Meet' },
];

export const REQUIREMENTS_ROWS = [
  ['Laptop or desktop computer',    'All learning materials and resources'],
  ['Stable internet connection',    ''],
  ['Basic English reading ability', 'Private WhatsApp support group'],
  ['No coding experience needed',   'Direct instructor access between sessions'],
];

/* ─────────────────────────────────────────
   PRICING
   ───────────────────────────────────────── */
export const STANDARD_FEATURES = [
  '22 live sessions',
  'Session recordings',
  '3 portfolio projects',
  'Completion certificate',
];

export const EARLYBIRD_FEATURES = [
  { text: '22 live instructor-led sessions' },
  { text: 'All session recordings (72-hour access)' },
  { text: 'Private WhatsApp support group' },
  { text: '3 real portfolio projects' },
  { text: 'Completion certificate' },
  { text: 'Bonus: Career Roadmap Session',   note: '₹999 value', isBonus: true },
  { text: 'Bonus: Freelance Starter Kit PDF', note: '₹499 value', isBonus: true },
  { text: 'Bonus: Weekly parent progress summary', isBonus: true },
];

/* ─────────────────────────────────────────
   FAQ
   ───────────────────────────────────────── */
export const FAQS = [
  {
    q: 'My child has never coded before. Is this really for beginners?',
    a: 'Completely. We assume zero prior knowledge. The program starts from the very first concept — what a webpage actually is — and builds methodically from there. Many students in our cohort will be opening a code editor for the very first time.',
  },
  {
    q: 'What device does my child need?',
    a: 'A laptop or desktop computer running Windows, Mac, or Linux. A tablet will not work for coding. A reliable internet connection is required for live sessions. No other equipment is needed — all software used is free.',
  },
  {
    q: 'My child is 13–14. Is it too early to learn this?',
    a: 'Not at all. Students aged 13–14 are often the most enthusiastic learners in the cohort. The curriculum is designed to be engaging and achievable for this age group — students build something they can show their friends within the very first week.',
  },
  {
    q: 'What happens after the program ends?',
    a: 'Students will have a solid, practical foundation in HTML, CSS, JavaScript, and AI-assisted development. We plan to launch an Advanced Cohort covering React and full-stack development. Graduates of the current cohort receive priority access.',
  },
  {
    q: 'Is the certificate recognized by schools or colleges?',
    a: 'The certificate is issued by the program and is shareable on LinkedIn and in school applications. The portfolio of a live project is far more valuable than any certificate — real work speaks louder than credentials at every stage of a career.',
  },
];

/* ─────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────── */
export const FOOTER_NAV = [,
  { label: 'About Instructor', href: '#instructor' },
  { label: 'FAQ',              href: '#faq' },
];

export const FOOTER_LEGAL = [
];

export const SOCIAL_LINKS = [
  { icon: '📷', label: 'Instagram', href: '#' },
  { icon: '💼', label: 'LinkedIn',  href: '#' },
  { icon: '▶️', label: 'YouTube',   href: '#' },
];
