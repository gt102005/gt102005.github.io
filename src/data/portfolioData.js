export const profileData = {
  name: 'Gopal Tayade',
  firstName: 'Gopal',
  location: 'Pune, Maharashtra, India',
  email: 'tayadegopalsuresh@gmail.com',
  phone: '+91-9579962097',
  availability: 'Open to Software Engineering Opportunities',
  headline: 'Software Engineer',
  rotatingRoles: [
    'Full Stack & Backend Developer',
    'QA Automation Engineer (3+ Frameworks)',
    'Application Security & Burp Suite Tester',
    'AI & Python Systems Builder',
  ],
  summary:
    'B.E. Computer Science & Engineering graduate (CGPA 9.28/10, Distinction) with hands-on experience building full-stack web apps, scalable backend APIs, manual & multi-framework test automation, and Burp Suite security testing workflows. Grounded in Data Structures & Algorithms (300+ LeetCode problems), Python, Java, React/Next.js, SQL, and Docker.',
  highlights: [
    { label: 'B.E. CGPA', value: '9.28/10', sub: 'Distinction (SPPU)' },
    { label: 'Automation Stack', value: '3+ Frameworks', sub: 'Playwright, Selenium & TestNG' },
    { label: 'LeetCode Solved', value: '300+', sub: 'DSA in Python' },
    { label: 'AppSec Testing', value: 'Burp Suite', sub: 'OWASP Top 10 & AI Bot' },
  ],
  socialLinks: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@gt102005',
      url: 'https://github.com/gt102005',
      description: 'Open-source contributions, full-stack apps, and security/automation repos',
      badge: 'Code & Repos',
      configured: true,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'in/gt102005',
      url: 'https://linkedin.com/in/gt102005',
      description: 'Professional experience, certifications, and engineering network',
      badge: 'Connect',
      configured: true,
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      handle: '300+ Solved',
      url: 'https://leetcode.com/',
      description: 'Arrays, Trees, Dynamic Programming & Sliding Window in Python',
      badge: 'DSA Profile',
      configured: false,
    },
    {
      id: 'gfg',
      name: 'GeeksforGeeks',
      handle: 'CS & DSA',
      url: 'https://www.geeksforgeeks.org/',
      description: 'Algorithms, Core CS fundamentals, and problem-solving practice',
      badge: 'Coding Profile',
      configured: false,
    },
  ],
};

export const experienceData = [
  {
    id: 'sthapatya',
    role: 'Junior Software Test Engineer (Manual, Automation & Security)',
    company: 'Sthapatya Softwares (I) Pvt. Ltd.',
    location: 'Pune, Maharashtra',
    period: 'June 2026 – Present',
    type: 'Full-Time',
    highlights: [
      'Executed manual functional, integration, regression, smoke, and sanity testing alongside building automated suites across enterprise property tax & payment apps using Java, Playwright, Selenium WebDriver, and TestNG.',
      'Performed hands-on web application security testing with Burp Suite (Proxy, Repeater, Intruder)—intercepting and manipulating HTTP requests to uncover authentication, authorization, session-management, and input-validation flaws (SQLi, XSS, CSRF, IDOR).',
      'Validated REST APIs with Postman and verified backend tax calculations, property records, and payment transactions using SQL queries across interconnected modules.',
      'Collaborated daily with developers and QA in Agile sprints—documenting PoC security/functional defects in JIRA, tracing root causes to service or DB layers, and re-testing fixes via Git.',
    ],
    tech: ['Java', 'Manual QA', 'Playwright', 'Selenium', 'TestNG', 'Burp Suite', 'Postman', 'SQL', 'JIRA'],
  },
  {
    id: 'ursplit',
    role: 'Full Stack Developer Intern (Open Source)',
    company: 'Ursplit',
    location: 'Remote',
    period: 'Jan 2025 – May 2026',
    type: 'Internship',
    highlights: [
      'Developed and shipped full-stack features across Python, Django, Django REST Framework, React.js, JavaScript, HTML, CSS, and MySQL.',
      'Built secure RESTful APIs with authentication, CRUD operations, and role-based access control (RBAC), integrated with React.js using proper validation and error handling.',
      'Designed relational database schemas and wrote efficient SQL queries for reliable application data management.',
      'Worked in Git-based open-source workflows with pull requests, code reviews, and root-cause debugging.',
    ],
    tech: ['Python', 'Django', 'React.js', 'JavaScript', 'MySQL', 'REST APIs', 'RBAC', 'Git'],
  },
];

export const projectCategories = [
  'All',
  'Full Stack',
  'Backend & AI',
  'QA Automation',
  'Security & Burp',
];

export const projectsData = [
  {
    id: 'doc-search-engine',
    title: 'Intelligent Document Processing & Search Engine',
    category: 'Backend & AI',
    tags: ['Backend & AI'],
    kind: 'Personal System',
    summary:
      'High-throughput document ingestion, automated parsing, and relevance-ranked search platform split into independent containerized services.',
    highlights: [
      'Built FastAPI REST endpoints for upload, metadata management, filtering, and retrieval.',
      'Implemented automated NLP document preprocessing pipelines backed by fast full-text indexing.',
      'Designed PostgreSQL schemas for document state tracking and orchestrated services with Docker.',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'NLP', 'Docker'],
    githubUrl: 'https://github.com/gt102005',
    liveUrl: '',
  },
  {
    id: 'ai-pentest-bot',
    title: 'AI-Powered Pentesting Automation System',
    category: 'Security & Burp',
    tags: ['Security & Burp', 'Backend & AI'],
    kind: 'Personal System',
    summary:
      'Automated web security crawler combining LLM-driven reasoning and reinforcement-learning concepts to detect auth and business-logic flaws.',
    highlights: [
      'Crawls target web apps, maps endpoints & user roles, and analyzes authentication, authorization, and business-logic workflows.',
      'Integrates LLM-based vulnerability analysis and automated payload generation (injection, access-control bypass, session abuse).',
      'Produces structured HTML and JSON security reports and runs cleanly inside Docker.',
    ],
    tech: ['Python', 'LLM', 'Reinforcement Learning', 'Selenium', 'BeautifulSoup', 'Docker'],
    githubUrl: 'https://github.com/gt102005',
    liveUrl: '',
  },
  {
    id: 'automation-execution-platform',
    title: 'Centralized Automation Execution Platform (Web)',
    category: 'Full Stack',
    tags: ['Full Stack', 'QA Automation'],
    kind: 'Personal System',
    summary:
      'Full-stack web platform enabling QA teams and developers to trigger, monitor, and analyze web & mobile automation runs from anywhere.',
    highlights: [
      'Supports concurrent execution across multiple projects, live run status tracking, and statistics dashboards.',
      'Implemented user management and project-level RBAC plus Playwright-style record-and-run workflows.',
      'Designed the relational SQL schema and built Node.js backend APIs paired with a React + Vite frontend.',
    ],
    tech: ['Node.js', 'React.js', 'Vite', 'SQL', 'Playwright', 'RBAC'],
    githubUrl: 'https://github.com/gt102005',
    liveUrl: '',
  },
  {
    id: 'municipal-tax-portal',
    title: 'Municipal Property Tax Management Portal',
    category: 'Full Stack',
    tags: ['Full Stack'],
    kind: 'Enterprise / Team',
    summary:
      'Large multi-module React 19 & Next.js portal for property assessment, tax details, rate & zone masters, and citizen reports.',
    highlights: [
      'Contributed to multilingual UI support across English, Hindi, and Marathi (i18n).',
      'Wrote unit and component tests using Vitest and React Testing Library.',
      'Integrated with a GitHub Actions CI pipeline enforcing type-check, lint, test coverage, and production build.',
    ],
    tech: ['React 19', 'Next.js', 'Vitest', 'React Testing Library', 'GitHub Actions'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'ptis-automation',
    title: 'Property Tax Information System (PTIS) – Automation & Burp Security',
    category: 'Security & Burp',
    tags: ['QA Automation', 'Security & Burp'],
    kind: 'Enterprise Case Study',
    summary:
      'Manual & multi-framework Java test automation combined with Burp Suite application security testing across taxation, payments, and user management modules.',
    highlights: [
      'Automated critical end-to-end workflows in Java using Playwright, Selenium WebDriver, and TestNG with Page Object Model.',
      'Tested payment, auth, and RBAC flows using Burp Suite (Proxy, Repeater, Intruder) for IDOR, SQLi, XSS, and session security.',
      'Verified tax calculations and payment ledger consistency directly against SQL databases.',
    ],
    tech: ['Java', 'Manual QA', 'Playwright', 'Selenium', 'TestNG', 'Burp Suite', 'SQL', 'JIRA'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'property-complaint-system',
    title: 'Property Tax Complaint & Assessment Management System',
    category: 'QA Automation',
    tags: ['QA Automation'],
    kind: 'Enterprise Case Study',
    summary:
      'End-to-end manual & automated validation for complex municipal workflows including property assessment, combination/splitting, and tax complaints.',
    highlights: [
      'Automated critical business rules in Java + Selenium WebDriver + TestNG for area/value changes and tax recalculations.',
      'Executed functional, integration, regression, smoke, and sanity suites with backend SQL payment verification.',
    ],
    tech: ['Java', 'Selenium WebDriver', 'TestNG', 'SQL', 'API Testing', 'JIRA'],
    githubUrl: '',
    liveUrl: '',
  },
];

export const skillGroups = [
  {
    title: 'Languages & CS Core',
    accent: 'violet',
    skills: [
      'Python',
      'Core Java (OOP, Collections, Multithreading)',
      'JavaScript (ES6+)',
      'SQL',
      'Data Structures & Algorithms',
      'DBMS',
      'SDLC & Agile',
      'Debugging',
    ],
  },
  {
    title: 'Backend & API Engineering',
    accent: 'amber',
    skills: [
      'FastAPI',
      'Django & DRF',
      'Node.js',
      'REST API Design',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'JSON',
      'Third-Party API Integration',
    ],
  },
  {
    title: 'Frontend Engineering',
    accent: 'emerald',
    skills: [
      'React.js (React 19)',
      'Next.js',
      'Vite',
      'HTML5 & CSS3',
      'Component-Based Design',
      'Multilingual UI (i18n)',
      'Vitest',
      'React Testing Library',
    ],
  },
  {
    title: 'Databases & SQL',
    accent: 'cyan',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Oracle',
      'SQLite',
      'Schema Design',
      'CRUD Operations',
      'Data Validation',
      'SQL Query Verification',
    ],
  },
  {
    title: 'Manual QA, Automation & Burp Security',
    accent: 'rose',
    skills: [
      'Manual Testing (Functional, Regression, Smoke, Sanity)',
      'Playwright',
      'Selenium WebDriver',
      'TestNG & POM',
      'Postman & API Testing',
      'Burp Suite (Proxy, Repeater, Intruder)',
      'OWASP Top 10',
      'SQLi / XSS / CSRF / IDOR Testing',
    ],
  },
  {
    title: 'AI, Cloud & DevOps',
    accent: 'fuchsia',
    skills: [
      'LLM Integration',
      'RAG & Prompt Engineering',
      'NLP',
      'Reinforcement Learning',
      'Docker',
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Linux',
    ],
  },
];

export const educationData = [
  {
    degree: 'Bachelor of Engineering – Computer Science & Engineering',
    institution: 'Genba Sopanrao Moze College of Engineering (SPPU)',
    location: 'Pune, Maharashtra',
    period: 'Sep 2023 – Jun 2026',
    score: 'CGPA: 9.28 / 10 (Distinction)',
    badge: 'B.E. CSE',
  },
  {
    degree: 'Diploma – Computer Science Engineering',
    institution: 'Government Polytechnic Ambad (MSBTE)',
    location: 'Jalna, Maharashtra',
    period: 'Aug 2020 – Jun 2023',
    score: 'Percentage: 84.57%',
    badge: 'Diploma',
  },
  {
    degree: 'SSC (10th Standard)',
    institution: 'Shri Shivaji School, Bharaj Bk, Jafrabad',
    location: 'Jalna, Maharashtra',
    period: '2019 – 2020',
    score: 'Percentage: 92%',
    badge: 'SSC 10th',
  },
];

export const achievementsData = [
  {
    title: 'Nurturing Brilliance Scholar',
    issuer: 'Cummins India Pvt. Ltd.',
    detail: 'Academic Excellence Recognition awarded for consistent academic performance.',
    tag: 'Scholarship',
  },
  {
    title: '300+ LeetCode Problems Solved',
    issuer: 'LeetCode (Python)',
    detail: 'Strong problem-solving across Arrays, Trees, Dynamic Programming, and Sliding Window.',
    tag: 'DSA',
  },
  {
    title: 'Smart India Hackathon (SIH)',
    issuer: 'National Hackathon Participant',
    detail: 'Built a Python-based team solution covering backend APIs, database design, and a live demo under time constraints.',
    tag: 'Hackathon',
  },
  {
    title: 'Software Automation Testing',
    issuer: 'Qspiders Pvt. Ltd.',
    detail: 'Certified training in manual & automated software testing frameworks.',
    tag: 'Certification',
  },
  {
    title: 'Core Java Certification',
    issuer: 'Hindavi Softech Pvt. Ltd.',
    detail: 'Certified training in Core Java, OOP, Collections, and Exception Handling.',
    tag: 'Certification',
  },
];
