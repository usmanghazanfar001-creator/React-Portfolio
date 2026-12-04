// All copy and data here is sourced directly from the original portfolio content.
// Nothing invented: numbers below are literal counts of the real lists in this file.

export const PROFILE = {
  name: 'Usman Ghazanfar',
  firstName: 'Usman',
  lastName: 'Ghazanfar',
  title: 'AI Engineer & Data Enthusiast',
  location: 'Faisalabad, Pakistan',
  // Canonical origin. When NOVIQO gets its own domain, set SITE_URL in Vercel (e.g. https://noviqo.com) and redeploy:
  // canonicals, sitemap, robots, Open Graph and JSON-LD all follow it. No trailing slash.
  siteUrl: ((typeof process !== 'undefined' && process.env && process.env.SITE_URL) || 'https://usmanghazanfar.vercel.app').replace(/\/+$/, ''),
  tagline:
    'Building intelligent applications, AI-powered systems and data-driven solutions using Python, Machine Learning, Generative AI and modern database technologies.',
  email: 'Usmanghazanfar100@gmail.com',
  phone: '+92 305 9612867',
  whatsapp: '+92 305 9612867',
  whatsappLink: 'https://wa.me/923059612867',
  linkedin: 'https://www.linkedin.com/in/usman-ghazanfar',
  linkedinLabel: 'linkedin.com/in/Usman-ghazanfar',
  github: 'https://github.com/usmanghazanfar001-creator',
  githubLabel: 'github.com/usmanghazanfar001-creator',
  fiverr: 'https://www.fiverr.com/afidevelopers?public_mode=true',
  openToWork: true,
};

// Hero copy. The h1 is the NOVIQO logo (with alt text) plus a screen-reader suffix: "NOVIQO Technologies — IT & Technology Solutions".
export const HERO = {
  kicker: 'IT & technology solutions',
  headline: 'NOVIQO Technologies',
  headlineRest: 'IT & Technology Solutions',
  lead: 'IT and technology solutions to innovate, automate and grow.',
  support:
    'NOVIQO Technologies delivers web development, cloud solutions, AI & automation, data solutions and IT consulting. Founded and led by Usman Ghazanfar.',
  badges: ['Python', 'Machine Learning', 'Generative AI', 'AI Agents', 'LangGraph', 'SQL'],
};

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Work' },
  { href: '#skills', label: 'Technology' },
  { href: '#about', label: 'About' },
  { href: '#founder', label: 'Founder' },
  { href: '#contact', label: 'Contact' },
];

export const ABOUT = {
  intro: [
    "I'm Usman Ghazanfar, founder of NOVIQO Technologies, based in Faisalabad, Pakistan. I'm pursuing an Associate Degree in Artificial Intelligence (ADP-AI) at Punjab Group of Colleges, expected in 2027.",
    "I'm developing practical skills in Python, AI and Machine Learning, and I enjoy turning them into working software: a LangGraph multi-agent store manager, an AI caption generator for Roman Urdu creators and a Flask learning app for discrete mathematics.",
    "I'm now expanding into Database Administration and Big Data Engineering. My goal is to become an AI and Data Engineering professional.",
  ],
  highlights: [
    { icon: 'Briefcase', text: 'Founder of NOVIQO Technologies' },
    { icon: 'GraduationCap', text: 'Associate Degree in Artificial Intelligence (ADP-AI), expected 2027' },
    { icon: 'MapPin', text: 'Based in Faisalabad, Pakistan' },
    { icon: 'Briefcase', text: 'Working at SKILL SIDER' },
    { icon: 'Handshake', text: 'Open to work and collaboration' },
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'AI Agents & Automation',
    'Database Administration',
    'Big Data Engineering',
    'Python Development',
  ],
};

// Stats are literal counts derived from the real data below — nothing estimated.
export const STATS = [
  { label: 'Projects Built', value: 7, suffix: '' },
  { label: 'Core Technologies', value: 16, suffix: '+' },
  { label: 'Services Offered', value: 6, suffix: '' },
];

// `items`    = skills already used in the projects on this site (established).
// `learning` = technologies currently being studied. Move a name from `learning` to `items` once you have used it in real work.
export const SKILL_GROUPS = [
  {
    key: 'programming',
    title: 'Programming & Computer Science',
    description: 'The core languages and fundamentals behind everything I build.',
    icon: 'Code2',
    items: ['Python', 'C++', 'JavaScript'],
    learning: ['OOP', 'Data Structures & Algorithms'],
  },
  {
    key: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Intelligent systems, models and the maths behind them.',
    icon: 'BrainCircuit',
    items: ['Machine Learning', 'Data Analysis', 'Search Algorithms'],
    learning: ['Scikit-learn', 'NumPy', 'Pandas', 'TensorFlow', 'PyTorch'],
  },
  {
    key: 'genai',
    title: 'Generative AI & Agents',
    description: 'LLM-powered applications, agents and automation.',
    icon: 'Sparkles',
    items: ['OpenAI API', 'LangChain', 'LangGraph', 'AI Agents', 'AI Automation', 'n8n'],
    learning: ['Gemini API', 'RAG', 'Vector Databases'],
  },
  {
    key: 'dba',
    title: 'Database Administration',
    description: 'Storing, designing and protecting data.',
    icon: 'Database',
    items: ['SQL (SQLite)'],
    learning: ['PostgreSQL', 'MySQL', 'Database Design', 'Normalization', 'Backup & Recovery', 'Query Optimization', 'Database Security'],
  },
  {
    key: 'bigdata',
    title: 'Big Data Engineering',
    description: 'Moving and processing data at scale.',
    icon: 'Layers',
    items: [],
    learning: ['Apache Hadoop', 'Apache Spark', 'Apache Kafka', 'ETL/ELT', 'Data Pipelines', 'Data Warehousing'],
  },
  {
    key: 'backend',
    title: 'Backend & Development Tools',
    description: 'Frameworks and tooling used to ship and run projects.',
    icon: 'Wrench',
    items: ['Flask', 'API Integration', 'React', 'Next.js', 'Tailwind CSS', 'GitHub', 'Vercel'],
    learning: ['FastAPI', 'Docker', 'Linux'],
  },
];

export const SERVICES = [
  {
    key: 'ai-automation',
    title: 'AI Automation',
    icon: 'Sparkles',
    description:
      'Automating repetitive business processes with AI-driven pipelines, so teams spend less time on manual work.',
    points: ['Process automation', 'AI-driven pipelines', 'Reduced manual work'],
  },
  {
    key: 'ai-agents',
    title: 'AI Agents',
    icon: 'BrainCircuit',
    description:
      'Designing and deploying autonomous AI agents built on LangChain and LangGraph for research, support and analytics.',
    points: ['LangChain / LangGraph', 'Task orchestration', 'Autonomous workflows'],
  },
  {
    key: 'web-development',
    title: 'Web Development',
    icon: 'Code2',
    description:
      'Building fast, responsive websites and web apps with React, Next.js and modern front-end engineering.',
    points: ['React & Next.js', 'Responsive UI', 'Clean, scalable code'],
  },
  {
    key: 'portfolio-websites',
    title: 'Modern Portfolio Websites',
    icon: 'LayoutTemplate',
    description:
      'Premium, animated portfolio sites that present your work with a professional, memorable first impression.',
    points: ['Animated interfaces', 'Personal branding', 'Mobile-first design'],
  },
  {
    key: 'business-websites',
    title: 'Business Websites',
    icon: 'Building2',
    description:
      'Conversion-focused business and listing websites — from real estate to SaaS — built with SEO in mind.',
    points: ['Conversion-focused UI', 'SEO best practices', 'Content strategy'],
  },
  {
    key: 'workflow-automation',
    title: 'Workflow Automation',
    icon: 'Workflow',
    description:
      'Connecting tools and platforms with n8n so store and business operations run with less manual effort.',
    points: ['n8n workflows', 'API integrations', 'Shopify automation'],
  },
];

export const PROJECTS = [
  {
    key: 'ma-fabrics',
    tier: 'supporting',
    demo: 'https://ma-fabrics.vercel.app/',
    github: null,
    flow: ['Next.js storefront', 'Cart & accounts', 'Order tracking'],
    badge: 'Case — E-commerce',
    title: 'MA Fabrics – Premium Fabric Store',
    category: 'Web',
    kind: 'E-commerce',
    filters: ['Web Development', 'E-commerce'],
    featured: 5,
    tags: ['Next.js', 'E-commerce', 'UI/UX'],
    description:
      'A premium online storefront for a Lahore-based textile and suiting brand, with shop, collections, gallery and fabric videos.',
    problem:
      'A Pakistani fabric brand needed an elegant online presence where customers could browse suiting by category and color, see the fabric in motion, and get help choosing.',
    solution:
      'Designed and built a modern Next.js storefront with a shop, curated collections, a photo gallery and fabric videos, plus customer accounts, cart, order tracking and a WhatsApp button for personal fabric advice.',
    features: ['Shop & curated collections', 'Gallery and fabric videos', 'Cart, accounts & order tracking', 'WhatsApp fabric-advice contact'],
    link: 'https://ma-fabrics.vercel.app/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'real-estate',
    tier: 'supporting',
    demo: 'https://hussnainestateadvisor.com/',
    github: null,
    flow: ['Property search', 'Listing pages', 'SEO from launch'],
    badge: 'Case — Real Estate',
    title: 'Hussnain Estate Advisor – Real Estate Website',
    category: 'Web',
    kind: 'Web App',
    filters: ['Web Development'],
    featured: 4,
    tags: ['Web Development', 'SEO', 'UI/UX'],
    description:
      'A full real estate listing website featuring property search, detailed listing pages, and a clean, conversion-focused UI.',
    problem:
      'Property seekers needed a fast, clear way to search and browse real estate listings online.',
    solution:
      'Designed and developed a full real estate listing website with property search, detailed listing pages, and a clean, conversion-focused UI — applying SEO best practices to improve search visibility from launch.',
    features: ['Property search', 'Detailed listing pages', 'Conversion-focused UI', 'SEO optimized from launch'],
    link: 'https://hussnainestateadvisor.com/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'discrete-solver',
    tier: 'featured',
    demo: 'https://descretiq.online/',
    github: null,
    flow: ['Logic, sets, relations', 'Flask + SQLite', 'Quizzes & PDF export', 'Admin dashboard'],
    badge: 'Case — Flask',
    title: 'Descretiq – Discrete Mathematics Calculator',
    category: 'Web',
    kind: 'Education',
    filters: ['Web Development', 'Education'],
    featured: 3,
    tags: ['Python', 'Flask', 'SQLite'],
    description:
      'A full-stack educational web application covering logic, sets, relations, functions, combinatorics and number theory.',
    problem:
      'Students needed an accessible tool to practice and verify discrete mathematics problems with instant feedback.',
    solution:
      'Built a full-stack educational web application using Python, Flask and SQLite, covering logic, sets, relations, functions, combinatorics and number theory — with quizzes, PDF export and an admin dashboard.',
    features: ['Logic, sets & relations solvers', 'Combinatorics & number theory', 'Quizzes with PDF export', 'Admin dashboard'],
    link: 'https://descretiq.online/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'lafzaly',
    tier: 'featured',
    demo: 'https://lafzaly.xyz/',
    github: null,
    flow: ['Topic or video', 'Roman Urdu AI', 'Hook, caption & hashtags', 'SRT / VTT / MP4 export'],
    badge: 'Case — AI Web App',
    title: 'Lafzaly – Roman Urdu Caption Generator',
    category: 'AI',
    kind: 'AI Web App',
    filters: ['AI & Automation', 'Web Development', 'SaaS'],
    featured: 2,
    tags: ['AI', 'Roman Urdu', 'Captions', 'Subtitles'],
    description:
      'AI-powered Roman Urdu captions and subtitles for Pakistani creators. Describe a topic or upload a video, and Lafzaly writes the hook, caption, call to action and hashtags the way your audience actually talks.',
    problem:
      'Pakistani creators need captions and subtitles that sound the way their audience really speaks, in Roman Urdu mixed with English, not stiff word-for-word translations.',
    solution:
      'Built Lafzaly, a web app that writes hooks, captions, CTAs and hashtags in natural Roman Urdu, Urdu or English from a topic, and turns an uploaded video or voice note into timestamped, editable subtitles with animated caption styles. It is tuned for Instagram, TikTok, YouTube Shorts, Facebook, LinkedIn and X.',
    features: [
      'Roman Urdu, Urdu and English output',
      'Text-to-caption and video-to-subtitle workflows',
      'Timestamped, editable subtitles with animated caption styles',
      'SRT, VTT and captioned-video export',
      'Free plan, Pro plan and a developer API',
    ],
    link: 'https://lafzaly.xyz/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'ai-development',
    tier: 'other',
    demo: null,
    github: null,
    flow: ['Your idea', 'Build', 'Automate', 'Optimize'],
    badge: 'Service — AI Development',
    title: 'AI Development & Automation',
    category: 'AI',
    kind: 'AI Service',
    filters: ['AI & Automation'],
    featured: 7,
    tags: ['OpenAI', 'n8n', 'AI Agents', 'Python'],
    description:
      'AI development and automation: OpenAI integration, AI chatbots and agents, n8n and workflow automation, and custom AI solutions built with Python, Node.js and the ChatGPT API.',
    problem:
      'Businesses and creators have ideas for AI features and automations but need them designed, built and connected to the tools they already use.',
    solution:
      'I design and build AI solutions end to end: OpenAI and ChatGPT API integrations, chatbots and agents, and workflow automations in n8n, Make or Zapier.',
    features: ['OpenAI integration', 'AI chatbots & agents', 'n8n and workflow automation', 'Custom AI solutions'],
    link: `${PROFILE.siteUrl}/services/ai-automation`,
    linkLabel: 'View service',
    linkType: 'service',
  },
  {
    key: 'weatheriq',
    tier: 'supporting',
    demo: 'https://weathercatch.vercel.app/',
    github: null,
    flow: ['City or location', 'WeatherAPI.com', 'Forecast & air quality'],
    badge: 'Case — Weather App',
    title: 'WeatherIQ – Weather Forecast Web App',
    category: 'Web',
    kind: 'Web App',
    filters: ['Web Development'],
    featured: 6,
    tags: ['Next.js', 'Weather API', 'SEO', 'UI/UX'],
    description:
      'A fast weather web app with current conditions, hourly and daily forecasts, and air quality for locations worldwide.',
    problem:
      'People need a quick, clear way to check accurate weather for any city without signing up or wading through clutter.',
    solution:
      'Built WeatherIQ, a responsive Next.js weather app powered by WeatherAPI.com. Users can search any city, region, country or postal code, or use their location, and see current conditions, hourly and daily forecasts and air quality — with light/dark themes and °C/°F units.',
    features: [
      'Search by city, region, country or postal code',
      'Current conditions, hourly & daily forecasts',
      'Air quality (PM2.5, PM10) in plain language',
      'Light/dark themes and °C/°F toggle',
      'Favorites & recent searches saved locally, no account needed',
    ],
    link: 'https://weathercatch.vercel.app/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'ai-ecommerce',
    tier: 'featured',
    demo: null,
    github: 'https://github.com/usmanghazanfar001-creator/AI-E-Commerce-Store-Manager',
    flow: ['LangGraph', 'Specialised agents', 'Shopify store'],
    badge: 'Case — E-commerce',
    title: 'AI E-Commerce Store Manager',
    category: 'AI',
    kind: 'AI',
    filters: ['AI & Automation', 'E-commerce'],
    featured: 1,
    tags: ['LangChain', 'LangGraph', 'AI Agents', 'Shopify'],
    description:
      'An AI-powered e-commerce automation platform orchestrating specialized agents across a Shopify store.',
    problem:
      'Online store owners spend significant manual effort on product research, SEO, listings, support and analytics.',
    solution:
      'Built an AI-powered e-commerce automation platform using LangGraph and LangChain to orchestrate specialized agents for product research, SEO, listing generation, customer support, analytics and Shopify store management.',
    features: ['Multi-agent orchestration', 'Automated SEO & listings', 'AI customer support', 'Store analytics'],
    link: 'https://github.com/usmanghazanfar001-creator/AI-E-Commerce-Store-Manager',
    linkLabel: 'GitHub Repository',
    linkType: 'github',
  },
  {
    key: 'shopify-automation',
    tier: 'other',
    demo: null,
    github: null,
    flow: ['Store operations', 'AI automation', 'Less manual work'],
    badge: 'Case — Shopify',
    title: 'Shopify Management Automation',
    category: 'Automation',
    kind: 'Automation',
    filters: ['AI & Automation', 'E-commerce'],
    tags: ['Shopify', 'AI Automation'],
    description:
      'An AI-powered Shopify management system that automates repetitive e-commerce operations.',
    problem:
      'Repetitive Shopify store operations were consuming time that could go toward growth.',
    solution:
      'Designed an AI-powered Shopify management system to automate repetitive e-commerce operations, reduce manual work, and help store owners manage their businesses more efficiently.',
    features: ['Automated store operations', 'Reduced manual workload', 'Efficiency-focused workflows'],
    link: null,
    linkLabel: null,
    linkType: null,
  },
];

// Planned projects: placeholders only. They are NOT completed work, so they are kept out of PROJECTS,
// the JSON-LD project list and the /portfolio page. Add real details here once development starts.
export const PLANNED_PROJECTS = [
  { key: 'ai-database-assistant', title: 'AI Database Assistant', status: 'Planned' },
  { key: 'big-data-analytics', title: 'Big Data Analytics Platform', status: 'Planned' },
  { key: 'ml-prediction-system', title: 'Machine Learning Prediction System', status: 'Planned' },
];

export const PROJECT_FILTERS = ['All', 'AI & Automation', 'Web Development', 'E-commerce', 'SaaS', 'Education'];

export const TIMELINE = [
  {
    key: 'experience-skillsider',
    type: 'experience',
    date: 'Nov 2025 — Nov 2027',
    title: 'Tech & Marketing Operations Assistant',
    place: 'SKILL SIDER · Faisalabad, Pakistan',
    bullets: [
      'Support SEO, online marketing and web development initiatives.',
      'Assist with digital marketing and day-to-day operations.',
      'Prepare documentation and reports in Microsoft Office.',
      'Organize data and streamline team workflows.',
      'Contribute to technology-driven solutions for the business.',
    ],
  },
  {
    key: 'education-pgc',
    type: 'education',
    date: 'Expected 2027',
    title: 'Associate Degree in Artificial Intelligence',
    place: 'Punjab Group of Colleges · Faisalabad',
    bullets: [
      'AI Fundamentals',
      'Mathematics for AI',
      'Computer Science Concepts',
      'Problem Solving Techniques',
      'Data Analysis',
      'Intelligent Systems',
    ],
  },
];

// "Why work with me": built only from facts already on the site (no invented testimonials or numbers).
export const WHY_WORK = [
  { icon: 'BrainCircuit', title: 'AI + web development skill set', text: 'I combine AI engineering with modern web development, so one person can design the intelligence and the product around it.' },
  { icon: 'Workflow', title: 'Practical automation experience', text: 'Built a LangChain and LangGraph multi-agent store manager and a Shopify management system that reduce repetitive manual work.' },
  { icon: 'Search', title: 'SEO-aware website building', text: 'Websites are built with search in mind from the start: structure, speed and metadata, not an afterthought.' },
  { icon: 'Briefcase', title: 'Digital marketing and web experience', text: 'At SKILL SIDER I support SEO, online marketing and web development, so I build with both engineering and growth in mind.' },
  { icon: 'Target', title: 'Usable, conversion-focused products', text: 'The focus is on products people actually use, with clear journeys that turn visitors into enquiries and customers.' },
];

export const EDUCATION = TIMELINE.filter((t) => t.type === 'education');
export const EXPERIENCE = TIMELINE.filter((t) => t.type === 'experience');

// ---------------------------------------------------------------------------
// NOVIQO Technologies: company identity. The brand sheet (logo, tagline, five service areas) is the source.
// Nothing here states a founding year, team size, client count or registration: add those only when they are real.
export const COMPANY = {
  name: 'NOVIQO Technologies',
  shortName: 'NOVIQO',
  tagline: 'Innovate · Automate · Grow',
  founder: PROFILE.name,
  founderTitle: 'Founder, NOVIQO Technologies',
  description:
    'NOVIQO Technologies delivers web development, cloud solutions, AI & automation, data solutions and IT consulting. Founded by Usman Ghazanfar.',
  logo: '/brand/noviqo-logo.webp',
  mark: '/brand/noviqo-mark.webp',
};

// `stack` lists only technologies already used in the founder's projects (see SKILL_GROUPS `items`).
export const COMPANY_SERVICES = [
  {
    key: 'web-development',
    title: 'Web Development',
    icon: 'Code2',
    description: 'Fast, responsive websites and web applications, from company sites to custom tools.',
    stack: ['React', 'Next.js', 'Flask', 'Tailwind CSS'],
    links: [{ label: 'React & Next.js development', href: '/services/react-nextjs-development' }, { label: 'Web design in Sharjah', href: '/services/web-design-sharjah' }],
  },
  {
    key: 'cloud-solutions',
    title: 'Cloud Solutions',
    icon: 'Cloud',
    description: 'Cloud hosting and deployment for web applications and services, with version control and automated deploys.',
    stack: ['Vercel', 'GitHub'],
    links: [],
  },
  {
    key: 'ai-automation',
    title: 'AI & Automation',
    icon: 'Cpu',
    description: 'AI agents, LLM-powered applications and workflow automation that replace repetitive manual work.',
    stack: ['LangGraph', 'LangChain', 'OpenAI API', 'n8n'],
    links: [{ label: 'AI automation services', href: '/services/ai-automation' }, { label: 'AI agent development', href: '/services/ai-agent-development' }, { label: 'n8n workflow automation', href: '/services/n8n-automation' }],
  },
  {
    key: 'data-solutions',
    title: 'Data Solutions',
    icon: 'Database',
    description: 'Data analysis and database solutions that turn raw data into something a business can use.',
    stack: ['Python', 'SQL (SQLite)', 'Data Analysis'],
    links: [],
  },
  {
    key: 'it-consulting',
    title: 'IT Consulting',
    icon: 'Headset',
    description: 'Practical guidance on choosing, planning and adopting the right technology for your business.',
    stack: [],
    links: [{ label: 'Technical SEO services', href: '/services/technical-seo' }],
  },
];

// Principles from the tagline "Innovate · Automate · Grow".
export const COMPANY_PRINCIPLES = [
  { key: 'innovate', title: 'Innovate', text: 'Applying modern tools such as AI and machine learning to real business problems.' },
  { key: 'automate', title: 'Automate', text: 'Replacing repetitive manual work with AI agents and workflow automation.' },
  { key: 'grow', title: 'Grow', text: 'Building software and data foundations that can scale with a business.' },
];
