export type SectionId = 'ThisPC' | 'About' | 'Work' | 'Projects' | 'Skills' | 'Research' | 'Certifications' | 'Resume' | 'Contact' | 'RecycleBin' | 'Social Media';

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
  category: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  roleAndContribution: string;
  architectureSteps: { label: string; detail: string }[];
  repoUrl?: string;
  relatedRepoUrls?: { label: string; url: string }[];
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
    role: 'Cloud Data & AI Architect',
    employmentType: 'Full-time',
    duration: 'Nov 2026 – Present',
    responsibilities: [
      'Architecting cloud infrastructure, data pipelines and automated MLOps workflows for R&D-driven software and AI products.',
      'Working across application architecture, automation and production delivery, from development environments to deployment workflows.',
    ],
    technologies: ['Cloud Infrastructure', 'Data Engineering', 'AI / ML', 'MLOps', 'Automation'],
    contributions: [
      'LinkedIn profile describes containerized CI/CD, automated cloud provisioning and end-to-end data-to-AI delivery work.',
    ],
  },
  {
    organization: 'Smrikaam Technologies LLP',
    role: 'AI & ML Associate',
    employmentType: 'Full-time',
    duration: 'Jul 2026 – Dec 2026',
    responsibilities: [
      'Developed R&D-driven tools, software solutions and industrial technology products for real-world applications.',
      'Worked across AI/ML, architecture, data, networking, DevOps and end-to-end implementation.',
    ],
    technologies: ['Python', 'AI / ML', 'Software Engineering', 'Data', 'DevOps'],
    contributions: [
      'Translated research and requirements into software implementations and deployment workflows.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'experience-gpt',
    name: 'ExperienceGPT — AI Clinical Experience Transfer',
    tagline: 'Python · Sentence Transformers · Streamlit · Semantic Retrieval',
    category: 'Healthcare AI',
    overview: 'An AI clinical knowledge-transfer prototype that structures historical expert cases and retrieves semantically similar experiences to support learning by junior clinicians.',
    problemStatement: 'Clinical reasoning, treatment pathways and lessons learned can remain distributed across individual practitioners and are difficult to search or reuse when experts are unavailable.',
    solution: 'The documented pipeline preprocesses structured clinical experience, creates text embeddings with all-MiniLM-L6-v2, ranks similar cases using vector similarity and presents retrieved experience through a Streamlit interface.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Sentence Transformers', 'Streamlit'],
    roleAndContribution: 'Designed and implemented the project workflow, AI retrieval pipeline and Streamlit prototype. The repository includes pipeline code, app code, verification scripts and clinical-experience data files.',
    architectureSteps: [
      { label: 'Clinical Dataset', detail: 'Structured case details, decisions and lessons' },
      { label: 'Preprocessing', detail: 'Clean, normalize and prepare clinical text' },
      { label: 'Embedding Model', detail: 'all-MiniLM-L6-v2 sentence embeddings' },
      { label: 'Retrieval Engine', detail: 'Cosine similarity and ranked similar cases' },
      { label: 'Streamlit UI', detail: 'Review retrieved experience and context' },
    ],
    repoUrl: 'https://github.com/Akil81485/AI-Clinical-Experience-Transfer-Agent',
    relatedRepoUrls: [{ label: 'Research Phases & Technical Documents', url: 'https://github.com/Akil81485/AI_Phase1' }],
    screenshotsStatus: 'Application and pipeline source are present in the public repository; portfolio-specific screenshots can be added later.',
    challengesAndOutcomes: 'The repository documents semantic case retrieval and similarity ranking. This is a knowledge-support prototype, not a clinically validated diagnostic or treatment system.',
  },
  {
    id: 'offline-document-qa',
    name: 'AI-Powered Document Q&A System',
    tagline: 'React · Express · PDF Parsing · Local LLM',
    category: 'Applied AI',
    overview: 'A document-grounded question-answering web application that lets a user upload a PDF and ask questions whose answers should be supported by the document text.',
    problemStatement: 'Finding specific information in long documents is time-consuming, while unconstrained AI answers can introduce unsupported information.',
    solution: 'The application extracts PDF text, maintains a document session and sends user questions with document context to an LLM. Its documented prompt rules require a clear fallback when the answer is absent.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'PDF Parse', 'Ollama / LLM Integration'],
    roleAndContribution: 'Built the full-stack prototype structure, including PDF upload and validation, text extraction, chat UI, session-based history and question-answer API routes.',
    architectureSteps: [
      { label: 'PDF Upload', detail: 'Validate PDF type and file size' },
      { label: 'Text Extraction', detail: 'Parse document text on the server' },
      { label: 'Context Session', detail: 'Associate document text and chat history' },
      { label: 'LLM Request', detail: 'Answer with document-only instructions' },
      { label: 'Chat UI', detail: 'Display answer and conversation history' },
    ],
    repoUrl: 'https://github.com/Akil81485/DOCUMNET-ANSWER-LLM-OFFLINE-MODEL',
    screenshotsStatus: 'Frontend and backend source plus setup, architecture and testing documentation are available in the repository.',
    challengesAndOutcomes: 'The README describes an Ollama-based local mode, while older documentation also references an Anthropic integration. Deployment configuration should be checked before describing the current runtime as fully offline.',
  },
  {
    id: 'dataflex-engine',
    name: 'Dataflex Engine — Multi-Modal AI Pipeline',
    tagline: 'Python · TensorFlow · PyTorch · Graph AI · XAI',
    category: 'AI Research',
    overview: 'An experimental multi-modal data-processing concept covering text, images, audio, video, tabular data, graphs, time series and document formats.',
    problemStatement: 'Separate data modalities often require different ingestion and preprocessing paths, making it difficult to combine their features for shared analysis.',
    solution: 'The project outlines modality-specific loaders and preprocessing, feature extraction with CNN, LSTM, GRU and text models, feature combination and a model-analysis stage.',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'OpenCV', 'Librosa', 'NetworkX', 'SHAP'],
    roleAndContribution: 'Created the pipeline concept and Python preprocessing/model components. The current code contains illustrative and placeholder functions, so the project is presented as experimental rather than a production-ready platform.',
    architectureSteps: [
      { label: 'Data Ingestion', detail: 'Documents, images, audio, graphs and tables' },
      { label: 'Preprocessing', detail: 'Clean and normalize each modality' },
      { label: 'Feature Extraction', detail: 'CNN, recurrent models and text features' },
      { label: 'Feature Fusion', detail: 'Combine modality representations' },
      { label: 'Model Analysis', detail: 'Classifier experiments and SHAP exploration' },
    ],
    repoUrl: 'https://github.com/Akil81485/Multi-Model-',
    screenshotsStatus: 'Repository contains a Jupyter notebook and Python preprocessing / explainability script.',
    challengesAndOutcomes: 'A research-oriented implementation. Some data loaders and model-selection steps are explicitly placeholders and the example training path is illustrative.',
  },
  {
    id: 'blood-cell-identification',
    name: 'Blood Cell Identification using Image Processing',
    tagline: 'Python · Image Processing · CNN Exploration',
    category: 'Computer Vision',
    overview: 'A computer-vision project exploring identification of blood-cell categories from sample images using Python image-processing scripts.',
    problemStatement: 'Manual inspection of cell images can be repetitive and requires a consistent process for preparing and classifying image samples.',
    solution: 'The public repository contains Python scripts, sample-image material and project specification/presentation documents for the blood-cell identification workflow.',
    technologies: ['Python', 'Image Processing', 'Computer Vision', 'CNN'],
    roleAndContribution: 'Developed the project code and supporting academic documentation. The public repository includes group.py, pro.py and sample image resources.',
    architectureSteps: [
      { label: 'Cell Images', detail: 'Input sample image collection' },
      { label: 'Image Preparation', detail: 'Read and prepare image samples' },
      { label: 'Feature / Model Stage', detail: 'Image-based classification workflow' },
      { label: 'Prediction', detail: 'Blood-cell identification output' },
    ],
    repoUrl: 'https://github.com/Akil81485/Blood-Cell-Identification-using-Image-Processing',
    screenshotsStatus: 'Sample images and project documentation are present in the repository.',
    challengesAndOutcomes: 'No independently verified benchmark is published in the repository README; performance values are intentionally not displayed here.',
  },
  {
    id: 'forticrypt',
    name: 'FortiCrypt — Five-Layer Hybrid Data Protection',
    tagline: 'Security Engineering · Cryptography · Steganography',
    category: 'Cybersecurity',
    overview: 'A layered data-protection project exploring a hybrid approach to protecting information through multiple security and concealment components.',
    problemStatement: 'Sensitive files can be exposed when a single protection mechanism is treated as the only security boundary.',
    solution: 'The repository contains a project paper, a web presentation and Python artifacts associated with hybrid encryption, steganography, email and storage workflows.',
    technologies: ['Python', 'Cryptography Concepts', 'Steganography', 'Data Protection'],
    roleAndContribution: 'Worked on the five-layer data-protection project and its supporting documentation and implementation artifacts.',
    architectureSteps: [
      { label: 'Input Data', detail: 'File or message selected for protection' },
      { label: 'Protection Layers', detail: 'Layered hybrid security workflow' },
      { label: 'Concealment', detail: 'Steganography-related component' },
      { label: 'Storage / Transfer', detail: 'Supporting upload and communication artifacts' },
      { label: 'Recovery', detail: 'Authorized data recovery workflow' },
    ],
    repoUrl: 'https://github.com/Akil81485/FORTICRYPT-A-FIVE-LAYERED-HYBRID-SYMPHONY-OF-SECURITY-FOR-DATA-PROTECTION',
    screenshotsStatus: 'Project PDF and web presentation files are available in the public repository.',
    challengesAndOutcomes: 'Presented as a project prototype and documentation set; no formal security audit or cryptographic assurance claim is made.',
  },
  {
    id: 'linux-block-snapshot',
    name: 'Linux Kernel Block Device Snapshot Subsystem',
    tagline: 'Linux Kernel · C · Rust · Copy-on-Write',
    category: 'Systems Engineering',
    overview: 'A Linux kernel module project for creating block-device snapshots using a Copy-on-Write approach and restoring a device to its pre-mount state.',
    problemStatement: 'Testing and experimentation on mounted block devices can modify data that developers may need to restore to an earlier state.',
    solution: 'The documented subsystem intercepts writes, preserves original blocks and exposes activation, deactivation and restore operations through syscall and ioctl interfaces, with a C user library and Rust CLI.',
    technologies: ['Linux Kernel', 'C', 'Rust', 'IOCTL', 'Syscalls', 'Copy-on-Write'],
    roleAndContribution: 'Contributed to a systems-level project with kernel module, user-space interface, CLI and test workflows described in the repository.',
    architectureSteps: [
      { label: 'Block Device', detail: 'Register a target device' },
      { label: 'Snapshot Module', detail: 'Intercept write operations' },
      { label: 'CoW Store', detail: 'Preserve original blocks' },
      { label: 'User Interface', detail: 'C library and Rust CLI via ioctl / syscall' },
      { label: 'Restore', detail: 'Restore saved snapshot state' },
    ],
    repoUrl: 'https://github.com/Akil81485/Block-Level-Snapshot-for-Linux-File-System',
    screenshotsStatus: 'Detailed README, tests and manual deployment instructions are available in the repository.',
    challengesAndOutcomes: 'README distinguishes a stable V1 test path from an experimental V2 path with documented filesystem and timing limitations.',
  },
  {
    id: 'community-detection',
    name: 'Community Detection Framework',
    tagline: 'Graph Theory · Network Analysis · Clustering',
    category: 'Data Science',
    overview: 'A graph-analysis project focused on identifying and visualizing communities within network structures.',
    problemStatement: 'Relationships in a network can hide clusters and densely connected groups that are difficult to recognize from raw edge lists.',
    solution: 'The project explores community detection using graph-theory and clustering techniques, with algorithmic analysis and visual output.',
    technologies: ['Python', 'Graph Theory', 'Network Analysis', 'Clustering', 'Data Visualization'],
    roleAndContribution: 'Developed algorithms and visualizations for detecting and analysing communities in network graphs, as described in the LinkedIn project entry.',
    architectureSteps: [
      { label: 'Network Data', detail: 'Graph nodes and relationships' },
      { label: 'Graph Modeling', detail: 'Build network representation' },
      { label: 'Community Algorithm', detail: 'Detect densely connected groups' },
      { label: 'Visualization', detail: 'Present communities and structure' },
    ],
    repoUrl: 'https://github.com/Akil81485/community-detection-framework',
    screenshotsStatus: 'Repository contains a project artifact and conference-template PDF; portfolio screenshots are not yet added.',
    challengesAndOutcomes: 'No quantitative benchmark is published in the repository metadata.',
  },
  {
    id: 'aave-credit-score',
    name: 'Aave Credit Score',
    tagline: 'Python · DeFi · Lending Risk Analysis',
    category: 'FinTech',
    overview: 'A project repository for exploring a credit-scoring mechanism using Aave protocol data and decentralized-finance lending signals.',
    problemStatement: 'Decentralized lending activity can contain behavioural and transaction signals that are useful when studying borrower risk.',
    solution: 'The project description focuses on integrating DeFi data and analysing lending risk as part of a credit-score implementation.',
    technologies: ['Python', 'DeFi', 'Aave Protocol', 'Data Analysis'],
    roleAndContribution: 'Worked on the repository and analysis for an Aave-oriented credit-scoring mechanism. Detailed model methodology and evaluation metrics are not documented in the current README.',
    architectureSteps: [
      { label: 'Aave Data', detail: 'Protocol and lending activity inputs' },
      { label: 'Data Preparation', detail: 'Prepare relevant borrower signals' },
      { label: 'Risk Features', detail: 'Analyse lending-related indicators' },
      { label: 'Credit Score', detail: 'Scoring output / analysis' },
    ],
    repoUrl: 'https://github.com/Akil81485/aave-credit-score',
    screenshotsStatus: 'Public repository currently has a short README; detailed implementation evidence can be added as documentation improves.',
    challengesAndOutcomes: 'Presented as a project implementation / analysis; no validated credit-risk performance metric is claimed.',
  },
  {
    id: 'ats-skill-gap-analyzer',
    name: 'ATS — Job Skill Gap Analyzer',
    tagline: 'Python · Streamlit · NLP · Plotly',
    category: 'AI Application',
    overview: 'A Streamlit application that compares a resume with a job description, estimates skill alignment and highlights missing competencies.',
    problemStatement: 'Job seekers need a practical way to understand how their resume matches a target role and which skills require attention.',
    solution: 'The app accepts PDF/TXT uploads or pasted resume text, extracts skills using rule-based NLP matching, visualizes match scores and suggests learning resources and mini-projects.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'PyPDF', 'Regex'],
    roleAndContribution: 'Built the Python analysis flow and Streamlit interface for resume/job-description comparison, skill-gap reporting and learning suggestions.',
    architectureSteps: [
      { label: 'Resume Input', detail: 'PDF, TXT or pasted text' },
      { label: 'Job Description', detail: 'Extract target role requirements' },
      { label: 'Skill Extraction', detail: 'Rule-based NLP and regex matching' },
      { label: 'Gap Analysis', detail: 'Matched and missing skills' },
      { label: 'Results UI', detail: 'Score, recommendations and role ideas' },
    ],
    repoUrl: 'https://github.com/Akil81485/ATS',
    demoUrl: 'https://atsbyakilank.streamlit.app/',
    screenshotsStatus: 'The repository README includes an application screenshot.',
    challengesAndOutcomes: 'The README documents skill matching, Plotly score visualization, learning links, mini-project suggestions and alternative role recommendations.',
  },
  {
    id: 'youtube-audio-master',
    name: 'YouTube Audio Master',
    tagline: 'Flask · yt-dlp · FFmpeg · AAC / ALAC',
    category: 'Web Application',
    overview: 'A Flask web application for converting YouTube videos and playlists into AAC or Apple Lossless (ALAC) audio files.',
    problemStatement: 'Extracting audio from individual videos or playlists and converting it into a chosen format can require several separate command-line steps.',
    solution: 'The web interface accepts video or playlist URLs, uses yt-dlp for media retrieval and FFmpeg for audio extraction and conversion, and provides progress feedback and file-conflict handling.',
    technologies: ['Python', 'Flask', 'yt-dlp', 'FFmpeg', 'Gunicorn', 'HTML', 'CSS'],
    roleAndContribution: 'Built the Flask application workflow, conversion orchestration and user-facing download experience.',
    architectureSteps: [
      { label: 'Web Interface', detail: 'Submit video / playlist URL' },
      { label: 'Flask Backend', detail: 'Validate request and coordinate job' },
      { label: 'yt-dlp', detail: 'Retrieve available audio stream' },
      { label: 'FFmpeg', detail: 'Encode AAC or ALAC output' },
      { label: 'Download', detail: 'Return generated audio file' },
    ],
    repoUrl: 'https://github.com/Akil81485/YouTube-Audio-Master-High-Quality-YouTube-to-AAC-and-ALAC-Converter',
    screenshotsStatus: 'Repository README documents features, setup and Render deployment steps.',
    challengesAndOutcomes: 'Includes playlist handling, unavailable-video skipping, duplicate/file-conflict handling and user-facing conversion status.',
  },
  {
    id: 'snaptube-web',
    name: 'SnapTube Web — M4A Downloader',
    tagline: 'React · Node.js · Express · yt-dlp-exec',
    category: 'Web Application',
    overview: 'A lightweight React and Node.js application for downloading audio from YouTube videos or playlists in M4A format.',
    problemStatement: 'Playlist downloads can fail when individual videos are unavailable, and repeated items can create duplicate files.',
    solution: 'The documented app supports single-video and playlist downloads, skips unavailable items, avoids duplicate downloads and allows a configurable output folder.',
    technologies: ['React', 'Node.js', 'Express', 'Axios', 'yt-dlp-exec'],
    roleAndContribution: 'Developed the React client and Express server workflow for submitting download requests and displaying per-video results.',
    architectureSteps: [
      { label: 'React Client', detail: 'Submit video or playlist URL' },
      { label: 'Express API', detail: 'Receive and validate download request' },
      { label: 'yt-dlp-exec', detail: 'Process audio download' },
      { label: 'File Handling', detail: 'Skip unavailable and duplicate items' },
      { label: 'Result UI', detail: 'Show download status' },
    ],
    repoUrl: 'https://github.com/Akil81485/YT-M4A-Web-Downloader',
    screenshotsStatus: 'Repository includes client and server source; portfolio screenshots are not yet added.',
    challengesAndOutcomes: 'README documents playlist support, unavailable-video handling, duplicate prevention and custom download folders.',
  },
  {
    id: 'lumina-hair-care',
    name: 'Lumina Hair Care Advisor',
    tagline: 'React · Express · MongoDB · Image Upload',
    category: 'Full-Stack Application',
    overview: 'A full-stack hair and scalp wellness application prototype with questionnaires, image uploads, recommendations, a product catalogue and a clinic directory.',
    problemStatement: 'Users may need a single place to record scalp concerns, review educational guidance and explore relevant products or specialist services.',
    solution: 'The repository describes a React interface backed by Express APIs, image-upload middleware and MongoDB models, with a JSON-file fallback for local development.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Multer', 'Vite'],
    roleAndContribution: 'Developed the frontend flows, backend API structure, upload handling, data models and recommendation / catalogue workflows described in the repository.',
    architectureSteps: [
      { label: 'React Interface', detail: 'Assessment, upload and catalogue screens' },
      { label: 'Express API', detail: 'Assessment, upload, order and library routes' },
      { label: 'Upload Layer', detail: 'Image validation and local file storage' },
      { label: 'Data Layer', detail: 'MongoDB with JSON fallback path' },
      { label: 'Results', detail: 'Assessment output and product / clinic views' },
    ],
    repoUrl: 'https://github.com/Akil81485/heaithcare',
    screenshotsStatus: 'Repository includes application source and a detailed architecture README.',
    challengesAndOutcomes: 'This is a software prototype, not a clinically validated diagnostic tool. The README describes an AI vision call placeholder and rule-based recommendation flows.',
  },
  {
    id: 'ocr-chatbot',
    name: 'OCR Chatbot — Vision AI Web App',
    tagline: 'React · Tesseract.js · WebRTC · OpenRouter',
    category: 'Computer Vision',
    overview: 'A camera-enabled OCR and AI chat application that extracts visible text from camera frames and sends the recognized text to an AI backend.',
    problemStatement: 'Users may want to ask questions about text visible in their surroundings without manually typing or uploading a still image.',
    solution: 'The browser captures camera frames, Tesseract.js extracts text, duplicate filtering reduces repeated requests and an Express backend forwards the content to an OpenRouter model.',
    technologies: ['React', 'Vite', 'Tesseract.js', 'WebRTC', 'Node.js', 'Express', 'OpenRouter'],
    roleAndContribution: 'Built the camera/OCR frontend and backend chat integration described in the repository README.',
    architectureSteps: [
      { label: 'Camera', detail: 'Capture live video frames' },
      { label: 'OCR', detail: 'Tesseract.js extracts visible text' },
      { label: 'Filter', detail: 'Clean and suppress duplicate text' },
      { label: 'Backend', detail: 'Send text to the AI provider' },
      { label: 'Chat UI', detail: 'Display the generated response' },
    ],
    repoUrl: 'https://github.com/Akil81485/Mygpt',
    demoUrl: 'https://stellar-cranachan-527de8.netlify.app/',
    screenshotsStatus: 'Repository README includes the live demo and frontend/backend setup details.',
    challengesAndOutcomes: 'README documents camera access, periodic frame processing and duplicate filtering. Live backend availability has not been rechecked.',
  },
  {
    id: 'hrk-legal',
    name: 'HRK Legal & Partners — Website Platform',
    tagline: 'Python · Streamlit · GitHub CMS · JSON',
    category: 'Client Web Platform',
    overview: 'A modular law-firm website with reusable page components and a GitHub-backed content structure for firm information, practice areas, lawyers, articles and FAQs.',
    problemStatement: 'A professional legal website needs consistent navigation, structured service information and maintainable content without editing every page manually.',
    solution: 'The Streamlit application uses reusable UI components and JSON/Markdown content collections, with a GitHub loader and cache invalidation workflow described in the README.',
    technologies: ['Python', 'Streamlit', 'JSON', 'Markdown', 'GitHub API', 'CSS'],
    roleAndContribution: 'Built the website structure, reusable components, content loading and search / CMS workflows for the public HRK project.',
    architectureSteps: [
      { label: 'Streamlit App', detail: 'Route and render website pages' },
      { label: 'Reusable UI', detail: 'Navigation, cards, forms and content sections' },
      { label: 'Content Layer', detail: 'JSON and Markdown collections' },
      { label: 'GitHub Loader', detail: 'Fetch and refresh remote content' },
      { label: 'Website Output', detail: 'Practice, team, blog and contact pages' },
    ],
    repoUrl: 'https://github.com/Akil81485/HRK',
    screenshotsStatus: 'Public repository includes application code, components, content collections and styles.',
    challengesAndOutcomes: 'The README describes GitHub CMS synchronization. Portfolio entry is limited to the public repository and does not claim client outcomes or legal-service results.',
  },
  {
    id: 'android-calculator',
    name: 'Android Calculator',
    tagline: 'Android Studio · Java · XML',
    category: 'Android Development',
    overview: 'An Android calculator task implementing basic arithmetic operations through a button-based interface.',
    problemStatement: 'A simple mobile calculator needs clear input controls and predictable arithmetic behaviour.',
    solution: 'Implemented a calculator screen with digit and operation buttons, a result display and arithmetic event handling.',
    technologies: ['Android', 'Java', 'XML', 'Android Studio'],
    roleAndContribution: 'Completed as Task 1 in the Prodigy InfoTech Android Development internship repository.',
    architectureSteps: [
      { label: 'Calculator UI', detail: 'Digits and operation controls' },
      { label: 'Input Events', detail: 'Handle button selection' },
      { label: 'Arithmetic Logic', detail: 'Addition, subtraction, multiplication, division' },
      { label: 'Display', detail: 'Show calculation result' },
    ],
    repoUrl: 'https://github.com/Akil81485/PRODIGY_AD_01',
    screenshotsStatus: 'Source code and task README are available in the public repository.',
    challengesAndOutcomes: 'The README describes basic arithmetic functionality and Android testing setup.',
  },
  {
    id: 'android-todo',
    name: 'Android To-Do List',
    tagline: 'Android Studio · Java · XML · Espresso',
    category: 'Android Development',
    overview: 'A task-management Android app supporting adding, editing and deleting tasks.',
    problemStatement: 'Users need a lightweight mobile interface to capture tasks and update or remove them as work changes.',
    solution: 'Built a task input, list display and item-level edit/delete workflow using Java and XML layouts.',
    technologies: ['Android', 'Java', 'XML', 'ListView', 'Espresso'],
    roleAndContribution: 'Completed as Task 2 in the Prodigy InfoTech Android Development internship repository.',
    architectureSteps: [
      { label: 'Task Input', detail: 'Enter a new task' },
      { label: 'Task List', detail: 'Display saved task items' },
      { label: 'Edit / Delete', detail: 'Update or remove a task' },
      { label: 'UI Tests', detail: 'Validate task operations' },
    ],
    repoUrl: 'https://github.com/Akil81485/PRODIGY_AD_02',
    screenshotsStatus: 'Source code and task README are available in the public repository.',
    challengesAndOutcomes: 'The README documents add, edit and delete operations and Espresso testing plans.',
  },
  {
    id: 'android-stopwatch',
    name: 'Android Stopwatch',
    tagline: 'Android Studio · Java · Handler',
    category: 'Android Development',
    overview: 'A stopwatch Android app with elapsed-time display and start, pause and reset controls.',
    problemStatement: 'A stopwatch interface must update elapsed time while preserving correct state when paused or reset.',
    solution: 'Implemented timer controls and periodic display updates using a Handler in the Android activity.',
    technologies: ['Android', 'Java', 'XML', 'Handler'],
    roleAndContribution: 'Completed as Task 3 in the Prodigy InfoTech Android Development internship repository.',
    architectureSteps: [
      { label: 'Stopwatch UI', detail: 'Minutes, seconds and milliseconds' },
      { label: 'Timer State', detail: 'Track elapsed time' },
      { label: 'Controls', detail: 'Start, pause and reset' },
      { label: 'Display Update', detail: 'Refresh elapsed-time text' },
    ],
    repoUrl: 'https://github.com/Akil81485/PRODIGY_AD_03',
    screenshotsStatus: 'Source code and task README are available in the public repository.',
    challengesAndOutcomes: 'The README documents timer controls and Android testing setup.',
  },
  {
    id: 'android-tic-tac-toe',
    name: 'Android Tic-Tac-Toe',
    tagline: 'Android Studio · Java · GridLayout',
    category: 'Android Development',
    overview: 'A two-player Tic-Tac-Toe Android game with turn handling, win detection and reset functionality.',
    problemStatement: 'A small turn-based game needs to validate moves and recognize horizontal, vertical and diagonal win conditions.',
    solution: 'Implemented a 3×3 button grid, player turn switching, win/tie checking and a reset action.',
    technologies: ['Android', 'Java', 'XML', 'GridLayout'],
    roleAndContribution: 'Completed as Task 4 in the Prodigy InfoTech Android Development internship repository.',
    architectureSteps: [
      { label: '3×3 Board', detail: 'Nine interactive cells' },
      { label: 'Turn Manager', detail: 'Alternate X and O players' },
      { label: 'Win Checker', detail: 'Evaluate row, column and diagonal lines' },
      { label: 'Reset', detail: 'Start a fresh game' },
    ],
    repoUrl: 'https://github.com/Akil81485/PRODIGY_AD_04',
    screenshotsStatus: 'Source code and task README are available in the public repository.',
    challengesAndOutcomes: 'The README documents gameplay, win/tie conditions and reset behaviour.',
  },
  {
    id: 'android-qr-scanner',
    name: 'Android QR Code Scanner',
    tagline: 'Android · Camera2 · Google ML Kit',
    category: 'Android Development',
    overview: 'A camera-based Android QR scanner task using Google ML Kit Barcode Scanning for real-time QR detection.',
    problemStatement: 'Scanning a QR code on a mobile device requires camera preview, runtime permission handling and reliable barcode decoding.',
    solution: 'The project integrates Camera2 and ML Kit, presents a simple scanning interface and handles camera permission states.',
    technologies: ['Android', 'Java', 'Camera2 API', 'Google ML Kit', 'XML'],
    roleAndContribution: 'Completed as Task 5 in the Prodigy InfoTech Android Development internship repository.',
    architectureSteps: [
      { label: 'Permission', detail: 'Request camera access at runtime' },
      { label: 'Camera Preview', detail: 'Capture live frames' },
      { label: 'ML Kit Scanner', detail: 'Detect and decode QR content' },
      { label: 'Result', detail: 'Present decoded information' },
    ],
    repoUrl: 'https://github.com/Akil81485/PRODIGY_AD_05',
    screenshotsStatus: 'Source code and task README are available in the public repository.',
    challengesAndOutcomes: 'The README documents real-time scanning and runtime permission handling.',
  },
  {
    id: 'digit-recognizer',
    name: 'Handwritten Digit Recognition',
    tagline: 'PyTorch · CNN · Image Classification',
    category: 'Machine Learning',
    overview: 'A PyTorch-based handwritten digit-recognition project with a Python implementation and a Jupyter notebook.',
    problemStatement: 'Recognizing handwritten digits requires a model that can learn visual patterns across varied writing styles.',
    solution: 'The repository includes a digit-recognition notebook and Python script for a PyTorch training and inference workflow.',
    technologies: ['Python', 'PyTorch', 'CNN', 'Computer Vision'],
    roleAndContribution: 'Implemented the digit-recognition experiment and committed the notebook and Python workflow.',
    architectureSteps: [
      { label: 'Digit Images', detail: 'Input handwritten digit samples' },
      { label: 'Preprocessing', detail: 'Prepare image tensors' },
      { label: 'PyTorch Model', detail: 'Learn digit image features' },
      { label: 'Prediction', detail: 'Classify digit from 0 to 9' },
    ],
    repoUrl: 'https://github.com/Akil81485/tnsdc1',
    screenshotsStatus: 'Repository contains a Python script, Jupyter notebook and sample digit images.',
    challengesAndOutcomes: 'The repository name includes 99.685; this number is not presented as an independently verified benchmark.',
  },
  {
    id: 'medifin-connect',
    name: 'MediFin Connect — Health & Financial Access Platform',
    tagline: 'Hackathon Concept · Telemedicine · Identity · Network APIs',
    category: 'Hackathon / HealthTech',
    overview: 'A hackathon concept for connecting rural communities with telemedicine and financial-aid workflows through verified identity and reliable connectivity.',
    problemStatement: 'Rural communities can face fragmented access to healthcare and financial assistance, alongside challenges in identity verification and connectivity.',
    solution: 'The repository describes a proposed integrated platform combining telemedicine, identity verification, financial-aid transparency and Nokia Network-as-Code connectivity APIs.',
    technologies: ['Telemedicine', 'Identity Verification', 'Network APIs', 'HealthTech', 'FinTech'],
    roleAndContribution: 'The public repository currently provides a short concept summary. Detailed implementation ownership, architecture and evaluation evidence are not documented, so this entry is labelled as a hackathon concept.',
    architectureSteps: [
      { label: 'Community Access', detail: 'Rural user entry point' },
      { label: 'Identity Layer', detail: 'Verified user identity concept' },
      { label: 'Connectivity APIs', detail: 'Nokia Network-as-Code integration concept' },
      { label: 'Health Services', detail: 'Telemedicine access workflow' },
      { label: 'Financial Aid', detail: 'Transparent assistance workflow' },
    ],
    repoUrl: 'https://github.com/Akil81485/MariaDB-Python-Hackathon',
    screenshotsStatus: 'The public repository currently contains a concise README summary; implementation screenshots and detailed technical documentation are not yet available.',
    challengesAndOutcomes: 'Presented as a concept summary only. No deployed platform, user impact or measurable outcome is claimed.',
  },
  {
    id: 'security-learning-resources',
    name: 'Practical Social Engineering — Security Resource Collection',
    tagline: 'Security Awareness · Email Security · APIs · Tools',
    category: 'Security Research Resources',
    overview: 'A public collection of reference files, setup notes and tools associated with practical social-engineering topics, including email security and related APIs.',
    problemStatement: 'Security practitioners benefit from organized references for understanding social-engineering techniques, defensive controls and supporting tools.',
    solution: 'The repository groups learning resources and setup documentation into folders covering APIs, email security, tools and VPS / GoPhish setup.',
    technologies: ['Email Security', 'APIs', 'GoPhish', 'Security Tooling', 'Documentation'],
    roleAndContribution: 'Maintains a public learning and reference repository. The README attributes the associated material to the Practical Social Engineering book by Joe Gray and No Starch Press; this portfolio does not claim authorship of those materials.',
    architectureSteps: [
      { label: 'Reference Material', detail: 'Book-associated resources and notes' },
      { label: 'Email Security', detail: 'Email security reference folder' },
      { label: 'APIs', detail: 'API-related examples and resources' },
      { label: 'Tools', detail: 'Supporting security tools' },
      { label: 'Lab Setup', detail: 'GoPhish and VPS setup documentation' },
    ],
    repoUrl: 'https://github.com/Akil81485/Practical-Social-Engineering',
    screenshotsStatus: 'Repository contains categorized folders and setup documentation.',
    challengesAndOutcomes: 'A resource collection, not a standalone product or independently authored security framework.',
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

export interface DesktopShortcutItem {
  id: string;
  label: string;
  iconKind: 'this-pc' | 'about' | 'work' | 'skills' | 'projects' | 'research' | 'certifications' | 'github' | 'linkedin' | 'resume' | 'contact' | 'recycle-bin';
  actionType: 'window' | 'external';
  sectionId?: SectionId;
  href?: string;
}

export const DESKTOP_SHORTCUTS: DesktopShortcutItem[] = [
  { id: 'this-pc', label: 'This PC', iconKind: 'this-pc', actionType: 'window', sectionId: 'ThisPC' },
  { id: 'about', label: 'About Me', iconKind: 'about', actionType: 'window', sectionId: 'About' },
  { id: 'work', label: 'My Experience', iconKind: 'work', actionType: 'window', sectionId: 'Work' },
  { id: 'skills', label: 'Skills & Technologies', iconKind: 'skills', actionType: 'window', sectionId: 'Skills' },
  { id: 'projects', label: 'Projects', iconKind: 'projects', actionType: 'window', sectionId: 'Projects' },
  { id: 'research', label: 'Research & Publications', iconKind: 'research', actionType: 'window', sectionId: 'Research' },
  { id: 'certifications', label: 'Certifications', iconKind: 'certifications', actionType: 'window', sectionId: 'Certifications' },
  { id: 'github', label: 'GitHub', iconKind: 'github', actionType: 'external', href: SOCIAL_LINKS.find((s) => s.id === 'github')?.url },
  { id: 'linkedin', label: 'LinkedIn', iconKind: 'linkedin', actionType: 'external', href: SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.url },
  { id: 'resume', label: 'Resume', iconKind: 'resume', actionType: 'window', sectionId: 'Resume' },
  { id: 'contact', label: 'Contact', iconKind: 'contact', actionType: 'window', sectionId: 'Contact' },
  { id: 'recycle-bin', label: 'Recycle Bin', iconKind: 'recycle-bin', actionType: 'window', sectionId: 'RecycleBin' },
];
