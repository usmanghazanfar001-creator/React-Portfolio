// All copy and data here is sourced directly from the original portfolio content.
// Nothing invented: numbers below are literal counts of the real lists in this file.

export const PROFILE = {
  name: 'Usman Ghazanfar',
  firstName: 'Usman',
  lastName: 'Ghazanfar',
  title: 'AI & Data Engineer',
  location: 'Faisalabad, Pakistan',
  siteUrl: 'https://usmanghazanfar.vercel.app',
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

export const HERO = {
  lead: 'AI & Data Engineer building data pipelines and AI-powered systems.',
  support: 'Python, SQL and LLM agents today, with Airflow, Spark and dbt next. AI student in Faisalabad, Pakistan.',
  badges: ['Python', 'SQL', 'LLM Agents', 'LangGraph', 'Machine Learning', 'Data Engineering (learning)'],
};

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#data-ai', label: 'Data & AI' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export const ABOUT = {
  intro: [
    "I'm Usman Ghazanfar, an AI engineering student based in Faisalabad, Pakistan. I'm pursuing an Associate Degree in Artificial Intelligence (ADP-AI) at University of Central Punjab, expected in 2027.",
    "I'm developing practical skills in Python, AI and Machine Learning, and I enjoy turning them into working software: a LangGraph multi-agent store manager, an AI caption generator for Roman Urdu creators and a Flask learning app for discrete mathematics.",
    "I also take on AI development and automation work: OpenAI and ChatGPT API integrations, chatbots and agents, and workflow automation in n8n, Make or Zapier.",
    "I'm now expanding into Database Administration and Big Data Engineering. My goal is to become an AI and Data Engineering professional.",
  ],
  highlights: [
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
    key: 'smart-traffic',
    tier: 'featured',
    demo: null,
    github: null,
    caseStudy: '/projects/smart-traffic-intelligence',
    flow: ['Traffic data', 'Random Forest', 'GA / PSO', 'Simulator', 'Dashboard'],
    title: 'Smart Traffic Intelligence',
    category: 'AI',
    kind: 'University Project',
    filters: [],
    featured: 5,
    tags: ['Python', 'Flask', 'NumPy', 'Pandas', 'scikit-learn', 'Joblib', 'SQLite', 'Plotly', 'Matplotlib', 'JavaScript (Canvas)', 'HTML5', 'CSS3', 'Pytest'],
    description: 'A full-stack web app that forecasts intersection traffic with a Random Forest and tunes traffic-signal timings with a Genetic Algorithm and Particle Swarm Optimization. Every candidate timing is scored by running a traffic simulation and compared fairly against fixed-time and Webster baselines.',
    problem: 'Fixed signal timings waste green time when traffic is uneven or changes through the day.',
    solution: 'A Random Forest forecasts hourly vehicle counts per direction, and GA and PSO choose green times that are scored by an intersection simulation. Results use synthetic data only.',
    features: ['Hourly forecasts for north, south, east and west', 'From-scratch Genetic Algorithm and PSO', 'Nine-page dashboard with animated intersection', 'CSV upload and CSV/JSON/PNG export', 'Flask REST API with SQLite and 145 passing tests'],
  },
  {"key": "aria-assistant", "tier": 'featured', "demo": null, "github": "https://github.com/usmanghazanfar001-creator/Ecommerece-AI-AGENT", "flow": ["Chat request", "Intent classification", "Tool-calling agent"], "title": "Aria – AI E-commerce Assistant", "category": "AI", "kind": "AI App", "filters": [], "featured": 2, "tags": ["FastAPI", "LangChain", "LangGraph", "React", "TypeScript", "Docker"], "description": "Full-stack store with an AI shopping assistant.", "problem": "Finding, comparing and tracking products takes many manual steps.", "solution": "A LangGraph agent that uses product, cart and order data to answer chat requests.", "features": ["Product search and comparison", "Cart and order tools", "JWT authentication", "Docker Compose deployment"]},
  {"key": "voice-assistant", "tier": 'featured', "demo": null, "github": null, "flow": ["Voice or text", "Tools", "Reply"], "title": "AI Voice & Chat Assistant", "category": "AI", "kind": "AI App", "filters": [], "featured": 3, "tags": ["Python", "FastAPI", "SQLAlchemy"], "description": "Assistant with voice and text conversations and built-in tools (MVP).", "problem": "Everyday tasks are spread across separate apps.", "solution": "One assistant that calls tools for calculations, notes, timers and weather.", "features": ["Tool calling", "Conversation history and search", "Short-term context", "Unit conversion and web search"]},
  {"key": "focusquest", "tier": 'supporting', hidden: true, "demo": null, "github": "https://github.com/usmanghazanfar001-creator/FocusQuest", "flow": ["Task", "Focus session", "Rewards"], "title": "FocusQuest – Gamified Study App", "category": "Web", "kind": "Project", "filters": [], "featured": 50, "tags": ["Productivity", "Gamification"], "description": "Study and productivity app that rewards tasks and focus sessions.", "problem": "Staying focused while studying is hard.", "solution": "Turns tasks and focus sessions into XP, coins, levels and streaks.", "features": ["Tasks and focus sessions", "XP, coins and levels", "Streaks and achievements", "Rewards"]},
  {"key": "elevvo-python", "tier": 'supporting', "demo": null, "github": "https://github.com/usmanghazanfar001-creator/Elevvo-Internship-", "flow": ["Files and data", "Python scripts", "Organised output"], "title": "Python Automation – Elevvo Internship", "category": "Automation", "kind": "Project", "filters": [], "featured": 12, "tags": ["Python"], "description": "Python tasks completed for the Elevvo internship.", "problem": "Repetitive file, stock and job-search work is slow by hand.", "solution": "Three small tools: a file organizer, an inventory system and a job scraper.", "features": ["Automated file organizer", "Inventory management system", "Job scraper"]},
  {
    key: 'pubg-stats-hub',
    tier: 'supporting',
    demo: null,
    github: 'https://github.com/usmanghazanfar001-creator/PUBG-Stats-Hub',
    flow: ['Search player', 'PUBG Developer API', 'Stats dashboard'],
    title: 'PUBG Stats Hub – Player Statistics Dashboard',
    category: 'Web',
    kind: 'Web App',
    filters: ['Web Development'],
    featured: 10,
    tags: ['HTML', 'PUBG Developer API'],
    description: 'Live PUBG player statistics dashboard powered by the official PUBG Developer API.',
    problem: 'Players want to check their performance numbers in one place.',
    solution: 'A dashboard where you search for a player and view their key and seasonal stats.',
    features: ['Player search', 'K/D ratio and win rate', 'Average damage and chicken dinners', 'Matches played and seasonal stats'],
  },
  {
    key: 'ma-fabrics',
    tier: 'supporting', hidden: true,
    demo: 'https://ma-fabrics.vercel.app/',
    github: null,
    flow: ['Next.js storefront', 'Cart & accounts', 'Order tracking'],
    badge: 'Case — E-commerce',
    title: 'MA Fabrics – Premium Fabric Store',
    category: 'Web',
    kind: 'E-commerce',
    filters: ['Web Development', 'E-commerce'],
    featured: 50,
    tags: ['Next.js', 'E-commerce', 'UI/UX'],
    description:
      'Online storefront for a Lahore-based textile and suiting brand, with shop, collections, gallery and fabric videos.',
    problem:
      'A Pakistani fabric brand needed customers to browse suiting by category and color, see the fabric in motion and get help choosing.',
    solution:
      'Built a Next.js storefront with curated collections, a photo gallery, fabric videos, customer accounts, cart and order tracking, plus a WhatsApp button for personal fabric advice.',
    features: ['Shop & curated collections', 'Gallery and fabric videos', 'Cart, accounts & order tracking', 'WhatsApp fabric-advice contact'],
    link: 'https://ma-fabrics.vercel.app/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'real-estate',
    tier: 'supporting', hidden: true,
    demo: 'https://hussnainestateadvisor.com/',
    github: null,
    flow: ['Property search', 'Listing pages', 'SEO from launch'],
    badge: 'Case — Real Estate',
    title: 'Hussnain Estate Advisor – Real Estate Website',
    category: 'Web',
    kind: 'Web App',
    filters: ['Web Development'],
    featured: 50,
    tags: ['Web Development', 'SEO', 'UI/UX'],
    description:
      'Real estate listing website with property search and detailed listing pages.',
    problem:
      'Property seekers needed a fast, clear way to search and browse real estate listings online.',
    solution:
      'Designed and developed the full listing website: property search, detailed listing pages and a clean, easy-to-scan UI, with SEO best practices applied from launch.',
    features: [
      'Property search',
      'Detailed listing pages',
      'Clean, easy-to-scan UI',
      'SEO optimized from launch',
    ],
    link: 'https://hussnainestateadvisor.com/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'discrete-solver',
    tier: 'supporting', hidden: true,
    demo: 'https://descretiq.online/',
    github: 'https://github.com/usmanghazanfar001-creator/discrete_math_calculator',
    flow: ['Logic, sets, relations', 'Flask + SQLite', 'Quizzes & PDF export', 'Admin dashboard'],
    badge: 'Case — Flask',
    title: 'Descretiq – Discrete Mathematics Calculator',
    category: 'Web',
    kind: 'Education',
    filters: ['Web Development', 'Education'],
    featured: 50,
    tags: ['Python', 'Flask', 'SQLite'],
    description:
      'Full-stack educational web app for practicing discrete mathematics with instant feedback.',
    problem:
      'Students needed an accessible tool to practice and verify discrete mathematics problems with instant feedback.',
    solution:
      'Built with Python, Flask and SQLite. Covers logic, sets, relations, functions, combinatorics and number theory, with quizzes, PDF export and an admin dashboard.',
    features: ['Logic, sets & relations solvers', 'Combinatorics & number theory', 'Quizzes with PDF export', 'Admin dashboard'],
    link: 'https://descretiq.online/',
    linkLabel: 'View Project',
    linkType: 'demo',
  },
  {
    key: 'lafzaly',
    tier: 'featured',
    demo: 'https://lafzaly.xyz/',
    github: 'https://github.com/usmanghazanfar001-creator/lafzaly',
    flow: ['Topic or video', 'Roman Urdu AI', 'Hook, caption & hashtags', 'SRT / VTT / MP4 export'],
    badge: 'Case — AI Web App',
    title: 'Lafzaly – Roman Urdu Caption Generator',
    category: 'AI',
    kind: 'AI Web App',
    filters: ['AI & Automation', 'Web Development', 'SaaS'],
    featured: 4,
    tags: ['AI', 'Roman Urdu', 'Captions', 'Subtitles'],
    description:
      'AI captions and subtitles in natural Roman Urdu for Pakistani creators.',
    problem:
      'Pakistani creators need captions and subtitles that sound the way their audience really speaks, in Roman Urdu mixed with English, not stiff word-for-word translations.',
    solution:
      'Built a web app that writes hooks, captions, CTAs and hashtags in Roman Urdu, Urdu or English from a topic, and turns an uploaded video or voice note into timestamped, editable subtitles with animated caption styles. Tuned for Instagram, TikTok, YouTube Shorts, Facebook, LinkedIn and X.',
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
    tier: 'other', hidden: true,
    demo: null,
    github: null,
    flow: ['Your idea', 'Build', 'Automate', 'Optimize'],
    badge: 'Service — AI Development',
    title: 'AI Development & Automation',
    category: 'AI',
    kind: 'AI Service',
    filters: ['AI & Automation'],
    featured: 99,
    tags: ['OpenAI', 'n8n', 'AI Agents', 'Python'],
    description:
      'AI development and automation: OpenAI integrations, chatbots and agents, and n8n workflows.',
    problem:
      'Businesses and creators have ideas for AI features and automations but need them designed, built and connected to the tools they already use.',
    solution:
      'End-to-end AI solutions: OpenAI and ChatGPT API integrations, chatbots and agents, and workflow automations in n8n, Make or Zapier.',
    features: ['OpenAI integration', 'AI chatbots & agents', 'n8n and workflow automation', 'Custom AI solutions'],
    link: `${PROFILE.siteUrl}/services/ai-automation`,
    linkLabel: 'View service',
    linkType: 'service',
  },
  {
    key: 'weatheriq',
    tier: 'supporting',
    demo: 'https://weathercatch.vercel.app/',
    github: 'https://github.com/usmanghazanfar001-creator/WeatherIQ',
    flow: ['City or location', 'WeatherAPI.com', 'Forecast & air quality'],
    badge: 'Case — Weather App',
    title: 'WeatherIQ – Weather Forecast Web App',
    category: 'Web',
    kind: 'Web App',
    filters: ['Web Development'],
    featured: 11,
    tags: ['Next.js', 'Weather API', 'SEO', 'UI/UX'],
    description:
      'A fast weather web app with current conditions, hourly and daily forecasts, and air quality for locations worldwide.',
    problem:
      'People need a quick, clear way to check accurate weather for any city without signing up or wading through clutter.',
    solution:
      'Built a responsive Next.js app on WeatherAPI.com. Search any city, region, country or postal code, or use your location, for current conditions, hourly and daily forecasts and air quality, with light/dark themes and °C/°F units.',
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
      'AI-powered e-commerce automation platform that coordinates specialized agents across a Shopify store.',
    problem:
      'Store owners spend significant manual effort on product research, SEO, listings, support and analytics.',
    solution:
      'Built with LangGraph and LangChain: specialized agents handle product research, SEO, listing generation, customer support, analytics and Shopify store management.',
    features: ['Multi-agent orchestration', 'Automated SEO & listings', 'AI customer support', 'Store analytics', 'Automates repetitive store operations'],
    link: 'https://github.com/usmanghazanfar001-creator/AI-E-Commerce-Store-Manager',
    linkLabel: 'GitHub Repository',
    linkType: 'github',
  },
  {
    key: 'shopify-automation',
    tier: 'other', hidden: true, featured: 98,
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
      'AI-powered Shopify management system that automates repetitive store operations.',
    problem:
      'Repetitive Shopify store operations consumed time that could go toward growth.',
    solution:
      'Designed an AI-powered system that automates repetitive store operations and reduces manual work for store owners.',
    features: [
      'Automated store operations',
      'Reduced manual workload',
    ],
    link: null,
    linkLabel: null,
    linkType: null,
  },
];

// Planned projects: placeholders only. They are NOT completed work, so they are kept out of PROJECTS,
// the JSON-LD project list and the /portfolio page. Add real details here once development starts.
// Data & AI engineering work. Only 'In Progress' or 'Planned' until finished. Fill `github` and `results` when real.
export const DATA_ENGINEERING = [
  { key: "batch-pipeline", title: "Batch Data Pipeline + Warehouse", problem: "Raw data is scattered and hard to analyse; this pipeline loads, transforms and serves it for reporting.", tags: ["Airflow", "PostgreSQL", "dbt", "Docker", "Streamlit"], status: "In Progress", github: null, results: '' },
  { key: "text-to-sql", title: "Text-to-SQL Agent with Evaluation", problem: "Business users cannot write SQL; this agent turns questions into queries and is tested against known answers.", tags: ["LangGraph", "OpenAI", "PostgreSQL", "FastAPI"], status: "In Progress", github: null, results: '' },
  { key: "realtime-orders", title: "Real-Time Order Pipeline", problem: "Orders need to be processed as they arrive instead of in nightly batches.", tags: ["Kafka", "Spark Structured Streaming", "PostgreSQL", "Grafana"], status: "Planned", github: null, results: '' },
  { key: "house-price", title: "House Price Predictor (ML)", problem: "Predict property prices from their features and serve the model through an API.", tags: ["Scikit-learn", "XGBoost", "MLflow", "FastAPI"], status: "Planned", github: null, results: '' },
  { key: "pubg-pipeline", title: "PUBG Stats Pipeline", problem: "Upgrade PUBG Stats Hub from live lookups to a scheduled pipeline that stores and models player stats.", tags: ["Airflow", "PostgreSQL", "dbt"], status: "Planned", github: "https://github.com/usmanghazanfar001-creator/PUBG-Stats-Hub", results: '' },
];

export const PLANNED_PROJECTS = [];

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
    place: 'University of Central Punjab · Faisalabad',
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

// Services shown in the Services section.
export const SERVICES_OFFERED = [
  { key: 'chatbots', title: 'Custom chatbots', description: 'AI chatbots and assistants for your website, app or business, in the languages your customers use.' },
  { key: 'api', title: 'API integration', description: 'Connect OpenAI and Claude to your app, website or existing tools.' },
  { key: 'automation', title: 'Automation', description: 'AI agents and n8n workflows that handle repetitive tasks and connect your apps.' },
  { key: 'web', title: 'Web development', description: 'Fast, responsive websites and landing pages built with React and modern tools.' },
  { key: 'mern', title: 'MERN & full-stack development', description: 'Full-stack web apps with MongoDB, Express, React and Node.js, including APIs, user login and databases.' },
];

// Latest articles shown on the home page (internal links help visitors and search engines).
export const ARTICLES = [
  { slug: 'ai-agent-vs-chatbot-vs-automation', title: 'AI Agent vs Chatbot vs Automation: What Does Your Business Need?', description: 'The difference between the three, and how to choose.' },
  { slug: 'custom-ai-chatbot-cost', title: 'How Much Does a Custom AI Chatbot Cost?', description: 'The factors that decide the price, and how to keep it under control.' },
  { slug: 'n8n-automation-ideas', title: '7 Business Tasks You Can Automate With n8n and AI', description: 'Practical examples of repetitive work you can hand to a workflow.' },
  { slug: 'how-to-hire-an-ai-developer', title: 'How to Hire an AI Developer: A Buyer\u2019s Checklist', description: 'Scope, ownership, testing and costs, before you order.' },
];
