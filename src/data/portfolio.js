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
    'I am currently pursuing a Master of Data Science at RMIT University in Melbourne, Australia (2026–2028), building on my B.Tech in Computer Science and Engineering from MIT ADT University, Pune.',
    'Previously, as a Solutions Developer at Aurochs Software, I engineered core sales and stock transfer modules for a Pharma Management system using Vue 3, Quasar, Pinia, FastAPI, and SQLAlchemy, and built analytics dashboards with automated reporting.',
    'My focus sits at the intersection of reliable software engineering and applied AI combining clean frontend architecture, modular Python backends, and practical Machine Learning workflows.',
  ],
  beyondCode:
    'Outside of engineering, I follow MotoGP and motorsport, drawn to high-revving engines, riding at the edge of grip, and the grit of riders who push through adversity to make the difference on any machine.',
  highlights: [
    { label: 'Current Study', value: 'Master of Data Science · RMIT' },
    { label: 'Core Stack', value: 'Python · Vue 3 · FastAPI · ML' },
    { label: 'Engineering Base', value: 'B.Tech CSE · 8.39 CGPA' },
  ],
  links: {
    email: 'danishsawant1@gmail.com',
    linkedin: 'https://www.linkedin.com/in/danishsawant93',
    github: 'https://github.com/DanishSawant',
    leetcode: 'https://leetcode.com/u/danish93/',
    gfg: 'https://www.geeksforgeeks.org/profile/danish26',
    phones: [
      { label: 'Phone (AU)', display: '+61 0434781279', href: 'tel:+61434781279' },
      { label: 'Phone (IN)', display: '+91 9158806786', href: 'tel:+919158806786' },
    ],
    profiles: [
      { label: 'LinkedIn', handle: 'in/danishsawant93 ↗', href: 'https://www.linkedin.com/in/danishsawant93' },
      { label: 'GitHub', handle: '@DanishSawant ↗', href: 'https://github.com/DanishSawant' },
      { label: 'LeetCode', handle: 'u/danish93 ↗', href: 'https://leetcode.com/u/danish93/' },
      { label: 'GeeksforGeeks', handle: 'danish26 ↗', href: 'https://www.geeksforgeeks.org/profile/danish26' },
    ],
  },
}

export const skillGroups = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C++', 'C', 'SQL', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      'Vue 3',
      'Quasar',
      'Pinia',
      'FastAPI',
      'Flask',
      'SvelteKit',
      'Streamlit',
      'SQLAlchemy',
      'Werkzeug',
    ],
  },
  {
    category: 'Data Science & AI',
    items: [
      'Machine Learning',
      'Deep Learning',
      'RAG Systems',
      'LangChain',
      'HuggingFace',
      'Scikit-learn',
      'Pandas & NumPy',
      'Data Analysis',
      'Feature Engineering',
      'Data Preprocessing',
      'Data Structures & Algorithms',
      'Gemini API',
    ],
  },
  {
    category: 'Databases & Tooling',
    items: ['ChromaDB', 'MongoDB', 'Tableau', 'Unittest', 'Sonar', 'RESTful APIs'],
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
    company: '21 Tech Labs [Kanada Infotech Solutions]',
    role: 'Web Developer',
    periods: [{ label: 'Intern', range: 'Jan 2025 – Jun 2025' }],
    responsibilities: [
      'Built responsive web interfaces using SvelteKit, optimizing performance across all device types.',
      'Integrated RESTful APIs with robust error handling and real-time state management for dynamic data fetching.',
      'Collaborated cross-functionally with UI/UX and backend teams to transform mockups into high-performance apps.',
      'Worked on a music school management platform for handling student enrollments, subscriptions, and administrative workflows.',
    ],
    stack: ['SvelteKit', 'RESTful APIs', 'JavaScript', 'State Management'],
  },
]

export const projects = [
  {
    title: 'Study Abroad AI Academic Advisor',
    period: 'Aug 2026 – Oct 2026',
    category: 'Applied AI & Test-Driven RAG',
    description:
      'A grounded, hallucination-resistant Retrieval-Augmented Generation (RAG) advisory system enabling prospective students to query and compare Master of Data Science entry requirements, fees, and English thresholds across RMIT, Monash University, and the University of Melbourne.',
    highlights: [
      'Built an end-to-end LangChain pipeline using local all-MiniLM-L6-v2 HuggingFace embeddings, ChromaDB vector retrieval, Groq LLM inference, FastAPI, and a Vue 3 + Pinia chat interface.',
      'Engineered a 3-suite evaluation framework achieving a 100% pass rate, 100% out-of-scope rejection, 97.73% RAG Triad faithfulness, and 79.96% BERTScore F1.',
      'Automated export of LaTeX tables and 300 DPI Matplotlib evaluation charts for quantitative reporting.',
    ],
    stack: [
      'Python',
      'LangChain',
      'ChromaDB',
      'HuggingFace',
      'Groq API',
      'FastAPI',
      'Vue 3',
      'Pinia',
      'ROUGE & BERTScore',
    ],
    githubUrl: '',
    demoUrl: '',
  },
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
  {
    title: 'Car Price Predictor',
    period: 'Aug 2023 – Nov 2023',
    category: 'Machine Learning & Web App',
    description:
      'A predictive analytics web application estimating used car resale prices from manufacturer, model, purchase year, fuel type, and kilometers driven.',
    highlights: [
      'Scraped, cleaned, and analyzed noisy real-world automotive listings from Quikr.com using Pandas and NumPy.',
      'Trained a Scikit-learn Linear Regression model achieving a 0.92 R² score and served predictions via a Flask web interface.',
    ],
    stack: ['Python', 'Scikit-learn', 'Linear Regression', 'Pandas', 'NumPy', 'Flask'],
    githubUrl: '',
    demoUrl: '',
  },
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

/**
 * Chronological academic & career milestones for the horizontal Timeline section.
 * Paste each institution or company logo path/URL into `logoUrl` (for example,
 * '/images/logos/rmit.png' for files inside public/images/logos/).
 */
export const journeyTimeline = [
  {
    id: 'school',
    period: '2019',
    type: 'School',
    institution: "St. Arnold's Central School",
    role: '10th – CBSE',
    location: 'Pune, Maharashtra',
    highlight: '91.6%',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/arnolds.png`,
    logoBg: 'bg-white',
    fallbackCode: 'SA',
  },
  {
    id: 'junior-college',
    period: '2021',
    type: 'Junior College',
    institution: 'Rao Junior College of Arts and Science',
    role: '12th – HSC',
    location: 'Pune, Maharashtra',
    highlight: '91.6%',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/rjcs.png`,
    logoBg: 'bg-white',
    fallbackCode: 'RJ',
  },
  {
    id: 'btech',
    period: '2021 – 2025',
    type: 'Undergraduate',
    institution: 'MIT ADT University',
    role: 'B.Tech in Computer Science & Engineering',
    location: 'Pune, Maharashtra',
    highlight: 'CGPA: 8.39',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/mitadt.png`,
    logoBg: 'bg-white',
    fallbackCode: 'MIT',
  },
  {
    id: 'kanada',
    period: 'Jan 2025 – Jun 2025',
    type: 'Internship',
    institution: '21 Tech Labs [Kanada Infotech Solutions]',
    role: 'Web Developer Intern',
    location: 'India',
    highlight: 'SvelteKit',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/21techlabs.png`,
    logoBg: 'bg-black',
    fallbackCode: 'KI',
  },
  {
    id: 'aurochs',
    period: 'Jul 2025 – Jan 2026',
    type: 'Industry',
    institution: 'Aurochs Software',
    role: 'Solutions Developer (Intern → Full-Time)',
    location: 'India',
    highlight: 'Vue 3 & FastAPI',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/aurochs.png`,
    logoBg: 'bg-white',
    fallbackCode: 'AS',
  },
  {
    id: 'rmit',
    period: '2026 – 2028',
    type: 'Postgraduate',
    institution: 'RMIT University',
    role: 'Master of Data Science',
    location: 'Melbourne, Australia',
    highlight: 'In Progress',
    logoUrl: `${import.meta.env.BASE_URL}images/logos/rmit.png`,
    logoBg: 'bg-white',
    fallbackCode: 'RMIT',
  },
]


