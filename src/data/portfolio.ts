export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  tags?: string[];
  current?: boolean;
}

export interface SkillItem {
  name: string;
  highlight?: boolean;
  projects?: string[];
}

export interface SkillCategory {
  title: string;
  code: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  status: 'Completed' | 'Ongoing';
  description: string;
  tech: string[];
  link: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  code: 'freecodecamp' | 'hackerrank' | 'accenture' | 'deloitte';
}

export const portfolioData = {
  siteMeta: {
    displayName: 'Irfan IR',
    monogram: 'IR',
    profileImage: '/pfp0.jpg',
    subtitle: 'PRODUCT / GTM / ENGINEERING',
    tagline: 'Curiosity drives me.',
    location: 'BENGALURU, INDIA',
    coordinates: '12.97°N — 77.59°E',
    systemLabel: 'SYS.01 / BENGALURU, INDIA / EST. ALWAYS CURIOUS',
    email: 'talk@irfan.qzz.io',
    siteUrl: 'https://irfan.qzz.io/',
    socials: {
      github: 'https://github.com/IRX358',
      githubHandle: 'IRX358',
      linkedin: 'https://www.linkedin.com/in/irfan358',
      email: 'mailto:talk@irfan.qzz.io',
    },
  },

  navigation: {
    items: [
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  hero: {
    id: 'home',
    roleLine: 'GTM ENGINEERING INTERN @ TRIPLEDART | CO-FOUNDER @ PETOLIFE',
    subtext:
      'I build systems that solve business problems, from backend APIs to product and go-to-market.',
    resumeLink: '/resume_01.pdf',
    marqueeCoreSkills: [
      'Python',
      'FastAPI',
      'Docker',
      'Linux',
      'PostgreSQL',
      'React',
      'GTM Engineering',
      'Automation',
      'Product Development',
      'REST APIs',
      'LLM Agents',
      'System Design',
    ],
  },

  about: {
    code: '01 / ABOUT',
    heading: 'About',
    photo: '/pfp2.jpg',
    photoCaption: 'Irfan IR, Bengaluru',
    photoAnnotation: 'Likes leadership & networking',
    paragraphs: [
      'I build systems that solve business problems.',
      'Started as a Full Stack Engineer at PetOlife, built AI-integrated backend systems in Python to digitize scattered pet medical records. Earned the Technical Team Lead role, led the development team, owned integrations, code quality, and production deployments. Then became Co-Founder.',
      "As Co-Founder, I drive product development, business development, partnerships, and strategy. I don't just ship features. I decide what should be built, why it matters, and how it creates value.",
      'Now at TripleDart as a GTM Engineering Intern, applying the same builder mindset to go-to-market: engineering, data, and automation to create pipeline systems for B2B tech companies.',
      'Engineering taught me how to build. Leading a team taught me how to ship. Co-founding taught me how to think like an owner.',
    ],
    achievements: [
      'Smart India Hackathon #1 Finalist Internals',
      'IEEE Organizer',
      'Class Representative, 7 Semesters',
    ],
    strengths: [
      'Rapid Learner',
      'Highly Adaptive',
      'Disciplined',
      'Ownership-Driven',
      'Curiosity-Fueled',
    ],
  },

  experience: {
    code: '02 / EXPERIENCE',
    heading: 'Experience',
    items: [
      {
        role: 'GTM Engineering Intern',
        company: 'TripleDart',
        period: 'Present',
        description:
          'Building GTM systems through engineering, data, and automation for B2B tech.',
        tags: ['GTM Engineering', 'Automation', 'Data', 'RevOps'],
        current: true,
      },
      {
        role: 'Co-Founder',
        company: 'PetOlife',
        period: 'Dec 2026 – Present',
        description: 'Product development, business development, partnerships, strategy.',
        tags: ['Product', 'Business Development', 'Partnerships', 'Strategy'],
        current: true,
      },
      {
        role: 'Technical Team Lead',
        company: 'PetOlife',
        period: 'Sep – Nov 2026',
        description:
          'Led development team, code reviews, integrations, deployment pipelines, release planning.',
        tags: ['Team Leadership', 'Code Reviews', 'Integrations', 'Release Planning'],
      },
      {
        role: 'Full Stack Engineer',
        company: 'PetOlife',
        period: 'Jun – Aug 2026',
        description:
          'AI-integrated backend, Python, REST APIs, digitizing pet medical records, cloud deployment.',
        tags: ['Python', 'REST APIs', 'AI Integration', 'Cloud Deployment'],
      },
    ] as ExperienceItem[],
  },

  skills: {
    code: '03 / SKILLS',
    heading: 'Skills',
    categories: [
      {
        title: 'Engineering',
        code: 'SK.01',
        items: [
          { name: 'Python', highlight: true, projects: ['RazorRecover', 'PetOlife'] },
          { name: 'JavaScript', projects: ['Portfolio Website'] },
          { name: 'React', projects: ['RazorRecover', 'Insider Navs', 'Portfolio Website'] },
          { name: 'HTML', projects: ['RouteSaathi', 'InternSaathi'] },
          { name: 'SQL', projects: ['Insider Navs', 'InternSaathi', 'RazorRecover'] },
          { name: 'Bash/Shell', projects: ['DevOps & Systems'] },
          { name: 'OOP', projects: ['RazorRecover', 'Insider Navs'] },
        ],
      },
      {
        title: 'Backend & APIs',
        code: 'SK.02',
        items: [
          {
            name: 'FastAPI',
            highlight: true,
            projects: ['RazorRecover', 'Insider Navs', 'RouteSaathi', 'InternSaathi'],
          },
          { name: 'REST API Design', projects: ['PetOlife', 'RazorRecover', 'Insider Navs'] },
          { name: 'PostgreSQL', projects: ['Insider Navs'] },
          { name: 'DB Architecture', projects: ['Insider Navs', 'RazorRecover'] },
          { name: 'Caching & Load Balancing', projects: ['Insider Navs'] },
        ],
      },
      {
        title: 'DevOps & Systems',
        code: 'SK.03',
        items: [
          { name: 'Linux', highlight: true, projects: ['System Runtime', 'Deployments'] },
          { name: 'Docker', highlight: true, projects: ['PetOlife', 'Containerized Services'] },
          { name: 'Git/GitHub', projects: ['All Repositories'] },
          { name: 'CI/CD', projects: ['PetOlife', 'Portfolio Website'] },
          {
            name: 'AWS (CloudFormation, VPC, CDN, EC2, S3, ASG, ALB)',
            projects: ['PetOlife'],
          },
          { name: 'Vercel', projects: ['Web Deployments'] },
        ],
      },
      {
        title: 'AI Integrations',
        code: 'SK.04',
        items: [
          {
            name: 'ML Models & AI Web Integrations',
            projects: ['RouteSaathi', 'InternSaathi', 'PetOlife'],
          },
          { name: 'Gemini API', projects: ['RazorRecover'] },
          { name: 'LLM Agents', projects: ['RazorRecover'] },
        ],
      },
      {
        title: 'Product & GTM',
        code: 'SK.05',
        items: [
          { name: 'Product Development', projects: ['PetOlife'] },
          { name: 'Business Development', projects: ['PetOlife'] },
          { name: 'Strategic Partnerships', projects: ['PetOlife'] },
          { name: 'Product Roadmap', projects: ['PetOlife'] },
          { name: 'GTM Engineering', projects: ['TripleDart', 'RazorRecover'] },
          { name: 'Automation', projects: ['TripleDart', 'RazorRecover'] },
          { name: 'Team Leadership', projects: ['PetOlife'] },
          { name: 'Technical Presentations', projects: ['IEEE', 'SIH'] },
        ],
      },
      {
        title: 'Other',
        code: 'SK.06',
        items: [
          { name: 'System Design', projects: ['RazorRecover', 'Insider Navs'] },
          { name: 'UI/UX Fundamentals', projects: ['Portfolio Website', 'Insider Navs'] },
          { name: 'Cybersecurity Fundamentals', projects: ['Deloitte Cyber Sim'] },
        ],
      },
    ] as SkillCategory[],
  },

  projects: {
    code: '04 / PROJECTS',
    heading: "Things I've built with curiosity.",
    items: [
      {
        id: 'P.01',
        title: 'RazorRecover',
        status: 'Completed',
        description:
          'Built an autonomous revenue recovery engine featuring a dual-mode LLM agent with deterministic pattern matching and self-calibrating feedback loops, integrating Razorpay webhooks with idempotency-backed automated capture pipelines.',
        tech: ['React', 'FastAPI', 'Razorpay', 'SQLite', 'SciPy', 'Gemini API'],
        link: 'https://github.com/IRX358/razorrecover',
      },
      {
        id: 'P.02',
        title: 'Insider Navs',
        status: 'Ongoing',
        description:
          'A smart indoor navigation & information system designed with a custom graph DB, OSM data and a routing engine, combining it with a locally optimized data layer for fast, offline-friendly access.',
        tech: ['React', 'OSM', 'PostgreSQL', 'SQLite Cache', 'Routing Engine', 'FastAPI'],
        link: 'https://github.com/IRX358/Insider_Navs',
      },
      {
        id: 'P.03',
        title: 'RouteSaathi',
        status: 'Completed',
        description:
          'An AI-powered fleet management prototype designed to modernize the BMTC by bridging the gap between control centers and on-field conductors. Uses a recommendation engine to predict passenger demand and optimize bus-route allocation.',
        tech: ['Web Dev', 'FastAPI', 'Model Training'],
        link: 'https://github.com/IRX358/RouteSaathi-2.0',
      },
      {
        id: 'P.04',
        title: 'InternSaathi',
        status: 'Completed',
        description:
          'A student-friendly internship recommendation platform designed for inclusivity and low-bandwidth environments.',
        tech: ['Web Dev', 'FastAPI', 'MySQL', 'Model Training'],
        link: 'https://github.com/IRX358/InternSaathi',
      },
      {
        id: 'P.05',
        title: 'Portfolio Website',
        status: 'Completed',
        description:
          'Swiss editorial design system built with React, Vite, and TypeScript—featuring data-driven architecture, light/dark token parity, and interactive Linux Easter eggs.',
        tech: ['React', 'Tailwind CSS', 'TypeScript', 'Vite'],
        link: 'https://github.com/IRX358/irx358.github.io',
      },
    ] as ProjectItem[],
  },

  certifications: {
    code: '05 / CERTIFICATIONS',
    heading: 'Certifications',
    items: [
      { title: 'Responsive Web Dev', issuer: 'freeCodeCamp', code: 'freecodecamp' },
      { title: 'Frontend Dev React', issuer: 'HackerRank', code: 'hackerrank' },
      { title: 'REST API Intermediate', issuer: 'HackerRank', code: 'hackerrank' },
      { title: 'JavaScript Intermediate', issuer: 'HackerRank', code: 'hackerrank' },
      { title: 'Accenture Job Simulation', issuer: 'Forage', code: 'accenture' },
      { title: 'Deloitte Cyber Job Simulation', issuer: 'Forage', code: 'deloitte' },
    ] as CertificationItem[],
  },

  contact: {
    code: '06 / CONTACT',
    heading: "Let's build something.",
    subtext:
      'Open to conversations on product, GTM engineering, and building companies from zero. Not open to internships.',
    email: 'talk@irfan.qzz.io',
    placeholders: {
      name: 'Your name',
      email: 'you@company.com',
      message: 'What are we building?',
    },
  },

  footer: {
    copyright: '© 2026 Irfan IR | Built with curiosity.',
    tag: 'ALL GRID LINES INTENTIONAL',
  },
};

export type PortfolioData = typeof portfolioData;
