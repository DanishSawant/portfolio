/**
 * Centralized portfolio data derived from Danish Sawant's resume.
 * Keeping data separate from presentation makes updates straightforward
 * without touching component templates.
 */

export const profile = {
  name: 'Danish Sawant',
  monogram: 'DS',
  role: 'Software Developer & Master of Data Science Candidate',
  location: 'Melbourne, Australia',
  tagline:
    'Building full-stack web systems with Vue 3 and FastAPI, grounded in Python, Machine Learning, and Data Science.',
  summary:
    'A highly motivated engineer with a strong passion for data analysis, machine learning, and problem-solving. Skilled in applying computational techniques to real-world systems, backed by full-stack production experience in Vue 3, FastAPI, and SQLAlchemy alongside a solid foundation in Data Structures & Algorithms.',
  aboutParagraphs: [
    'I am currently pursuing a Master of Data Science at RMIT University in Melbourne, Australia (2026–2028), building on my B.Tech in Computer Science and Engineering from MIT ADT University, Pune (CGPA: 8.39).',
    'Previously, as a Solutions Developer at Aurochs Software, I engineered core sales and stock transfer modules for a Pharma Management system using Vue 3, Quasar, Pinia, FastAPI, and SQLAlchemy, and built analytics dashboards with automated reporting.',
    'My focus sits at the intersection of reliable software engineering and applied AI—combining clean frontend architecture, modular Python backends, and practical Machine Learning workflows.',
  ],
  highlights: [
    { label: 'Current Study', value: 'Master of Data Science · RMIT' },
    { label: 'Core Stack', value: 'Python · Vue 3 · FastAPI · ML' },
    { label: 'Engineering Base', value: 'B.Tech CSE · 8.39 CGPA' },
  ],
  links: {
    email: 'danishsawant1@gmail.com',
    linkedin: 'https://www.linkedin.com/in/danishsawant93',
    github: 'https://github.com/DanishSawant',
  },
}

export const skillGroups = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['Vue 3', 'Quasar', 'Pinia', 'FastAPI', 'SvelteKit', 'Streamlit', 'SQLAlchemy', 'Werkzeug'],
  },
  {
    category: 'Data Science & AI',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Data Analysis',
      'Feature Engineering',
      'Data Preprocessing',
      'Data Structures & Algorithms',
      'Gemini API',
    ],
  },
  {
    category: 'Databases & Tooling',
    items: ['MongoDB', 'Tableau', 'Unittest', 'Sonar', 'RESTful APIs'],
  },
]

export const experiences = [
  {
    company: 'Aurochs Software',
    role: 'Solutions Developer',
    periods: [
      { label: 'Full-Time', range: 'Oct 2025 – Jan 2026' },
      { label: 'Intern', range: 'Jul 2025 – Sep 2025' },
    ],
    responsibilities: [
      'Engineered a Pharma Management system using Vue 3 and FastAPI, managing core sales and stock transfer modules.',
      'Architected high-performance data workflows with SQLAlchemy and implemented secure data handling via Werkzeug encryption.',
      'Developed analytics dashboards and automated reporting tools, utilizing Pinia for state management and modular Python backends.',
      'Ensured code reliability by writing Unittest suites and utilizing Sonar for static analysis and bug resolution.',
      'Built performance-tracking dashboards using Quasar, streamlining operational oversight and user hierarchy management.',
    ],
    stack: ['Vue 3', 'Quasar', 'Pinia', 'FastAPI', 'SQLAlchemy', 'Werkzeug', 'Unittest', 'Sonar'],
  },
  {
    company: 'Kanada Infotech Solutions',
    role: 'Web Developer',
    periods: [{ label: 'Intern', range: 'Jan 2025 – Jun 2025' }],
    responsibilities: [
      'Built responsive web interfaces using SvelteKit, optimizing performance across all device types.',
      'Integrated RESTful APIs with robust error handling and real-time state management for dynamic data fetching.',
      'Collaborated cross-functionally with UI/UX and backend teams to transform mockups into high-performance apps.',
      'Contributed to Maya AI, gaining full-stack exposure and integrating Machine Learning functionalities.',
    ],
    stack: ['SvelteKit', 'RESTful APIs', 'JavaScript', 'Machine Learning Integration'],
  },
]

export const projects = [
  {
    title: 'Medidoc Predictions & DocAI',
    period: 'Jul 2024 – Oct 2024',
    category: 'Machine Learning & Multimodal AI',
    description:
      'A multi-disease prediction and AI wellness assistant combining classical ML classifiers with multimodal generative AI.',
    highlights: [
      'Built predictive models for multiple diseases using Logistic Regression and Support Vector Machines with structured data preprocessing.',
      'Integrated an AI-powered Streamlit chatbot delivering personalized medical, wellness, and dietary guidance.',
      'Leveraged the Gemini API to support multimodal inputs across text, speech, and images.',
    ],
    stack: ['Python', 'Scikit-learn', 'Logistic Regression', 'SVM', 'Streamlit', 'Gemini API'],
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Traffic Simulator using Python',
    period: 'Feb 2024 – Apr 2024',
    category: 'Simulation & Algorithmic Optimization',
    description:
      'A Python-based urban traffic simulation modeling road networks, realistic vehicle behavior, and dynamic signal control.',
    highlights: [
      'Designed road network topologies and vehicle behavior logic with dynamic traffic signal optimization to reduce intersection congestion.',
      'Integrated real-time visualization for traffic pattern analysis and algorithmic efficiency evaluation.',
    ],
    stack: ['Python', 'Simulation Modeling', 'Real-Time Visualization', 'Algorithms'],
    githubUrl: '',
    demoUrl: '',
  },
  // Add your Australia Masters RAG Model project entry here once confirmed with exact repo/stack details.
]

export const education = [
  {
    degree: 'Master of Data Science',
    institution: 'RMIT University',
    location: 'Melbourne, Australia',
    period: '2026 – 2028',
    detail: 'In Progress',
  },
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'MIT ADT University',
    location: 'Pune, Maharashtra',
    period: '2021 – 2025',
    detail: 'CGPA: 8.39',
  },
  {
    degree: '12th – HSC',
    institution: 'Rao Junior College of Arts and Science',
    location: 'Pune, Maharashtra',
    period: '2021',
    detail: 'Percentage: 91.6%',
  },
  {
    degree: '10th – CBSE',
    institution: "St. Arnold's Central School",
    location: 'Pune, Maharashtra',
    period: '2019',
    detail: 'Percentage: 91.6%',
  },
]

export const certifications = [
  { title: 'Neural Networks & Deep Learning', issuer: 'DeepLearning.AI' },
  { title: 'Google Data Analytics', issuer: 'Google' },
  { title: 'Exploratory Data Analysis in Machine Learning', issuer: 'IBM' },
  { title: 'Full Stack Development Java', issuer: 'Unstop' },
  { title: 'MATLAB Onramp', issuer: 'MATLAB MathWorks' },
]

