export const PROFILE = {
  name: 'Kushagra',
  handle: '@Kushagra2024-code',
  email: 'kushagra52749@gmail.com',
  phone: '+91-6397025606',
  location: 'IIIT Lucknow, Uttar Pradesh, India',
  github: 'https://github.com/Kushagra2024-code/',
  linkedin: 'https://www.linkedin.com/in/kushagra-823745328/',
  portfolioUrl: 'https://portfolio-evrh.vercel.app',
  education: {
    institution: 'Indian Institute of Information Technology, Lucknow',
    city: 'Lucknow, Uttar Pradesh',
    degree: 'Bachelor of Technology – Computer Science and Business',
    cgpa: '8.15',
    duration: 'August 2024 – May 2028',
  },
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
    'Computer Architecture',
    'System Programming',
    'Theory of Automata',
    'Compiler Design',
  ],
};

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    accent: 'text-sky-400 bg-sky-500/15 border-sky-400/20',
    items: ['C++', 'Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frameworks',
    accent: 'text-indigo-400 bg-indigo-500/15 border-indigo-400/20',
    items: ['React', 'Node.js', 'Express.js', 'Spring Boot', 'Flutter', 'FastAPI'],
  },
  {
    category: 'AI/ML',
    accent: 'text-purple-400 bg-purple-500/15 border-purple-400/20',
    items: ['LangChain', 'LangGraph', 'Gemini AI', 'RAG', 'Prompt Engineering'],
  },
  {
    category: 'Databases',
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-400/20',
    items: ['PostgreSQL', 'MySQL', 'Firebase'],
  },
  {
    category: 'Tools & Technologies',
    accent: 'text-amber-400 bg-amber-500/15 border-amber-400/20',
    items: ['Git', 'Docker', 'REST APIs', 'WebSockets', 'Postman'],
  },
];

export const PROJECTS = [
  {
    id: 'collab-ide',
    title: 'Real-Time Collaborative Code Editor & Project Management Platform',
    categories: ['Full-Stack', 'Real-Time'],
    badge: 'Full-Stack & Real-Time',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL', 'WebSockets', 'Monaco Editor', 'Docker'],
    github: 'https://github.com/Kushagra2024-code/',
    summary: 'Full-stack collaborative IDE enabling multiple developers to edit and synchronize code in real time with integrated team chat and version history.',
    highlights: [
      'Built a full-stack collaborative IDE enabling multiple developers to edit and synchronize code in real time.',
      'Implemented JWT/OAuth authentication, role-based access control, project sharing, invitations, and version history.',
      'Developed real-time chat, private messaging, typing indicators, file sharing, and code snippets using WebSockets.',
      'Designed a scalable backend using Spring Boot, PostgreSQL, REST APIs, WebSockets, and Docker.',
    ],
  },
  {
    id: 'ease',
    title: 'Ease – Real-Time Local Services Platform',
    categories: ['Mobile', 'Real-Time'],
    badge: 'Mobile & AI',
    tech: ['Flutter', 'Firebase', 'Razorpay', 'Gemini AI'],
    github: 'https://github.com/Kushagra2024-code/',
    summary: 'Mobile platform connecting users with verified service providers through real-time booking workflows, payments, and AI-powered customer support.',
    highlights: [
      'Developed a mobile platform connecting users with verified service providers through real-time booking workflows.',
      'Integrated Firebase Firestore, Razorpay payments, and Gemini AI for automated customer support.',
      'Designed a modular application architecture following object-oriented and scalable design principles.',
    ],
  },
  {
    id: 'rtc-app',
    title: 'Real-Time Chat, Audio & Video Communication App',
    categories: ['Mobile', 'Real-Time'],
    badge: 'Mobile & RTC',
    tech: ['Flutter', 'Firebase', 'ZEGOCLOUD'],
    github: 'https://github.com/Kushagra2024-code/',
    summary: 'Low-latency communication app supporting real-time messaging, audio/video calls, secure authentication, push notifications, and premium subscriptions.',
    highlights: [
      'Built a real-time communication platform supporting messaging, audio/video calls, authentication, and premium subscriptions.',
      'Implemented low-latency communication, push notifications, and secure authentication using Firebase and ZEGOCLOUD.',
    ],
  },
];

export const OPEN_SOURCE = [
  {
    project: 'AnkiDroid (Anki-Android)',
    tags: ['Kotlin', 'Android', 'Unit Testing'],
    prsOpened: 6,
    prsMerged: 2,
    github: 'https://github.com/Kushagra2024-code/',
    highlights: [
      'Opened 6 pull requests, with 2 merged, to AnkiDroid, a widely used open-source Android flashcard app.',
      "Added unit tests for the previewer's TypeAnswer modifier and cloze handling, and for the fallback filename logic in ImportUtils.validateFileName.",
      'Worked on test coverage for reviewer deck options, permissions, preferences, and flaky UI tests such as LoginFragmentTest.',
    ],
  },
];

export const CP_PROFILES = [
  {
    platform: 'Codeforces',
    handle: '@Anti_tle',
    title: 'Expert',
    rating: '1672',
    rankLabel: 'Best Rank',
    rankValue: '1513',
    percent: 78,
    url: 'https://codeforces.com/profile/Anti_tle',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    ratingClass: 'text-blue-400',
    barClass: 'from-blue-500 to-sky-400',
  },
  {
    platform: 'LeetCode',
    handle: '@MDBL2CD1gN',
    title: 'Guardian',
    rating: '2121',
    rankLabel: 'Best Rank',
    rankValue: '471',
    percent: 88,
    url: 'https://leetcode.com/u/MDBL2CD1gN/',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    ratingClass: 'text-amber-400',
    barClass: 'from-amber-500 to-orange-400',
  },
  {
    platform: 'CodeChef',
    handle: '@anti_tle',
    title: '5 Star (Div 1)',
    rating: '2004',
    rankLabel: 'Global Rank',
    rankValue: '71',
    percent: 85,
    url: 'https://www.codechef.com/users/anti_tle',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    ratingClass: 'text-purple-400',
    barClass: 'from-purple-500 to-fuchsia-400',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Amazon ML Challenge 2026',
    detail: 'Machine Learning Round — Rank 155, Score: 0.989205.',
    accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-400/20',
    url: 'https://unstop.com/hackathons/crp-amazon-ml-challenge-2026-amazon-1743604/coding-challenge/290344?d=eyJwYWdlIjoxLCJ0ZWFtSWQiOjU4OTExNjA0LCJhc3NvY2lhdGlvbklkIjoxNTkzNjgzfQ==',
  },
  {
    title: 'Hackofesta 6.1 Hackathon',
    detail: 'Finalist in Hackofesta 6.1 Hackathon.',
    accent: 'text-sky-400 bg-sky-500/15 border-sky-400/20',
  },
  {
    title: 'LeetCode Guardian',
    detail: 'Max Rating 2121 with Best Rank 471.',
    accent: 'text-amber-400 bg-amber-500/15 border-amber-400/20',
    url: 'https://leetcode.com/u/MDBL2CD1gN/',
  },
  {
    title: 'CodeChef 5 Star',
    detail: 'Max Rating 2004 (Div 1), Global Rank 71.',
    accent: 'text-purple-400 bg-purple-500/15 border-purple-400/20',
    url: 'https://www.codechef.com/users/anti_tle',
  },
  {
    title: 'Codeforces Expert',
    detail: 'Max Rating 1672 with Best Rank 1513.',
    accent: 'text-blue-400 bg-blue-500/15 border-blue-400/20',
    url: 'https://codeforces.com/profile/Anti_tle',
  },
  {
    title: '1600+ Problems Solved',
    detail: 'Consistent problem solving across 60+ coding contests.',
    accent: 'text-indigo-400 bg-indigo-500/15 border-indigo-400/20',
  },
];
