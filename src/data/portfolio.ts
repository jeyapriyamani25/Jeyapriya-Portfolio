import {
  SiPython,
  SiDjango,
  SiPostgresql,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiBootstrap,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbBrandFramerMotion, TbTerminal2, TbCpu } from 'react-icons/tb';
import { HiOutlineDatabase } from 'react-icons/hi';
import { BsShieldLock, BsCodeSlash, BsCheckCircleFill } from 'react-icons/bs';
import type { IconType } from 'react-icons';

// ===== Types =====
export interface Skill {
  name: string;
  icon: IconType;
  level: number; // 0-100
  color: string;
  category: string;
  badge?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: IconType;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image?: string;
  visualType: 'parking' | 'student' | 'portfolio';
  description: string;
  techStack: string[];
  features: string[];
  challenges: string;
  learnings: string;
  github: string;
  liveDemo?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  year: string;
  percentage: string;
  gradeBadge?: string;
  description: string;
  highlights: string[];
}

export interface InternshipItem {
  title: string;
  company: string;
  period: string;
  badge: string;
  description: string[];
  skillsGained: string[];
}

export interface SoftSkill {
  name: string;
  icon: string;
  desc: string;
}

export interface CodingProfile {
  name: string;
  url: string;
  icon: IconType;
  color: string;
  username: string;
  description: string;
}

// ===== Personal Info (Strictly from Resume) =====
export const personalInfo = {
  name: 'Jeyapriya Pandi',
  firstName: 'Jeyapriya',
  initials: 'JP',
  title: 'Python Developer',
  roles: [
    'Python Developer',
    'Backend Developer',
    'Django & REST API Developer',
    'Full Stack Fresher',
  ],
  tagline: 'Open to Work',
  status: 'Available for Python, Backend & Full-Stack Fresher Roles',
  email: 'jeyapriyamani25@gmail.com',
  phone: '+91 9865408226',
  location: 'Arumbakkam, Chennai',
  linkedin: 'https://www.linkedin.com/in/jeyapriya25',
  github: 'https://github.com/jeyapriyamani25',
};

// ===== Professional Summary (Strictly from Resume) =====
export const aboutSummary =
  'Detail-oriented Python Developer with a foundation in Python, Django, PostgreSQL, REST APIs, HTML5, CSS3, JavaScript, Bootstrap and React.js. Skilled in developing CRUD-based applications, database-driven backend functionality, responsive web interfaces and API integrations. Passion for writing clean, maintainable code and building scalable backend solutions.';

export const aboutDetails = [
  {
    title: 'Career Objective',
    icon: '🎯',
    text: 'Seeking an entry-level Python Developer, Backend Developer, or Software Engineer role where I can build scalable backend systems, design reliable PostgreSQL databases, and contribute clean, maintainable code.',
  },
  {
    title: 'Educational Background',
    icon: '🎓',
    text: 'Completed Bachelor of Computer Application (BCA, 2022–2025) from Madurai Kamaraj University with 77% aggregate, following Higher Secondary Certificate (12th Grade) from GHSS, Muduvarpatti with 74%.',
  },
  {
    title: 'Passion for Programming',
    icon: '💻',
    text: 'Passionate about writing clean, modular Python 3.13 code using Object-Oriented Programming (OOP), structured exception handling, and MVT architecture.',
  },
  {
    title: 'Technical Interests',
    icon: '⚡',
    text: 'Focused on Django, Django REST Framework, PostgreSQL schema design and joins, JWT authentication, and integrating backend APIs with responsive React.js and Bootstrap 5 interfaces.',
  },
  {
    title: 'Learning Mindset',
    icon: '🚀',
    text: 'Completed a Generative AI Virtual Internship at Skillible (Jun–Aug 2024), applying prompt engineering and structured AI output evaluation alongside continuous full-stack project practice.',
  },
  {
    title: 'Professional Goals',
    icon: '🏆',
    text: 'Aiming to grow as a dependable Backend and Full-Stack Software Engineer delivering well-tested APIs, root-cause debugging, and user-friendly web applications.',
  },
];

// ===== Categorized Technical Skills (Strictly from Resume) =====
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: SiPython,
    skills: [
      { name: 'Python 3.13 (64-bit)', icon: SiPython, level: 90, color: '#3776AB', category: 'Programming', badge: 'Core' },
      { name: 'Object-Oriented Programming (OOP)', icon: SiPython, level: 88, color: '#60a5fa', category: 'Programming', badge: 'Core' },
      { name: 'Exception Handling', icon: BsShieldLock, level: 86, color: '#34d399', category: 'Programming' },
      { name: 'Functions & Modules', icon: TbTerminal2, level: 88, color: '#a78bfa', category: 'Programming' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: SiDjango,
    skills: [
      { name: 'Django', icon: SiDjango, level: 88, color: '#10b981', category: 'Backend', badge: 'Core' },
      { name: 'Django REST Framework', icon: TbApi, level: 85, color: '#06b6d4', category: 'Backend', badge: 'Core' },
      { name: 'REST API & CRUD Operations', icon: BsCodeSlash, level: 90, color: '#22d3ee', category: 'Backend', badge: 'Core' },
      { name: 'JWT Authentication', icon: BsShieldLock, level: 82, color: '#f59e0b', category: 'Backend' },
      { name: 'Server-Side Logic', icon: TbCpu, level: 84, color: '#8b5cf6', category: 'Backend' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: HiOutlineDatabase,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, level: 86, color: '#336791', category: 'Database', badge: 'Core' },
      { name: 'SQL & Queries', icon: HiOutlineDatabase, level: 85, color: '#38bdf8', category: 'Database' },
      { name: 'Database Design & Joins', icon: HiOutlineDatabase, level: 83, color: '#f59e0b', category: 'Database' },
      { name: 'CRUD & Database Integration', icon: SiDjango, level: 88, color: '#4ade80', category: 'Database' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: SiReact,
    skills: [
      { name: 'React.js', icon: SiReact, level: 80, color: '#61DAFB', category: 'Frontend', badge: 'Full-Stack' },
      { name: 'JavaScript', icon: SiJavascript, level: 78, color: '#F7DF1E', category: 'Frontend' },
      { name: 'HTML5 & CSS3', icon: SiHtml5, level: 90, color: '#E34F26', category: 'Frontend' },
      { name: 'Bootstrap 5', icon: SiBootstrap, level: 86, color: '#7952B3', category: 'Frontend' },
      { name: 'Responsive & Component UI', icon: TbBrandFramerMotion, level: 86, color: '#f472b6', category: 'Frontend' },
      { name: 'DOM Manipulation', icon: SiCss, level: 80, color: '#38bdf8', category: 'Frontend' },
    ],
  },
  {
    id: 'api-concepts',
    title: 'API, Web & Concepts',
    icon: TbApi,
    skills: [
      { name: 'REST APIs, JSON & HTTP Methods', icon: TbApi, level: 86, color: '#06b6d4', category: 'Concepts', badge: 'Core' },
      { name: 'API Integration', icon: TbApi, level: 85, color: '#a855f7', category: 'Concepts' },
      { name: 'Authentication & Authorization', icon: BsShieldLock, level: 82, color: '#f59e0b', category: 'Concepts' },
      { name: 'MVT Architecture', icon: SiDjango, level: 86, color: '#34d399', category: 'Concepts' },
      { name: 'Debugging & Error Handling', icon: TbTerminal2, level: 86, color: '#ec4899', category: 'Concepts' },
      { name: 'Form Validation', icon: BsCheckCircleFill, level: 85, color: '#10b981', category: 'Concepts' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: SiGit,
    skills: [
      { name: 'Git', icon: SiGit, level: 82, color: '#F05032', category: 'Tools' },
      { name: 'GitHub', icon: SiGithub, level: 85, color: '#f1f5f9', category: 'Tools' },
      { name: 'VS Code', icon: VscVscode, level: 90, color: '#007ACC', category: 'Tools' },
    ],
  },
];

// ===== Projects (Strictly from Resume) =====
export const projects: Project[] = [
  {
    id: 'parking-pulse',
    title: 'PARKING PULSE – Parking Slot Management System',
    subtitle: 'Full-Stack React, Django REST API & PostgreSQL Application',
    badge: 'Full-Stack Featured',
    visualType: 'parking',
    description:
      'A web-based parking slot management application built with React, Django, and PostgreSQL featuring backend user authentication, real-time slot visibility, vehicle-type categorization, and full CRUD management.',
    techStack: ['Python', 'React', 'Django', 'REST API', 'PostgreSQL'],
    features: [
      'Implemented user registration and login functionality with secure backend authentication.',
      'Built an interactive parking slot dashboard displaying parking slots, vehicle types, and availability status.',
      'Integrated React frontend with Django backend APIs to retrieve and manage live parking slot data.',
      'Implemented full CRUD operations to create, view, update, and delete parking slot records.',
    ],
    challenges:
      'Synchronizing authenticated React frontend state with Django REST API endpoints while maintaining consistent PostgreSQL slot availability records across CRUD updates.',
    learnings:
      'Strengthened end-to-end API integration, backend authentication workflows, relational data modeling in PostgreSQL, and clean RESTful CRUD architecture.',
    github: 'https://github.com/jeyapriyamani25',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    subtitle: 'Django REST Framework, PostgreSQL & React CRUD Application',
    badge: 'Backend & Database',
    image: '/images/project-student-mgmt.jpg',
    visualType: 'student',
    description:
      'A database-driven student record management application connecting Django REST Framework and PostgreSQL with a clean user interface for adding, editing, and deleting student records.',
    techStack: ['Python', 'Django REST Framework', 'PostgreSQL', 'React'],
    features: [
      'Built core student CRUD functionality including add, edit, and delete operations.',
      'Connected the Django backend application with PostgreSQL for structured storage and management of student data.',
      'Developed a clean, straightforward user interface for interacting with student records.',
    ],
    challenges:
      'Configuring Django ORM connections with PostgreSQL and validating form payloads reliably across create and edit operations.',
    learnings:
      'Gained practical mastery of Django REST Framework views, PostgreSQL table schemas, database integration, and clean CRUD endpoint design.',
    github: 'https://github.com/jeyapriyamani25',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    subtitle: 'Responsive Mobile-First Web Interface with Semantic HTML5 & Bootstrap 5',
    badge: 'Frontend & Responsive',
    image: '/images/project-portfolio.jpg',
    visualType: 'portfolio',
    description:
      'A responsive personal portfolio website engineered with semantic HTML5, CSS3, and Bootstrap 5 to showcase technical skills, projects, and professional information across all devices.',
    techStack: ['HTML5', 'CSS3', 'Bootstrap 5', 'Responsive Design'],
    features: [
      'Developed a responsive personal portfolio website using semantic HTML5, CSS3, and Bootstrap 5.',
      'Implemented a mobile-first layout with responsive grid systems and reusable UI components.',
      'Designed intuitive navigation elements and adaptive styling for seamless cross-device compatibility.',
    ],
    challenges:
      'Structuring a mobile-first grid layout and reusable UI sections that remain balanced and readable across phones, tablets, and desktops.',
    learnings:
      'Refined semantic HTML5 structure, Bootstrap 5 grid breakpoints, reusable styling patterns, and responsive UI craft.',
    github: 'https://github.com/jeyapriyamani25',
  },
];

// ===== Education (Strictly from Resume) =====
export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Madurai Kamaraj University',
    university: 'Madurai Kamaraj University',
    year: '2022 – 2025',
    percentage: '77%',
    gradeBadge: 'Undergraduate Degree',
    description:
      'Completed undergraduate degree in Computer Applications with a strong foundation in programming, database management systems, web development, and software engineering fundamentals.',
    highlights: [
      'Percentage: 77%',
      'Built academic and full-stack projects using Python, Django, PostgreSQL, and React.js',
      'Core focus on OOP, relational databases, REST APIs, and responsive web design',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (12th Grade)',
    institution: 'GHSS, Muduvarpatti',
    year: '2021 – 2022',
    percentage: '74%',
    gradeBadge: 'HSC',
    description:
      'Completed Higher Secondary education building strong analytical, logical, and problem-solving foundations.',
    highlights: [
      'Percentage: 74%',
      'Developed analytical reasoning and structured problem-solving skills',
    ],
  },
];

// ===== Internship (Strictly from Resume) =====
export const internship: InternshipItem = {
  title: 'Generative AI Virtual Internship',
  company: 'Skillible',
  period: 'Jun 2024 – Aug 2024',
  badge: 'Virtual Internship',
  description: [
    'Applied Generative AI and prompt engineering techniques to develop structured AI workflows and improve output quality.',
    'Evaluated AI-generated responses for relevance, consistency, limitations, and potential bias.',
  ],
  skillsGained: [
    'Generative AI',
    'Prompt Engineering',
    'Structured AI Workflows',
    'Response Evaluation',
    'Bias & Consistency Analysis',
  ],
};

// ===== Soft Skills (Strictly from Resume) =====
export const softSkills: SoftSkill[] = [
  {
    name: 'Quality-Focused Mindset',
    icon: '🎯',
    desc: 'Dedicated to writing clean, maintainable code and validating edge cases before shipping.',
  },
  {
    name: 'Collaborative Development',
    icon: '🤝',
    desc: 'Works smoothly with teammates across frontend, backend, and database integrations.',
  },
  {
    name: 'Task Prioritization',
    icon: '📋',
    desc: 'Breaks down project features into clear deliverables and completes milestones systematically.',
  },
  {
    name: 'Debugging & Troubleshooting',
    icon: '🔍',
    desc: 'Methodically inspects logs, API responses, and UI state to isolate and fix issues quickly.',
  },
  {
    name: 'Root Cause Analysis',
    icon: '🧠',
    desc: 'Traces defects back to their underlying cause to prevent recurring bugs.',
  },
];

// ===== Coding & Professional Profiles (Only profiles present in Resume) =====
export const codingProfiles: CodingProfile[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/jeyapriyamani25',
    icon: SiGithub,
    color: '#f1f5f9',
    username: 'github.com/jeyapriyamani25',
    description: 'Explore my Python, Django, DRF, PostgreSQL, and React repositories.',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jeyapriya25',
    icon: FaLinkedin,
    color: '#0A66C2',
    username: 'linkedin.com/in/jeyapriya25',
    description: 'Connect with me for Python Developer, Backend & Full-Stack fresher opportunities.',
  },
];

// ===== Navigation =====
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Internship', href: '#internship' },
  { label: 'Contact', href: '#contact' },
];

// ===== Python Interactive Snippet for Hero Terminal =====
export const pythonHeroCode = `# Python 3.13 Developer Profile
class PythonDeveloper:
    def __init__(self):
        self.name = "Jeyapriya Pandi"
        self.education = "BCA (77%) | Madurai Kamaraj University"
        self.stack = ["Python 3.13", "Django", "DRF", "PostgreSQL", "React"]
        self.location = "Arumbakkam, Chennai"
        self.status = "Open to Work (Fresher)"

    def summary(self):
        return f"{self.name} — {self.status}"

dev = PythonDeveloper()
print(dev.summary())`;
