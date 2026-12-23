export type SectionId = 'About' | 'Work' | 'Projects' | 'Skills' | 'Contact' | 'Social Media';

export interface SocialLink {
  id: string;
  name: string;
  subtitle: string;
  note?: string;
  url: string;
  iconKey: 'linkedin' | 'github' | 'instagram' | 'x' | 'reddit' | 'discord' | 'steam';
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  roleAndContribution: string;
  architectureSteps: { label: string; detail: string }[];
  repoUrl?: string;
  demoUrl?: string;
  screenshotsStatus: string;
  challengesAndOutcomes?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: { name: string; context: string; verified: boolean }[];
}

export interface WorkEntry {
  organization: string;
  role: string;
  employmentType: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  isPendingTemplate?: boolean;
}

export const PROFILE = {
  name: 'Akilan K.',
  firstName: 'Akilan',
  lastInitial: 'K.',
  headline: 'Cloud Data & AI Security Architect',
  greeting: "Hello, I'm",
  intro:
    'Computer Science graduate building practical software across cloud, data, AI/ML, automation and security. Interested in dependable systems, secure application design and translating technical ideas into useful products.',
  education: [
    {
      degree: 'B.E. — Computer Science and Engineering',
      institution: 'Madras Institute of Technology, Anna University',
      period: '2022 – 2025',
    },
    {
      degree: 'Diploma — Petrochemical Engineering',
      institution: 'Nandha Polytechnic College',
      period: '2020 – 2022',
    },
  ],
  careerInterests: [
    'Cloud Infrastructure & DevOps Engineering',
    'AI & Machine Learning Systems',
    'Scalable Backend & Application Architecture',
    'Cybersecurity & Reliable Systems',
  ],
  technicalInterests: [
    'Python-based AI/ML workflows and interactive tooling',
    'Cloud-native deployments, automation, and containerization',
    'Web backends with Flask and data-driven interfaces with Streamlit',
    'Media processing and practical developer utilities',
  ],
  professionalGoals:
    'Designing secure, dependable and scalable systems that bring together cloud infrastructure, data engineering and applied AI.',
  email: null as string | null,
  resumeUrl: null as string | null,
};

/**
 * Exact verified social & external shortcut URLs from the specification.
 * Do not modify URLs or invent additional profile links.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    subtitle: 'Public professional profile',
    url: 'https://www.linkedin.com/in/akilanofficial/',
    iconKey: 'linkedin',
  },
  {
    id: 'github',
    name: 'GitHub',
    subtitle: 'Public code & repositories',
    url: 'https://github.com/Akil81485',
    iconKey: 'github',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: 'Public social profile',
    url: 'https://www.instagram.com/aki_l_an/',
    iconKey: 'instagram',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    subtitle: 'Public profile (@Akilan3official)',
    url: 'https://x.com/Akilan3official',
    iconKey: 'x',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    subtitle: 'Public profile (u/codex3ak)',
    url: 'https://www.reddit.com/user/codex3ak/',
    iconKey: 'reddit',
  },
  {
    id: 'discord',
    name: 'Discord',
    subtitle: 'Personal Discord app (requires login)',
    note: 'Login-dependent personal interface, not a public profile',
    url: 'https://discord.com/channels/@me',
    iconKey: 'discord',
  },
  {
    id: 'steam',
    name: 'Steam Store',
    subtitle: 'General Steam Storefront',
    note: 'General Steam Store link, not a verified personal profile',
    url: 'https://store.steampowered.com/',
    iconKey: 'steam',
  },
];

export const WORK_ENTRIES: WorkEntry[] = [
  {
    organization: 'Smrikaam Technologies LLP',
    role: 'AI & ML Associate',
    employmentType: 'Full-time',
    duration: 'Jul 2026 – Present',
    responsibilities: [
      'Contribute to AI/ML and software application development within a startup engineering environment.',
      'Work across implementation stages, including requirements understanding, development, testing and deployment support.',
    ],
    technologies: ['Python', 'AI / ML', 'Web Development', 'Automation'],
    contributions: [
      'End-to-end engineering contributions are represented through the projects and technical work documented in this portfolio.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'youtube-audio-master',
    name: 'YouTube Audio Master',
    tagline: 'Flask · AAC / ALAC Audio Conversion',
    overview:
      'A Flask web application built for converting YouTube videos and playlists into high-quality AAC and ALAC audio formats.',
    problemStatement:
      'Downloading and converting individual YouTube videos or full playlists into lossless ALAC or clean AAC audio formats manually requires multi-step CLI workflows.',
    solution:
      'Implemented a Flask-backed interface that accepts YouTube video or playlist URLs and orchestrates conversion into AAC and ALAC audio outputs.',
    technologies: ['Python', 'Flask', 'AAC', 'ALAC'],
    roleAndContribution:
      'Application development using Flask and Python for handling media conversion requests (additional granular role details pending).',
    architectureSteps: [
      { label: 'Web Client', detail: 'Video / Playlist URL + Format (AAC / ALAC)' },
      { label: 'Flask Server', detail: 'Request validation & job orchestration' },
      { label: 'Audio Pipeline', detail: 'Stream extraction & AAC / ALAC encoding' },
      { label: 'Output File', detail: 'Downloadable audio track / archive' },
    ],
    screenshotsStatus: 'Project screenshots pending — ready to be placed in assets.',
  },
  {
    id: 'ats-skill-gap-analyzer',
    name: 'ATS – Job Skill Gap Analyzer',
    tagline: 'Python · Streamlit',
    overview:
      'A Python and Streamlit application that analyses job requirements and highlights skill gaps against candidate qualifications.',
    problemStatement:
      'Job seekers often struggle to see which required technical competencies are missing or underrepresented when matching their profile to a target job description.',
    solution:
      'Built an interactive Streamlit application in Python that parses job requirements and surfaces missing skills and alignment gaps clearly.',
    technologies: ['Python', 'Streamlit'],
    roleAndContribution:
      'Developed the Python analysis logic and interactive Streamlit user interface (detailed metrics and repository link pending).',
    architectureSteps: [
      { label: 'User Input', detail: 'Resume text & target job description' },
      { label: 'Python Analyzer', detail: 'Requirement extraction & skill matching' },
      { label: 'Gap Engine', detail: 'Matched vs. missing competency comparison' },
      { label: 'Streamlit UI', detail: 'Interactive skill gap breakdown' },
    ],
    screenshotsStatus: 'Project screenshots pending — ready to be placed in assets.',
  },
  {
    id: 'ai-clinical-experience-transfer-agent',
    name: 'AI Clinical Experience Transfer Agent',
    tagline: 'AI Project Concept',
    overview:
      'An AI project focused on preserving and transferring clinical expertise across practitioners and workflows.',
    problemStatement:
      'Valuable tacit clinical experience and case reasoning are often siloed with individual practitioners and difficult to structure for knowledge transfer.',
    solution:
      'Designed an AI agent workflow oriented around capturing, structuring, and transferring clinical domain expertise safely.',
    technologies: ['Python', 'AI / ML'],
    roleAndContribution:
      'Conceptualization and AI workflow design (implemented architecture details, screenshots, and repository link pending).',
    architectureSteps: [
      { label: 'Clinical Knowledge', detail: 'Domain insights & practitioner patterns' },
      { label: 'AI Agent Core', detail: 'Knowledge structuring & context retrieval' },
      { label: 'Transfer Interface', detail: 'Actionable clinical guidance output' },
    ],
    screenshotsStatus: 'Project screenshots pending — ready to be placed in assets.',
  },
  {
    id: 'hrk',
    name: 'HRK',
    tagline: 'Software Project',
    overview:
      'Software project listed in Akilan K.’s portfolio repository.',
    problemStatement:
      'Project problem statement pending — ready to be supplied.',
    solution:
      'Software implementation details, architecture, and source link are awaiting verification from the author.',
    technologies: ['Software Engineering'],
    roleAndContribution:
      'Author / Developer (specific responsibilities and stack details pending).',
    architectureSteps: [
      { label: 'HRK Module', detail: 'Core software workflow (details pending)' },
      { label: 'Output', detail: 'Verified outcomes pending documentation' },
    ],
    screenshotsStatus: 'Project screenshots pending — ready to be placed in assets.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    items: [
      { name: 'Python', context: 'Application development, automation and AI/ML workflows', verified: true },
      { name: 'C / C++', context: 'Programming fundamentals and problem solving', verified: true },
      { name: 'SQL', context: 'Relational data querying and application data workflows', verified: true },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      { name: 'HTML & CSS', context: 'Web interface structure and styling', verified: true },
      { name: 'React & TypeScript', context: 'Portfolio and web application development', verified: true },
      { name: 'Streamlit', context: 'Interactive data and AI application interfaces', verified: true },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      { name: 'Flask', context: 'Python web application and API development', verified: true },
      { name: 'Node.js', context: 'Backend and automation workflows', verified: true },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'SQL', context: 'Relational database querying', verified: true },
      { name: 'PostgreSQL', context: 'Relational database experience', verified: true },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    items: [
      { name: 'AWS', context: 'Lambda, S3 and EC2', verified: true },
      { name: 'Microsoft Azure', context: 'Cloud platform and services', verified: true },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps and Infrastructure',
    items: [
      { name: 'Docker & Kubernetes', context: 'Containerization and orchestration', verified: true },
      { name: 'GitHub Actions', context: 'CI/CD automation', verified: true },
      { name: 'Linux', context: 'Development and deployment environments', verified: true },
    ],
  },
  {
    id: 'aiml',
    title: 'AI and Machine Learning',
    items: [
      { name: 'TensorFlow & PyTorch', context: 'Deep learning model development', verified: true },
      { name: 'Scikit-learn', context: 'Machine learning workflows', verified: true },
      { name: 'CNN, NLP & Transformers', context: 'Computer vision and language-model concepts', verified: true },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: [
      { name: 'Git & GitHub', context: 'Source control and repository workflows', verified: true },
      { name: 'Automation', context: 'Engineering workflows and task automation', verified: true },
    ],
  },
];

export const PRIMARY_DESKTOP_SECTIONS: { id: Exclude<SectionId, 'Social Media'>; label: string }[] = [
  { id: 'About', label: 'About' },
  { id: 'Work', label: 'Work' },
  { id: 'Projects', label: 'Projects' },
  { id: 'Skills', label: 'Skills' },
  { id: 'Contact', label: 'Contact' },
];
