export interface RoleExperience {
  title: string;
  period: string;
  accent: 'cyan' | 'violet';
  highlights: string[];
}

export interface CompanyExperience {
  id: 'tenant' | 'buoyantworx';
  company: string;
  location: string;
  period: string;
  roles: RoleExperience[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  accent: 'cyan' | 'violet';
  icon: 'network' | 'cpu' | 'heartPulse' | 'mapPin';
  company: string;
  metrics: string[];
  architecture: string[];
  tech: string[];
  liveUrls?: { label: string; url: string }[];
}

export interface SkillGroup {
  category: string;
  accent: 'cyan' | 'violet';
  skills: string[];
}

export const PROFILE = {
  name: 'GAGAN K C',
  role: 'Senior Software Engineer | Full Stack Developer',
  badge: '4.5+ Years of Impact',
  availability: 'Open to Senior Roles | Bengaluru, IN',
  pitch:
    'Full Stack Software Engineer designing, modernizing, and scaling production web and mobile applications across multi-tenant CMS, Property Management Systems (PMS), E-Commerce, Healthcare, and Industrial IoT.',
  email: 'gagankc9825@gmail.com',
  phone: '+91 9800009672',
  linkedin: 'https://www.linkedin.com/in/gagan-kc/',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  education: {
    degree: 'Bachelor of Engineering (B.E.)',
    institution: 'Rajarajeshwari College of Engineering, Bengaluru',
  },
};

export const LIVE_SITES = [
  { label: 'derrels.com', url: 'https://www.derrels.com' },
  { label: 'stopnstorstorage.com', url: 'https://www.stopnstorstorage.com' },
  { label: 'storelocal.com', url: 'https://www.storelocal.com' },
];

export const EXPERIENCES: CompanyExperience[] = [
  {
    id: 'tenant',
    company: 'Tenant Inc.',
    location: 'Bengaluru, India',
    period: 'Sep 2023 – Present',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Feb 2025 – Present',
        accent: 'cyan',
        highlights: [
          'Re-architected the end-to-end online rental workflow for a single multi-tenant PMS/CMS platform powering 400+ customer websites (derrels.com, stopnstorstorage.com, storelocal.com), simplifying the user journey and reducing time-to-conversion.',
          'Integrated Apple Pay (with backend merchant verification) and Google Pay via Stripe, plus end-to-end customer ID verification workflows.',
          'Delivered ADA accessibility compliance and state-specific regulatory mandates (including California’s Junk Fees law).',
          'Led full-stack Node.js LTS runtime upgrades across legacy frontend and backend repositories.',
          'Engineered feature flags/toggles, dynamic CMS controls with synchronized frontend updates, user-level CMS audit tracking, and social blog sharing.',
          'Monitored production health and resolved bottlenecks using New Relic and Grafana in Dockerized Linux environments.',
          'Engineered AI-readiness and self-storage automation capabilities across 400+ facility websites, including llms.txt and AI-crawler schema (GEO) alongside open API integrations supporting AI-powered leasing chat, unit recommendations, and automated tenant workflows.',
          'Built and integrated an AI chatbot for AI-assisted rental conversion through chat, guiding prospective tenants through unit selection, pricing, and booking workflows.',
          'Leveraged AI-assisted development workflows (GitHub Copilot, Claude) and LLM-based tooling to accelerate legacy Node.js upgrades, automated CMS/SEO metadata workflows, and code quality reviews across multi-tenant repositories.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Sep 2023 – Jan 2025',
        accent: 'violet',
        highlights: [
          'Improved desktop/mobile Core Web Vitals, accessibility, and page load speeds via Cloudinary image optimization, priority fetch, lazy loading, script optimization, and API timing improvements.',
          'Implemented website analytics, lead-tracking scripts, GA4 custom event monitoring, and technical SEO (crawler schema markup, automated sitemaps, dynamic meta tags).',
          'Built Node.js services for automated document generation (PandaDoc, Carbone), transactional email/SMS workflows (Postmark, Twilio), and scheduled cron jobs for caching layers across MySQL and PostgreSQL.',
          'Built responsive web apps in Vue.js, Nuxt.js, and Vuetify plus cross-platform mobile features in Flutter (Android & iOS).',
        ],
      },
    ],
    tags: [
      'Vue.js',
      'Nuxt.js',
      'Node.js',
      'TypeScript',
      'Flutter',
      'Stripe',
      'MySQL',
      'PostgreSQL',
      'New Relic',
      'Grafana',
      'Docker',
    ],
  },
  {
    id: 'buoyantworx',
    company: 'BuoyantWorx',
    location: 'Bengaluru, India — Remote',
    period: 'Jun 2022 – Sep 2023',
    roles: [
      {
        title: 'Software Engineer',
        period: 'Jun 2022 – Sep 2023',
        accent: 'violet',
        highlights: [
          'AAMS (Industrial IoT & Asset Monitoring): Full-stack MERN platform (React.js, Redux.js, Node.js, Express.js, MongoDB) tracking device health, sensor parameters, machinery lifecycle, servicing schedules, power consumption, heat monitoring, and workforce dashboards.',
          'Claraas (Healthcare Equipment & Patient Management): Medical operations app for equipment output monitoring, clinical auditing, billing/invoicing, patient medical/treatment history, medications, and consumables.',
          'Rental Fleet GPS Tracking Dashboard: Real-time vehicle location tracking app processing latitude/longitude coordinates on an interactive dashboard.',
          'Contributed to cross-platform Flutter/Dart mobile apps with REST API integrations.',
        ],
      },
    ],
    tags: [
      'React.js',
      'Redux.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Flutter',
      'Dart',
      'REST APIs',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pms-cms',
    title: 'Multi-Tenant PMS & CMS',
    subtitle: '400+ Sites / AI Chatbot & GEO / Stripe / Apple Pay / CWV',
    summary:
      'Single multi-tenant Property Management & CMS platform powering 400+ live self-storage customer websites with unified checkout, AI-assisted rental conversion, compliance, and high-speed SEO/GEO delivery.',
    accent: 'cyan',
    icon: 'network',
    company: 'Tenant Inc.',
    metrics: ['400+ Live Sites', 'AI Chatbot & GEO', 'Apple & Google Pay', 'ADA & CA Junk Fees Compliant', '100/100 CWV'],
    architecture: [
      'Re-architected the end-to-end online rental funnel across 400+ tenant-branded sites from a single multi-tenant codebase, cutting friction and reducing time-to-conversion.',
      'Developed and integrated an AI chatbot and chat assistant across 400+ facility websites to drive online rental conversions, unit recommendations, and automated tenant workflows, alongside llms.txt and AI-crawler schema (GEO).',
      'Implemented Stripe payment flows with Apple Pay (including backend merchant domain verification), Google Pay, automated customer ID verification, and ADA / California Junk Fees regulatory compliance.',
      'Built dynamic CMS feature flags, synchronized frontend config propagation, user-level CMS audit trails, social blog sharing, automated PandaDoc/Carbone document generation, and transactional email/SMS workflows (Postmark, Twilio).',
      'Led full-stack Node.js LTS runtime upgrades across legacy frontend and backend repositories, and monitored production health using New Relic and Grafana in Dockerized Linux environments.',
      'Optimized Core Web Vitals and Technical SEO with Cloudinary responsive transforms, priority fetch, lazy loading, GA4 custom event tracking, automated sitemaps, schema markup, and MySQL/PostgreSQL cron-cached layers.',
    ],
    tech: [
      'Vue.js',
      'Nuxt.js',
      'Vuetify',
      'Node.js',
      'TypeScript',
      'Stripe',
      'AI Chatbot',
      'llms.txt / GEO',
      'Postmark',
      'Twilio',
      'PandaDoc',
      'Carbone',
      'MySQL',
      'PostgreSQL',
      'Cloudinary',
      'GA4',
      'Docker',
      'New Relic',
      'Grafana',
    ],
    liveUrls: LIVE_SITES,
  },
  {
    id: 'aams-iot',
    title: 'AAMS • Industrial IoT',
    subtitle: 'Telemetry dashboards, device health, sensor parameters, power & heat analytics',
    summary:
      'Full-stack Industrial IoT & Asset Monitoring platform engineered to track machinery lifecycle, real-time sensor telemetry, and factory workforce operations.',
    accent: 'violet',
    icon: 'cpu',
    company: 'BuoyantWorx',
    metrics: ['Real-Time Telemetry', 'Power & Heat Analytics', 'Preventive Servicing'],
    architecture: [
      'Designed MERN stack architecture (React.js, Redux.js, Node.js, Express.js, MongoDB) to ingest and visualize continuous machine sensor streams.',
      'Built interactive telemetry dashboards monitoring device health, thermal/heat thresholds, power consumption trends, and automated servicing schedules.',
      'Implemented role-based workforce dashboards for floor supervisors and maintenance engineers to track machinery lifecycle and downtime.',
    ],
    tech: ['React.js', 'Redux.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 'claraas-health',
    title: 'Claraas • Healthcare Platform',
    subtitle: 'Medical auditing, patient billing, equipment tracking, automated invoices',
    summary:
      'Clinical operations and patient management platform streamlining medical equipment output monitoring, auditing, and end-to-end billing workflows.',
    accent: 'cyan',
    icon: 'heartPulse',
    company: 'BuoyantWorx',
    metrics: ['Clinical Auditing', 'Automated Invoicing', 'Patient Records'],
    architecture: [
      'Developed structured clinical modules for tracking medical equipment output, calibration logs, and compliance auditing.',
      'Built patient treatment history, medication, and consumables tracking linked directly to automated billing and invoice generation.',
      'Integrated RESTful APIs with cross-platform Flutter/Dart mobile companion workflows for on-the-go clinical staff.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Flutter', 'Dart', 'REST APIs'],
  },
  {
    id: 'fleet-gps',
    title: 'Fleet GPS Tracker',
    subtitle: 'Real-time lat/long tracking, map visualizer, vehicle telemetry dashboard',
    summary:
      'Real-time rental fleet GPS tracking and telemetry dashboard processing live latitude/longitude coordinates for active vehicle monitoring.',
    accent: 'violet',
    icon: 'mapPin',
    company: 'BuoyantWorx',
    metrics: ['Live Lat/Long Stream', 'Interactive Map UI', 'Fleet Telemetry'],
    architecture: [
      'Engineered real-time coordinate ingestion and processing pipelines to plot live vehicle locations on an interactive map dashboard.',
      'Built vehicle status indicators, route history views, and responsive dispatch controls for fleet operators.',
      'Connected mobile telemetry clients via lightweight REST endpoints for low-latency location updates.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Flutter', 'REST APIs'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    accent: 'cyan',
    skills: ['Vue.js', 'Nuxt.js', 'Vuetify', 'React.js', 'Redux.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind'],
  },
  {
    category: 'Mobile',
    accent: 'violet',
    skills: ['Flutter', 'Dart', 'Android SDK', 'Android Development', 'iOS Development', 'Android Studio'],
  },
  {
    category: 'Backend & Integrations',
    accent: 'cyan',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Stripe (Apple Pay, Google Pay)',
      'ID Verification',
      'PandaDoc',
      'Carbone',
      'Email/SMS Services (Postmark, Twilio)',
      'AI Chatbots (Rental Conversion)',
      'MCP Servers',
      'Cron Jobs & Caching',
    ],
  },
  {
    category: 'Databases',
    accent: 'violet',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL', 'Schema Design & Query Optimization'],
  },
  {
    category: 'Performance, SEO & Analytics',
    accent: 'cyan',
    skills: [
      'Core Web Vitals',
      'Technical SEO (Schema Markup, Sitemaps, Meta Optimization)',
      'GA4',
      'Cloudinary',
      'Lazy Loading & Priority Fetch',
      'ADA Compliance',
      'llms.txt & AI Search Optimization (GEO)',
    ],
  },
  {
    category: 'DevOps, Monitoring & Tools',
    accent: 'violet',
    skills: [
      'Docker',
      'Git',
      'GitLab',
      'Linux (Ubuntu)',
      'New Relic',
      'Grafana',
      'Jira',
      'Confluence',
      'Agile',
      'AI-Assisted Engineering (GitHub Copilot, Claude, LLM APIs)',
    ],
  },
];
