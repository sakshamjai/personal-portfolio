/**
 * Portfolio Data — Single source of truth for all content.
 * Update this file to change any text, links, or project info.
 */

// ── Navigation ────────────────────────────────────────────────
export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'what-i-build', label: 'What I Build' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

// ── Social / Contact Links ────────────────────────────────────
export const SOCIAL = {
  github: 'https://github.com/sakshamjai',
  linkedin: 'https://www.linkedin.com/in/saksham-jain-532587272',
  leetcode: 'https://leetcode.com/u/saksham_007',
  resume: '/resume.pdf',
  email: 'sakshamjain3493@gmail.com',
  phone: '+91 8930531261',
  location: 'Panipat, Haryana, India',
};

// ── Hero Typing Roles ─────────────────────────────────────────
export const HERO_ROLES = [
  'Full Stack Developer',
  2000,
  'Backend Developer',
  2000,
  'GenAI Engineer',
  2000,
  'Agentic AI Enthusiast',
  2000,
];

// ── Hero Tagline ──────────────────────────────────────────────
export const HERO_TAGLINE =
  'Building scalable backend systems, real-time web applications, and AI-powered products with a focus on performance, security, and production-ready architecture.';

// ── About ─────────────────────────────────────────────────────
export const ABOUT = {
  bio: `I'm a Computer Science graduate from SRM University, Delhi-NCR (2026) with 2+ years of hands-on experience building full-stack applications, real-time systems, and AI-powered products. My primary focus is backend engineering, scalable APIs, system architecture, and intelligent agent workflows.

I enjoy solving complex engineering problems and building production-ready applications using modern technologies such as Node.js, React, MongoDB, Redis, Socket.IO, and LangChain. Currently, I am actively seeking Full Stack, Backend, Frontend and Software Engineering opportunities and am open to both remote and relocation-based roles.`,
  education: {
    degree: 'B.Tech Computer Science Engineering',
    university: 'SRM University Delhi-NCR',
    cgpa: '7.67',
    graduating: '2026',
  },
  location: 'Panipat, Haryana, India',
  status: 'Open to Full Stack & Backend Opportunities',
};

// ── What I Build ──────────────────────────────────────────────
export const WHAT_I_BUILD = [
  {
    id: 'backend',
    icon: 'Server',
    title: 'Backend Systems',
    description:
      'Building secure and scalable backend services powering modern web applications.',
    tech: ['REST APIs', 'JWT Auth', 'RBAC', 'MongoDB', 'Express.js'],
    gradient: 'from-blue-500/10 to-blue-600/5',
    iconColor: '#3B82F6',
  },
  {
    id: 'realtime',
    icon: 'Zap',
    title: 'Real-Time Applications',
    description:
      'Designing real-time experiences with synchronized communication and instant updates.',
    tech: ['Socket.IO', 'WebSockets', 'Live Updates', 'Event Driven'],
    gradient: 'from-cyan-500/10 to-cyan-600/5',
    iconColor: '#06B6D4',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI-Powered Products',
    description:
      'Building intelligent applications powered by modern LLM workflows and agentic AI.',
    tech: ['LangChain', 'LangGraph', 'RAG', 'Gemini API', 'AI Agents'],
    gradient: 'from-violet-500/10 to-violet-600/5',
    iconColor: '#8B5CF6',
  },
  {
    id: 'fullstack',
    icon: 'Layers',
    title: 'Full Stack Applications',
    description:
      'Developing complete products from backend architecture to polished user interfaces.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'End-to-End Deploy'],
    gradient: 'from-emerald-500/10 to-emerald-600/5',
    iconColor: '#10B981',
  },
];

// ── Skills ────────────────────────────────────────────────────
export const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'C', icon: 'SiC', color: '#A8B9CC' },
      { name: 'C++', icon: 'SiCplusplus', color: '#00599C' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'SiHtml5', color: '#E34F26' },
      { name: 'CSS3', icon: 'SiCss', color: '#1572B6' },
      { name: 'SCSS', icon: 'SiSass', color: '#CC6699' },
      { name: 'React.js', icon: 'SiReact', color: '#61DAFB' },
      { name: 'Redux', icon: 'SiRedux', color: '#764ABC' },
      { name: 'Tailwind', icon: 'SiTailwindcss', color: '#06B6D4' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', color: '#339933' },
      { name: 'Express.js', icon: 'SiExpress', color: '#FAFAFA' },
      { name: 'REST APIs', icon: null, color: '#3B82F6', text: 'REST' },
      { name: 'Socket.IO', icon: 'SiSocketdotio', color: '#FAFAFA' },
      { name: 'JWT', icon: null, color: '#FF3E00', text: 'JWT' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
      { name: 'MySQL', icon: 'SiMysql', color: '#4479A1' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'Docker', icon: 'SiDocker', color: '#2496ED' },
      { name: 'AWS', icon: null, color: '#FF9900', text: 'AWS' },
      { name: 'Kubernetes', icon: 'SiKubernetes', color: '#326CE5' },
      { name: 'Git', icon: 'SiGit', color: '#F05032' },
      { name: 'GitHub', icon: 'SiGithub', color: '#FAFAFA' },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { name: 'LangChain', icon: null, color: '#1C3C3C', text: 'LC' },
      { name: 'LangGraph', icon: null, color: '#3B82F6', text: 'LG' },
      { name: 'RAG', icon: null, color: '#06B6D4', text: 'RAG' },
      { name: 'Gemini AI', icon: null, color: '#8B5CF6', text: 'AI' },
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'intelops',
    featured: true,
    title: 'IntelOps',
    subtitle: 'AI-Powered Incident Management Platform',
    description:
      'Built an AI-powered incident management platform that helps teams track, manage, and resolve production incidents in real-time with role-based workflows and intelligent insights.',
    github: 'https://github.com/OmPrakash-X/IntelOps',
    live: 'https://intelops-wpyz.onrender.com',
    impact: 'Built in 48 hrs at Sheryians Hackathon',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Socket.IO', 'LangChain', 'Gemini AI', 'JWT', 'RBAC'],
    features: [
      'Real-time incident tracking & live notifications',
      'JWT authentication with RBAC across APIs & WebSockets',
      'AI root cause analysis via LangChain + Gemini',
      'Automated postmortem generation',
    ],
    challenge:
      'Designed a real-time AI workflow that processes incident updates, generates insights, and delivers responses instantly while maintaining secure role-based access control across APIs and WebSocket connections.',
    color: '#3B82F6',
  },
  {
    id: 'strategix',
    featured: true,
    title: 'StrategiXChess',
    subtitle: 'Real-Time Multiplayer Chess Platform',
    description:
      'Built a real-time multiplayer chess platform that enables players to create game rooms, compete online, and communicate through in-game chat with instant board synchronization.',
    github: null,
    live: 'https://strategixchess.onrender.com',
    impact: 'Sub-100ms move sync across players',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'Socket.IO', 'Chess.js', 'JWT'],
    features: [
      'Real-time multiplayer gameplay with room management',
      'In-game chat with instant board synchronization',
      'Chess.js move validation & legal-move enforcement',
      'JWT-secured game sessions',
    ],
    challenge:
      'Implemented real-time synchronization of chess game states across multiple players while ensuring move validation, consistency, and smooth gameplay despite network delays.',
    color: '#06B6D4',
  },
  {
    id: 'prescripto',
    featured: false,
    title: 'Healthcare Booking System',
    subtitle: 'Multi-Role Appointment Platform',
    description:
      'Built a healthcare appointment booking platform allowing patients to connect with doctors across multiple specialties through a secure role-based system with dedicated dashboards.',
    github: 'https://github.com/sakshamjai/prescripto.healthcare',
    live: null,
    impact: '3 distinct role dashboards',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'],
    features: [
      'Patient, Doctor & Admin dedicated dashboards',
      'Appointment booking with specialty management',
      'JWT authentication with full RBAC',
      'Doctor availability & scheduling system',
    ],
    challenge:
      'Implemented secure role-based access control and appointment workflows across multiple user roles — patient, doctor, and admin — each with distinct permissions and data visibility.',
    color: '#10B981',
  },
  {
    id: 'macverse',
    featured: false,
    title: 'MacVerse',
    subtitle: 'Interactive macOS-Inspired Portfolio',
    description:
      'Built a desktop-inspired portfolio experience that recreates key macOS interactions, allowing users to explore projects, resume, skills, and contact info through draggable windows and an interactive terminal.',
    github: 'https://github.com/sakshamjai/mac-os-portfloio',
    live: 'https://portfolio-nu-five-3lwhnqw4qv.vercel.app/',
    impact: 'Full OS-like window management',
    tech: ['React.js', 'Vite', 'SCSS', 'React-RND', 'React Console Emulator'],
    features: [
      'Interactive terminal with custom commands',
      'Draggable & resizable window system',
      'Embedded resume viewer',
      'Spotify integration & real-time clock',
    ],
    challenge:
      'Implemented a reusable window management system supporting draggable and resizable desktop windows while maintaining a smooth operating-system-like experience.',
    color: '#8B5CF6',
  },
];

// ── Achievements ──────────────────────────────────────────────
export const ACHIEVEMENTS = {
  leadership: [
    {
      title: 'Minor & Major Project Lead',
      description: 'Led a team of 3, coordinated with supervisor, and managed all project submissions for college minor and major capstone projects.',
      icon: 'Users',
    },
    {
      title: 'Hackathon Team Lead',
      description: 'Led a team of 4 engineers during the 48-hour Sheryians Coding School Hackathon, delivering IntelOps — an AI incident management platform.',
      icon: 'Trophy',
    },
  ],
  leetcode: {
    total: '80+',
    medium: '50+',
    hard: '5+',
    profile: 'https://leetcode.com/u/saksham_007',
  },
  hackathon: {
    name: 'Sheryians Coding School Hackathon',
    duration: '48-Hour Sprint',
    project: 'IntelOps',
    result: 'Fully functional AI-powered incident management platform shipped in 48 hours.',
  },
};

// ── Certifications ────────────────────────────────────────────
export const CERTIFICATIONS = [
  {
    id: 'walmart',
    issuer: 'Walmart Global Tech',
    title: 'Advanced Software Engineering',
    type: 'Job Simulation',
    topics: ['Advanced Data Structures', 'Software Architecture', 'Relational Database Design', 'Data Munging'],
    color: '#0071CE',
    icon: 'Award',
  },
  {
    id: 'webytes',
    issuer: 'Webytes Community',
    title: 'HTML & CSS Workshop',
    type: 'Workshop Certificate',
    topics: ['HTML Fundamentals', 'CSS Styling', 'Responsive Design', 'Web Standards'],
    color: '#3B82F6',
    icon: 'Code',
  },
];

// ── Current Focus ─────────────────────────────────────────────
export const CURRENT_FOCUS = {
  headline: 'Currently Exploring',
  description:
    'Currently exploring advanced backend architecture, AI agents, distributed systems, cloud-native development, and scalable software design.',
  areas: [
    { label: 'Advanced Backend Architecture', icon: 'Server' },
    { label: 'AI Agents & LLM Workflows', icon: 'Brain' },
    { label: 'Distributed Systems', icon: 'Network' },
    { label: 'Cloud-Native Development', icon: 'Cloud' },
    { label: 'Scalable Software Design', icon: 'Layers' },
  ],
};
