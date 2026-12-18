export const PROFILE = {
  fullName: 'Likki Thirumala Srinivas Babu',
  monogram: 'LTSB',
  role: 'Full Stack Developer',
  roleSubtitle: 'Full Stack Developer | B.Tech Information Technology Graduate (2026)',
  location: 'Vijayawada, Andhra Pradesh, India',
  githubUrl: 'https://github.com/Srinivas-king',
  githubHandle: 'Thirumala-Srinivas',
  linkedinUrl: 'https://www.linkedin.com/in/thirumala-srinivas-babu-likki-4202533a7/',
  linkedinDisplay: 'Thirumala Srinivas Babu Likki',
  maskedEmailLabel: 'srinivas••••@gmail.com',
  summary:
    'B.Tech Information Technology graduate (with a Diploma in Mechanical Engineering) and 8 months of hands-on full-stack internship experience at Edubot Station Pvt. Ltd. Focused on building scalable web applications using React.js, Node.js, Express.js, Python Flask, MySQL, and PostgreSQL.',
  heroPitch:
    'React.js • Node.js • Python Flask • SQL — Building responsive web interfaces, secure REST APIs, and scalable relational systems.',
};

/**
 * Dynamically assembles email inside event handler only,
 * keeping raw email text out of static DOM markup to deter scraping.
 */
export async function copyProtectedEmail() {
  const localPart = ['srinivas', 'likki', '182'].join('');
  const domainPart = ['gmail', 'com'].join('.');
  const assembled = `${localPart}${String.fromCharCode(64)}${domainPart}`;

  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(assembled);
    return true;
  }

  const textarea = document.createElement('textarea');
  textarea.value = assembled;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

export const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Edubot Station Pvt. Ltd.',
    period: 'Aug 2025 – Mar 2026',
    periodNumeric: '08/2025 – 03/2026',
    durationBadge: '8-Month Internship',
    highlights: [
      'Developed and maintained frontend and backend modules for live web applications using React.js, Node.js, and Express.js.',
      'Built and integrated REST APIs and managed relational application data using MySQL.',
      'Collaborated with team members on feature development, bug fixing, and code reviews using Git and GitHub.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech Information Technology',
    institution: 'Usha Rama College Of Engineering And Technology, Telaprolu',
    period: '2023 – 2026',
    score: 'CGPA: 7.2',
  },
  {
    degree: 'Diploma in Mechanical Engineering',
    institution: 'Usha Rama College Of Engineering And Technology, Telaprolu',
    period: '2019 – 2022',
    score: '67%',
  },
  {
    degree: 'High School (SSC)',
    institution: 'Bishop Grassi High School, Vijayawada',
    period: '2018 – 2019',
    score: 'CGPA: 8.7',
  },
];

export const WHAT_I_DO = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    subtitle: 'Responsive SPAs with React.js, JavaScript (ES6+), TypeScript, and Tailwind CSS.',
    highlights: ['Component Architecture', 'State & Hooks', 'Responsive Accessibility'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Engineering',
    subtitle: 'Secure REST APIs, JWT Auth, and MVC architecture (Node.js, Express.js, Python Flask).',
    highlights: ['RESTful Routing', 'JWT & RBAC Middleware', 'Input Validation'],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database Design',
    subtitle: 'Relational schema design and query optimization (MySQL, PostgreSQL).',
    highlights: ['Normalized ER Schemas', 'Indexed Queries', 'Relational Integrity'],
  },
];

export const PROJECTS = [
  {
    id: 'chatgenius',
    number: '01',
    title: 'Real-Time Chat Application (Gemini API Integration)',
    shortTitle: 'Real-Time AI Chat Platform',
    video: '/videos/chatgenius.mp4',
    description:
      "Full-stack AI-powered real-time chat platform integrated with Google's Gemini API, featuring user authentication, persistent chat history, and optimized backend routing.",
    stack: ['React.js', 'Python Flask', 'PostgreSQL', 'Gemini API', 'REST APIs'],
    github: 'https://github.com/Srinivas-king/chat-genius',
    highlights: [
      'Integrated Google Gemini API for context-aware conversational streaming',
      'Designed PostgreSQL persistence layer for multi-session chat histories',
      'Implemented session authentication and clean Flask REST endpoints',
    ],
  },
  {
    id: 'hospital',
    number: '02',
    title: 'Online Hospital Appointment Management System',
    shortTitle: 'Hospital Appointment System',
    video: '/videos/sentini-hospital.mp4',
    description:
      'Hospital appointment booking and doctor scheduling platform featuring patient vitals overview, role-based access control, and layered backend architecture.',
    stack: ['TypeScript', 'Node.js', 'Express.js', 'MySQL', 'HTML5', 'CSS3'],
    github: 'https://github.com/Srinivas-king/Online-hospital-appointment-management-system',
    highlights: [
      'Built role-based access workflows for patients, doctors, and admins',
      'Structured TypeScript & Express.js layered services backed by MySQL',
      'Created intuitive patient vitals and appointment slot scheduling views',
    ],
  },
  {
    id: 'bloodbank',
    number: '03',
    title: 'Blood Donation Registration System',
    shortTitle: 'Blood Bank & Donor Registry',
    video: '/videos/bloodbank.mp4',
    description:
      'Full-stack donor registration and blood availability tracking system with blood-group/branch search filters, input validation, and structured MVC architecture.',
    stack: ['HTML5', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
    github: 'https://github.com/Srinivas-king/blood-donation-project',
    highlights: [
      'Implemented blood-group & branch search filters for real-time lookup',
      'Applied strict server/client input validation and structured MVC routes',
      'Designed responsive Tailwind CSS donor registration & inventory UI',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Python', 'Flask', 'REST APIs', 'JWT Auth'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'Relational Schema Design'],
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];
