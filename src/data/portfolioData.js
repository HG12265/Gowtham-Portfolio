/**
 * Centralized Portfolio Content & Verified Personal Data (Phase 03)
 * Primary factual source: Verified resume-derived profile supplied in Phase 03.
 * Supplementary references: itsgowtham.vercel.app, LinkedIn, GitHub.
 *
 * Note: Future Phase 04-07 sections (Skills, Projects, Education, Experience,
 * Certifications, Achievements, Leadership) are stored here in centralized form
 * only and are intentionally NOT rendered until their respective phases.
 */
export const PORTFOLIO_DATA = {
  brand: {
    name: 'GOWTHAM',
    monogram: 'G',
    identityLabel: 'CRIMSON NOIR',
    editionLabel: 'PORTFOLIO // EDITION 03',
  },
  preloader: {
    label: 'CRIMSON NOIR',
    statusReady: 'EXHIBITION READY',
    skipLabel: 'Skip Intro',
  },
  profile: {
    fullName: 'G. Gowtham',
    displayName: 'Gowtham',
    brandingTitle: 'Full Stack Developer',
    supportingIdentity: 'MCA Candidate | Full Stack Developer',
    location: 'Salem, Tamil Nadu, India',
    currentEducation: 'MCA — Periyar University',
    educationDetail: 'Master of Computer Applications · Periyar University, Salem (2025–2027, Pursuing)',
    undergraduateSummary: 'BCA — AVS Arts & Science College, Omalur (2022–2025 · 75%)',
    professionalFocus: 'Full Stack Development & Software Engineering',
    email: 'itsgowtham.dev@gmail.com',
    referencePortfolioUrl: 'https://itsgowtham.vercel.app/',
    portrait: {
      src: '/images/gowtham-portrait.webp',
      alt: 'Studio portrait of G. Gowtham in Crimson Noir lighting',
      width: 1122,
      height: 1402,
      caption: 'G. GOWTHAM // SALEM, INDIA',
    },
  },
  hero: {
    sectionIndex: '01 — THE INTRODUCTION',
    eyebrow: 'THE PERSONAL PORTFOLIO OF',
    heading: 'GOWTHAM.',
    roleLabel: 'FULL STACK DEVELOPER · MCA CANDIDATE',
    tagline: 'Beyond the ordinary.',
    description: 'Building scalable web applications and meaningful digital experiences.',
    ctaLabel: 'EXPLORE MY WORLD',
    ctaTarget: '#about',
    scrollLabel: 'SCROLL TO EXPLORE',
    sculptureCaption: 'INTERACTIVE SCULPTURE // STUDIO NO. 01',
  },
  about: {
    sectionIndex: '02 — PERSONAL IDENTITY',
    heading: 'Behind the identity.',
    introHeading: "I'm Gowtham.",
    title: 'Full Stack Developer',
    tagline: 'Building reliable digital solutions for real-world challenges.',
    paragraphs: [
      "I'm an MCA candidate and full-stack developer passionate about building reliable, scalable, and meaningful web applications. My work focuses on transforming real-world requirements into functional digital solutions, from responsive interfaces to robust backend systems.",
      "Through university-level software projects and hands-on internships, I've gained practical experience in developing academic portals, examination platforms, and database-driven applications.",
      'My technical interests include software engineering, backend development, RESTful APIs, and building scalable web applications. I enjoy working across the full development lifecycle, combining frontend experiences with structured backend architecture and efficient data management.',
      'Beyond development, my experience as a Department President has strengthened my teamwork, communication, mentoring, coordination, and leadership skills.',
    ],
    interests: [
      'Full Stack Web Development',
      'Software Engineering',
      'Backend Development',
      'Web Application Development',
      'Database-Driven Applications',
    ],
    wordmark: {
      primary: 'Gowtham',
      secondary: 'G.',
      caption: 'SALEM · TAMIL NADU · INDIA',
    },
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/HG12265',
      href: 'https://github.com/HG12265',
      ariaLabel: 'Visit Gowtham on GitHub (opens in a new tab)',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/gowtham-g-b75990292',
      href: 'https://www.linkedin.com/in/gowtham-g-b75990292/',
      ariaLabel: 'Visit Gowtham on LinkedIn (opens in a new tab)',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'itsgowtham.dev@gmail.com',
      href: 'mailto:itsgowtham.dev@gmail.com',
      ariaLabel: 'Send an email to Gowtham at itsgowtham.dev@gmail.com',
      external: false,
    },
  ],

  /* ========================================================================
     FUTURE PHASE DATA (CENTRALIZED FOR PHASE 04–07 — NOT RENDERED IN PHASE 03)
     ======================================================================== */
  skills: {
    programming: ['Python'],
    frontend: ['React.js', 'Next.js', 'HTML', 'CSS'],
    backend: ['Node.js', 'Express.js', 'FastAPI', 'RESTful APIs'],
    databases: ['MySQL', 'MongoDB'],
    toolingAndDeployment: ['Git', 'GitHub', 'Docker', 'cPanel'],
  },
  featuredProjects: [
    {
      id: 'periyar-academic-portal',
      index: '01',
      title: 'Periyar University Academic Portal – Schools & Departments',
      technologies: ['Next.js', 'Node.js', 'Express.js', 'MySQL'],
      description:
        'Responsive database-driven academic portal for managing school and department information, with a structured full-stack architecture supporting scalable content management and production deployment.',
    },
    {
      id: 'cs-pg-entrance-portal',
      index: '02',
      title: 'Computer Science Department – PG Entrance Examination Portal',
      technologies: ['React.js', 'Python FastAPI', 'MySQL'],
      description:
        'Production-oriented online examination platform supporting candidate registration, authentication, examination workflows, answer submission, and result processing.',
    },
    {
      id: 'periyar-phd-entrance-portal',
      index: '03',
      title: 'Periyar University – Ph.D. Entrance Examination Portal',
      technologies: ['React.js', 'Python FastAPI', 'MySQL'],
      description:
        'Online examination platform supporting candidate verification, authentication, question delivery, examination management, concurrent candidate activity, answer submission, and result processing.',
    },
    {
      id: 'cs-mentor-mentee-system',
      index: '04',
      title: 'Computer Science Department – Mentor-Mentee Management System',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
      description:
        'Centralized academic mentoring platform supporting mentor allocation, student records, academic monitoring, dashboards, and reporting.',
    },
  ],
  education: [
    {
      id: 'mca',
      degree: 'MCA',
      fullDegree: 'Master of Computer Applications',
      institution: 'Periyar University, Salem',
      period: '2025–2027',
      status: 'Pursuing',
      score: null,
    },
    {
      id: 'bca',
      degree: 'BCA',
      fullDegree: 'Bachelor of Computer Applications',
      institution: 'AVS Arts & Science College, Omalur',
      period: '2022–2025',
      status: 'Completed',
      score: '75%',
    },
    {
      id: 'hsc',
      degree: 'HSC',
      fullDegree: 'Higher Secondary Certificate',
      institution: 'Government Higher Secondary School, Chinnapillaiyur',
      period: '2020–2022',
      status: 'Completed',
      score: '73%',
    },
    {
      id: 'sslc',
      degree: 'SSLC',
      fullDegree: 'Secondary School Leaving Certificate',
      institution: 'Government Higher Secondary School, Chinnapillaiyur',
      period: '2019–2020',
      status: 'Completed',
      score: '78%',
    },
  ],
  internships: [
    {
      id: 'tech-s-cube',
      role: 'Full Stack Development Intern',
      organization: 'Tech S Cube',
      duration: 'June 2026',
      summary:
        'Worked on an online compiler project involving frontend development, backend development, application workflows, and integration of core compiler functionality.',
    },
    {
      id: 'optimus-technocrats',
      role: 'Web Development Intern',
      organization: 'Optimus Technocrats (India)',
      duration: 'December 2023, 15 days',
      summary:
        'Completed practical web development project work involving modern web technologies.',
    },
  ],
  leadership: [
    {
      id: 'department-president',
      role: 'Department President',
      category: 'Student Technical Leadership',
      summary:
        'Coordinated student activities, technical events, departmental initiatives, workshops, peer learning, and knowledge-sharing sessions.',
    },
  ],
  certifications: [
    {
      id: 'nptel-python',
      title: 'The Joy of Computing using Python',
      issuer: 'NPTEL',
      period: 'January–April 2026',
    },
    {
      id: 'oracle-foundations',
      title: 'Oracle Certified Foundations Associate',
      issuer: 'Oracle University',
      period: 'March 2024',
    },
    {
      id: 'infosys-cyber-audits',
      title: 'Cyber Security Audits Course',
      issuer: 'Infosys Springboard',
      period: 'September 2024',
    },
  ],
  achievements: [
    {
      id: 'state-symposium-2026',
      title: 'First Place — State-Level Technical Symposium',
      venue: 'AVS College',
      year: '2026',
    },
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'featured-projects',
    numericTarget: PORTFOLIO_DATA.featuredProjects.length,
    padLength: 2,
    displayValue: String(PORTFOLIO_DATA.featuredProjects.length).padStart(2, '0'),
    label: 'Featured Projects',
    note: 'Resume-listed applications',
  },
  {
    id: 'internships',
    numericTarget: PORTFOLIO_DATA.internships.length,
    padLength: 2,
    displayValue: String(PORTFOLIO_DATA.internships.length).padStart(2, '0'),
    label: 'Internships',
    note: 'Practical industry training',
  },
  {
    id: 'current-degree',
    numericTarget: null,
    displayValue: PORTFOLIO_DATA.education[0].degree,
    label: 'Currently Pursuing',
    note: PORTFOLIO_DATA.education[0].institution,
  },
];

export const ABOUT_IDENTITY_DETAILS = [
  {
    id: 'name',
    label: 'NAME',
    value: PORTFOLIO_DATA.profile.fullName,
    icon: 'user',
  },
  {
    id: 'role',
    label: 'CURRENT ROLE',
    value: `${PORTFOLIO_DATA.profile.brandingTitle} | MCA Candidate`,
    icon: 'briefcase',
  },
  {
    id: 'location',
    label: 'BASED IN',
    value: PORTFOLIO_DATA.profile.location,
    icon: 'mapPin',
  },
  {
    id: 'education',
    label: 'CURRENT EDUCATION',
    value: PORTFOLIO_DATA.profile.currentEducation,
    icon: 'graduationCap',
  },
  {
    id: 'focus',
    label: 'PROFESSIONAL FOCUS',
    value: PORTFOLIO_DATA.profile.professionalFocus,
    icon: 'layers',
  },
].filter((item) => Boolean(item.value && String(item.value).trim()));
