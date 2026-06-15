import { Profile } from '../models/profile.model';
import { SkillCategory } from '../models/skill.model';
import { Project } from '../models/project.model';
import { ExperienceItem } from '../models/experience.model';
import { Certification } from '../models/certification.model';
import { Testimonial } from '../models/testimonial.model';

// ──────────────────────────────────────────────
// PROFILE
// ──────────────────────────────────────────────
export const MOCK_PROFILE: Profile = {
  name: 'Rohan Shete',
  title: 'Full Stack .NET & Angular Developer | AI/Data Scientist',
  roles: [
    'Full Stack .NET Developer',
    'Angular 20 Expert',
    'AI & Data Scientist',
    'Cloud Solutions Architect',
    'Software Engineer'
  ],
  bio: "Passionate about building scalable, intelligent applications that solve real-world problems.",
  summary: `Results-driven Full Stack Developer with 5+ years of expertise in .NET ecosystem and Angular framework,
  combined with strong AI/ML capabilities. I architect end-to-end solutions from database design
  to pixel-perfect frontends, enhanced with intelligent features powered by machine learning.
  Proven track record of delivering enterprise-grade applications with 99.9% uptime.`,
  location: 'Pune, Maharashtra, India',
  email: 'sheterohan1471@gmail.com',
  phone: '+91 9876543210',
  avatar: 'assets/profile.jpg',
  resumeUrl: 'assets/resume.pdf',
  available: true,
  socialLinks: [
    { platform: 'GitHub',    url: 'https://github.com/rohanshete',     icon: 'bi-github' },
    { platform: 'LinkedIn',  url: 'https://linkedin.com/in/rohanshete', icon: 'bi-linkedin' },
    { platform: 'Twitter',   url: 'https://twitter.com/rohanshete',     icon: 'bi-twitter-x' },
    { platform: 'Portfolio', url: '#',                                   icon: 'bi-globe' },
    { platform: 'Email',     url: 'mailto:sheterohan1471@gmail.com',    icon: 'bi-envelope-fill' }
  ],
  education: [
    {
      degree: 'B.E. in Computer Engineering',
      institution: 'Savitribai Phule Pune University',
      year: '2019 – 2023',
      grade: '8.7 CGPA',
      icon: 'bi-mortarboard-fill'
    },
    {
      degree: 'HSC – Science (PCM)',
      institution: 'Maharashtra State Board',
      year: '2017 – 2019',
      grade: '82.5%',
      icon: 'bi-book-fill'
    }
  ],
  stats: [
    { label: 'Years Experience', value: '5',   icon: 'bi-briefcase-fill',     suffix: '+' },
    { label: 'Projects Shipped', value: '40',  icon: 'bi-rocket-takeoff-fill', suffix: '+' },
    { label: 'Happy Clients',    value: '25',  icon: 'bi-people-fill',         suffix: '+' },
    { label: 'GitHub Stars',     value: '1.2', icon: 'bi-star-fill',           suffix: 'K+' }
  ]
};

// ──────────────────────────────────────────────
// SKILLS
// ──────────────────────────────────────────────
export const MOCK_SKILLS: SkillCategory[] = [
  {
    name: 'Frontend',
    icon: 'bi-layout-text-window',
    description: 'Modern, responsive UIs',
    skills: [
      { id: 1,  name: 'Angular',    level: 95, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-code-slash',       color: '#dd0031', yearsExp: 4 },
      { id: 2,  name: 'TypeScript', level: 92, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-filetype-tsx',     color: '#3178c6', yearsExp: 4 },
      { id: 3,  name: 'RxJS',       level: 88, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-arrow-repeat',     color: '#b7178c', yearsExp: 3 },
      { id: 4,  name: 'SCSS/CSS',   level: 90, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-filetype-scss',    color: '#cc6699', yearsExp: 5 },
      { id: 5,  name: 'Bootstrap 5',level: 88, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-bootstrap-fill',   color: '#7952b3', yearsExp: 4 },
      { id: 6,  name: 'JavaScript', level: 90, levelLabel: 'Expert',       category: 'Frontend', icon: 'bi-filetype-js',      color: '#f7df1e', yearsExp: 5 }
    ]
  },
  {
    name: 'Backend',
    icon: 'bi-server',
    description: 'Scalable server-side solutions',
    skills: [
      { id: 7,  name: '.NET Core',  level: 93, levelLabel: 'Expert',       category: 'Backend',  icon: 'bi-microsoft',        color: '#512bd4', yearsExp: 4 },
      { id: 8,  name: 'C#',         level: 92, levelLabel: 'Expert',       category: 'Backend',  icon: 'bi-hash',             color: '#239120', yearsExp: 5 },
      { id: 9,  name: 'ASP.NET',    level: 90, levelLabel: 'Expert',       category: 'Backend',  icon: 'bi-globe2',           color: '#512bd4', yearsExp: 4 },
      { id: 10, name: 'REST APIs',  level: 92, levelLabel: 'Expert',       category: 'Backend',  icon: 'bi-plug-fill',        color: '#ff6b6b', yearsExp: 4 },
      { id: 11, name: 'Entity FW',  level: 85, levelLabel: 'Advanced',     category: 'Backend',  icon: 'bi-database-fill',    color: '#0078d4', yearsExp: 3 },
      { id: 12, name: 'SignalR',    level: 80, levelLabel: 'Advanced',     category: 'Backend',  icon: 'bi-broadcast',        color: '#512bd4', yearsExp: 2 }
    ]
  },
  {
    name: 'AI / Data Science',
    icon: 'bi-cpu',
    description: 'Intelligent data-driven solutions',
    skills: [
      { id: 13, name: 'Python',     level: 88, levelLabel: 'Expert',       category: 'AI/ML',    icon: 'bi-filetype-py',      color: '#3776ab', yearsExp: 4 },
      { id: 14, name: 'TensorFlow', level: 80, levelLabel: 'Advanced',     category: 'AI/ML',    icon: 'bi-grid-3x3-gap-fill',color: '#ff6f00', yearsExp: 3 },
      { id: 15, name: 'PyTorch',    level: 75, levelLabel: 'Advanced',     category: 'AI/ML',    icon: 'bi-fire',             color: '#ee4c2c', yearsExp: 2 },
      { id: 16, name: 'Scikit-learn',level:85, levelLabel: 'Advanced',     category: 'AI/ML',    icon: 'bi-bar-chart-fill',   color: '#f7931e', yearsExp: 3 },
      { id: 17, name: 'Pandas',     level: 90, levelLabel: 'Expert',       category: 'AI/ML',    icon: 'bi-table',            color: '#150458', yearsExp: 4 },
      { id: 18, name: 'OpenAI API', level: 82, levelLabel: 'Advanced',     category: 'AI/ML',    icon: 'bi-stars',            color: '#10a37f', yearsExp: 2 }
    ]
  },
  {
    name: 'Database',
    icon: 'bi-database',
    description: 'Data storage & management',
    skills: [
      { id: 19, name: 'SQL Server', level: 90, levelLabel: 'Expert',       category: 'Database', icon: 'bi-database-fill',    color: '#cc2927', yearsExp: 5 },
      { id: 20, name: 'PostgreSQL', level: 82, levelLabel: 'Advanced',     category: 'Database', icon: 'bi-database',         color: '#336791', yearsExp: 3 },
      { id: 21, name: 'MongoDB',    level: 78, levelLabel: 'Advanced',     category: 'Database', icon: 'bi-server',           color: '#47a248', yearsExp: 2 },
      { id: 22, name: 'Redis',      level: 72, levelLabel: 'Intermediate', category: 'Database', icon: 'bi-lightning-fill',   color: '#dc382d', yearsExp: 2 }
    ]
  },
  {
    name: 'DevOps / Cloud',
    icon: 'bi-cloud',
    description: 'Infrastructure & deployment',
    skills: [
      { id: 23, name: 'Azure',      level: 82, levelLabel: 'Advanced',     category: 'DevOps',   icon: 'bi-cloud-fill',       color: '#0078d4', yearsExp: 3 },
      { id: 24, name: 'Docker',     level: 80, levelLabel: 'Advanced',     category: 'DevOps',   icon: 'bi-box-fill',         color: '#2496ed', yearsExp: 3 },
      { id: 25, name: 'Git/GitHub', level: 92, levelLabel: 'Expert',       category: 'DevOps',   icon: 'bi-git',              color: '#f05032', yearsExp: 5 },
      { id: 26, name: 'CI/CD',      level: 78, levelLabel: 'Advanced',     category: 'DevOps',   icon: 'bi-arrow-repeat',     color: '#6c63ff', yearsExp: 2 }
    ]
  }
];

// ──────────────────────────────────────────────
// PROJECTS
// ──────────────────────────────────────────────
export const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'AI-Powered HR Management System',
    description: 'Enterprise HR platform with AI-based resume screening, employee analytics dashboard, and predictive attrition modeling.',
    longDescription: 'A comprehensive HR solution built on .NET 8 and Angular 17 with an AI layer powered by Python/FastAPI. Features intelligent resume parsing, sentiment analysis of employee feedback, real-time dashboards, and ML-driven attrition prediction.',
    thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    techStack: ['.NET 8', 'Angular', 'Python', 'Azure ML', 'SQL Server', 'SignalR'],
    category: 'AI/ML',
    status: 'Completed',
    githubUrl: 'https://github.com/rohanshete',
    demoUrl: '#',
    featured: true,
    year: 2024,
    highlights: ['AI resume screening reduces hiring time by 60%', 'Real-time analytics via SignalR', 'Azure ML attrition model with 87% accuracy']
  },
  {
    id: 2,
    title: 'E-Commerce Microservices Platform',
    description: 'Scalable e-commerce platform using .NET microservices, Angular 16 storefront, payment gateway integration, and real-time inventory tracking.',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    techStack: ['.NET Core', 'Angular', 'Docker', 'RabbitMQ', 'Redis', 'PostgreSQL'],
    category: 'Full Stack',
    status: 'Completed',
    githubUrl: 'https://github.com/rohanshete',
    demoUrl: '#',
    featured: true,
    year: 2024,
    highlights: ['Microservices architecture with 8 independent services', 'Redis caching for 40% performance boost', 'Razorpay & Stripe integration']
  },
  {
    id: 3,
    title: 'Sentiment Analysis Dashboard',
    description: 'NLP-powered dashboard analyzing customer reviews using BERT-based models with real-time streaming and interactive visualizations.',
    thumbnail: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=600&q=80',
    techStack: ['Python', 'BERT', 'FastAPI', 'Angular', 'Chart.js', 'Kafka'],
    category: 'Data Science',
    status: 'Completed',
    githubUrl: 'https://github.com/rohanshete',
    featured: true,
    year: 2023,
    highlights: ['BERT model with 94% classification accuracy', 'Real-time Kafka streaming pipeline', 'Interactive D3.js visualizations']
  },
  {
    id: 4,
    title: 'Smart Task Manager (AI)',
    description: 'AI-enhanced project management tool with NLP task creation, intelligent prioritization, and GPT-4 powered suggestions.',
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
    techStack: ['Angular', '.NET', 'OpenAI GPT-4', 'PostgreSQL', 'Azure'],
    category: 'Full Stack',
    status: 'In Progress',
    githubUrl: 'https://github.com/rohanshete',
    featured: false,
    year: 2024,
    highlights: ['GPT-4 for smart task suggestions', 'NLP-based task creation via voice', 'Kanban board with drag-and-drop']
  },
  {
    id: 5,
    title: 'Real-Time Stock Analytics',
    description: 'Financial analytics platform with live WebSocket feeds, ML price prediction models, and customizable alert system.',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80',
    techStack: ['Python', 'LSTM', 'Angular', 'WebSocket', 'InfluxDB', 'Grafana'],
    category: 'Data Science',
    status: 'Completed',
    githubUrl: 'https://github.com/rohanshete',
    featured: false,
    year: 2023,
    highlights: ['LSTM model for price forecasting', 'Live WebSocket data feeds', 'Custom alert system with email/SMS']
  },
  {
    id: 6,
    title: 'Healthcare Appointment Portal',
    description: 'HIPAA-compliant appointment booking system with teleconsultation, EHR integration, and AI symptom checker.',
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&q=80',
    techStack: ['.NET 8', 'Angular', 'SQL Server', 'Azure', 'Twilio', 'HL7'],
    category: 'Full Stack',
    status: 'Completed',
    githubUrl: 'https://github.com/rohanshete',
    demoUrl: '#',
    featured: false,
    year: 2023,
    highlights: ['HIPAA-compliant architecture', 'Video consultation via WebRTC', 'AI symptom checker integration']
  }
];

// ──────────────────────────────────────────────
// EXPERIENCE
// ──────────────────────────────────────────────
export const MOCK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 1,
    company: 'TechCorp Solutions Pvt. Ltd.',
    role: 'Senior Full Stack Developer',
    type: 'Full-time',
    location: 'Pune, India (Hybrid)',
    startDate: 'Jan 2023',
    endDate: 'Present',
    logo: 'bi-building',
    color: '#6c63ff',
    current: true,
    responsibilities: [
      'Architected and led development of 3 enterprise Angular + .NET applications serving 10,000+ users',
      'Designed RESTful microservices with .NET 8, reducing API latency by 45%',
      'Integrated AI/ML models (Python/Azure ML) into existing .NET pipelines',
      'Mentored team of 4 junior developers, conducting code reviews and knowledge sessions'
    ],
    achievements: [
      'Reduced page load time by 60% via lazy loading and CDN optimization',
      'Implemented CI/CD pipeline cutting deployment time from 2 hours to 15 minutes',
      'Delivered AI-powered HR module 2 weeks ahead of schedule'
    ],
    techStack: ['.NET 8', 'Angular 17', 'Azure', 'SQL Server', 'Docker', 'Python']
  },
  {
    id: 2,
    company: 'DataMind Analytics',
    role: 'Full Stack Developer & Data Engineer',
    type: 'Full-time',
    location: 'Mumbai, India',
    startDate: 'Jun 2021',
    endDate: 'Dec 2022',
    logo: 'bi-graph-up-arrow',
    color: '#00d4ff',
    current: false,
    responsibilities: [
      'Developed Angular dashboards consuming real-time WebSocket data for financial analytics',
      'Built ETL pipelines processing 5M+ records daily using Python/Pandas',
      'Created NLP sentiment analysis service integrated with Angular frontend',
      'Maintained .NET Web API backend serving 50+ API endpoints'
    ],
    achievements: [
      'Built LSTM forecasting model with 89% accuracy deployed to production',
      'Reduced data processing time from 4 hours to 35 minutes via parallel processing',
      'Received "Best Innovation Award" for ML-based fraud detection module'
    ],
    techStack: ['Angular', '.NET Core', 'Python', 'TensorFlow', 'PostgreSQL', 'Kafka']
  },
  {
    id: 3,
    company: 'WebNova Technologies',
    role: 'Junior .NET Developer',
    type: 'Full-time',
    location: 'Pune, India',
    startDate: 'Aug 2020',
    endDate: 'May 2021',
    logo: 'bi-code-slash',
    color: '#ff6584',
    current: false,
    responsibilities: [
      'Developed and maintained ASP.NET MVC applications for healthcare clients',
      'Built responsive UI components with Angular and Bootstrap',
      'Wrote unit tests achieving 85% code coverage with NUnit/MSTest',
      'Collaborated in Agile/Scrum ceremonies and sprint planning'
    ],
    achievements: [
      'Migrated legacy WebForms app to ASP.NET Core, improving performance by 3x',
      'Implemented JWT authentication reducing security incidents to zero',
      'Promoted to core team within 6 months for exceptional delivery'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'SQL Server', 'jQuery', 'Bootstrap', 'Git']
  },
  {
    id: 4,
    company: 'Freelance / Open Source',
    role: 'Full Stack Developer',
    type: 'Freelance',
    location: 'Remote',
    startDate: 'Jan 2019',
    endDate: 'Jul 2020',
    logo: 'bi-person-workspace',
    color: '#ffd700',
    current: false,
    responsibilities: [
      'Delivered 15+ web applications for SME clients across India and UAE',
      'Designed and developed e-commerce solutions with payment gateway integrations',
      'Contributed to 5 open-source Angular libraries on GitHub'
    ],
    achievements: [
      'Maintained 5-star rating across all Upwork/Fiverr engagements',
      'Generated $15K+ in freelance revenue while pursuing engineering degree',
      'Open source contributions garnered 1.2K+ GitHub stars'
    ],
    techStack: ['Angular', '.NET Core', 'PHP', 'MySQL', 'WordPress', 'Razorpay']
  }
];

// ──────────────────────────────────────────────
// CERTIFICATIONS
// ──────────────────────────────────────────────
export const MOCK_CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: 'Microsoft Azure Developer Associate',
    issuer: 'Microsoft',
    date: 'Nov 2023',
    expiryDate: 'Nov 2025',
    credentialId: 'AZ-204-2023-RS',
    credentialUrl: '#',
    logo: 'bi-microsoft',
    color: '#0078d4',
    category: 'Cloud'
  },
  {
    id: 2,
    title: 'Microsoft Azure AI Engineer Associate',
    issuer: 'Microsoft',
    date: 'Mar 2024',
    expiryDate: 'Mar 2026',
    credentialId: 'AI-102-2024-RS',
    credentialUrl: '#',
    logo: 'bi-stars',
    color: '#512bd4',
    category: 'AI/ML'
  },
  {
    id: 3,
    title: 'TensorFlow Developer Certificate',
    issuer: 'Google',
    date: 'Sep 2023',
    credentialId: 'TF-DEV-2023-RS',
    credentialUrl: '#',
    logo: 'bi-google',
    color: '#ff6f00',
    category: 'AI/ML'
  },
  {
    id: 4,
    title: 'Angular Advanced Development',
    issuer: 'Udemy / Maximilian S.',
    date: 'Jun 2022',
    credentialId: 'UC-ANGULAR-ADV',
    credentialUrl: '#',
    logo: 'bi-code-slash',
    color: '#dd0031',
    category: 'Frontend'
  },
  {
    id: 5,
    title: 'Professional Data Scientist',
    issuer: 'DataCamp',
    date: 'Jan 2023',
    credentialId: 'DC-DS-PRO-2023',
    credentialUrl: '#',
    logo: 'bi-bar-chart-fill',
    color: '#03ef62',
    category: 'Data Science'
  },
  {
    id: 6,
    title: '.NET Microservices Architecture',
    issuer: 'Pluralsight',
    date: 'Aug 2023',
    credentialId: 'PS-DOTNET-MICRO',
    credentialUrl: '#',
    logo: 'bi-diagram-3-fill',
    color: '#f15b2a',
    category: 'Backend'
  }
];

// ──────────────────────────────────────────────
// TESTIMONIALS
// ──────────────────────────────────────────────
export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Engineering Manager',
    company: 'TechCorp Solutions',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    message: "Rohan is one of the most talented full-stack developers I've worked with. His ability to seamlessly blend Angular frontends with powerful .NET backends, while adding AI capabilities, is exceptional. He consistently delivers ahead of schedule without compromising quality.",
    rating: 5,
    date: 'March 2024',
    linkedinUrl: '#'
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    role: 'CTO',
    company: 'DataMind Analytics',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
    message: "Rohan transformed our data pipeline with his Python expertise and integrated the results beautifully into our Angular dashboards. His ML models improved our forecasting accuracy by 89%. He's a rare find — a developer who excels at both technical depth and communication.",
    rating: 5,
    date: 'January 2023',
    linkedinUrl: '#'
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'HealthTech Innovations',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    message: "We hired Rohan to build our healthcare portal and he exceeded every expectation. The Angular UI is stunning, HIPAA-compliant backend is rock solid, and the AI symptom checker is incredibly accurate. He understood our domain requirements immediately.",
    rating: 5,
    date: 'October 2023',
    linkedinUrl: '#'
  },
  {
    id: 4,
    name: 'Vikram Nair',
    role: 'Lead Architect',
    company: 'FinTech Startup',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
    message: "Rohan built our real-time stock analytics platform with WebSocket integration and LSTM prediction models. The system handles thousands of concurrent users flawlessly. His code quality and documentation are exemplary — a true professional.",
    rating: 5,
    date: 'August 2023',
    linkedinUrl: '#'
  },
  {
    id: 5,
    name: 'Aisha Rahman',
    role: 'HR Director',
    company: 'GlobalRecruit Inc.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha',
    message: "The AI-powered HR system Rohan built has revolutionized our hiring process. Resume screening that used to take 5 hours now completes in 20 minutes with better accuracy. Rohan's AI integration with .NET was seamless and his Angular UI is intuitive for non-technical users.",
    rating: 5,
    date: 'February 2024',
    linkedinUrl: '#'
  }
];
