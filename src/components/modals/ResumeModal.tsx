import { motion } from 'framer-motion';
import { FileText, Printer, Download, X } from 'lucide-react';
import { aboutSummary, personalInfo, softSkills } from '../../data/portfolio';

export function ResumeModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const resumeText = [
      `${personalInfo.name.toUpperCase()}`,
      `${personalInfo.title}`,
      `${personalInfo.location} | ${personalInfo.phone} | ${personalInfo.email}`,
      `LinkedIn: ${personalInfo.linkedin}`,
      `GitHub: ${personalInfo.github}`,
      '',
      'PROFESSIONAL SUMMARY',
      aboutSummary,
      '',
      'EDUCATION',
      '- Bachelor of Computer Application (2022 - 2025) | Madurai Kamaraj University | Percentage: 77%',
      '- Higher Secondary Certificate (12th Grade) (2021 - 2022) | GHSS, Muduvarpatti | Percentage: 74%',
      '',
      'TECHNICAL SKILLS',
      '- Programming: Python 3.13 64 bit, Object-Oriented Programming (OOP), Exception Handling, Functions, Modules',
      '- Backend: Django, Django REST Framework, REST API, CRUD Operations, JWT Authentication, Server-Side Logic',
      '- Database: PostgreSQL, SQL, Database Design, Joins, Queries, CRUD Operations, Database Integration',
      '- Frontend: HTML5, CSS3, JavaScript, React.js, Bootstrap 5, Responsive Design, DOM Manipulation, Component-Based UI',
      '- API & Web: REST APIs, JSON, HTTP Methods, API Integration, Authentication & Authorization',
      '- Development Concepts: MVT Architecture, Debugging, Error Handling, Form Validation, Database Integration',
      '- Tools & Technologies: Git, GitHub, VS Code',
      '',
      'SOFT SKILLS',
      softSkills.map((s) => `- ${s.name}`).join('\n'),
      '',
      'PROJECTS',
      '1. PARKING PULSE – Parking Slot Management System (Python, React, Django, REST API, PostgreSQL)',
      '   - Developed a web-based parking slot management application using React, Django, and PostgreSQL.',
      '   - Implemented user registration and login functionality with backend authentication. Built a parking slot dashboard to display parking slots, vehicle types, and availability status.',
      '   - Integrated React frontend with Django backend APIs to retrieve and manage parking slot data; implemented CRUD operations to create, view, update, and delete parking slot records.',
      '2. Student Management System (Python, Django REST Framework, PostgreSQL, React)',
      '   - Built basic student CRUD functionality including add, edit and delete operations.',
      '   - Connected the Django application with PostgreSQL for storing and managing student data.',
      '   - Developed a simple user interface for interacting with student records.',
      '3. Portfolio Website (HTML5, CSS3, Bootstrap5)',
      '   - Developed a responsive personal portfolio website using semantic HTML5, CSS3, and Bootstrap 5 to present technical skills, projects, and professional information.',
      '   - Implemented a mobile-first layout with responsive grid systems, reusable UI components, navigation elements, and adaptive styling for cross-device compatibility.',
      '',
      'INTERNSHIP',
      'Generative AI Virtual Internship | Skillible | Jun 2024 - Aug 2024',
      '- Applied Generative AI and prompt engineering techniques to develop structured AI workflows and improve output quality.',
      '- Evaluated AI-generated responses for relevance, consistency, limitations, and potential bias.',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jeyapriya_Pandi_Python_Developer_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="ATS Resume Preview">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0d0d22] border border-violet-500/35 rounded-2xl max-w-[840px] w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="no-print px-6 py-4 bg-[#12122c] border-b border-violet-500/20 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <FileText size={20} className="text-sky-400" />
            <h3 className="text-base sm:text-lg font-bold text-slate-50 m-0">
              ATS Resume Preview
            </h3>
          </div>
          <div className="flex items-center gap-2.5">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 text-slate-200 border border-white/15 font-semibold text-xs sm:text-sm cursor-pointer hover:bg-white/15"
            >
              <Download size={15} /> Download TXT
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-0 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              <Printer size={15} /> Print / Save PDF
            </motion.button>
            <button
              onClick={onClose}
              aria-label="Close Resume Preview"
              className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable ATS Content */}
        <div className="ats-resume-print-area p-6 sm:p-10 overflow-y-auto bg-white text-slate-900 text-sm leading-relaxed">
          {/* Header */}
          <div className="text-center border-b-2 border-slate-800 pb-3.5 mb-5">
            <h1 className="text-2xl font-extrabold uppercase tracking-wide text-slate-900 m-0">
              {personalInfo.name}
            </h1>
            <p className="font-bold text-slate-700 mt-1 mb-1.5">{personalInfo.title}</p>
            <p className="text-xs text-slate-600 m-0">
              {personalInfo.location} | {personalInfo.phone} | {personalInfo.email}
              <br />
              {personalInfo.linkedin} | {personalInfo.github}
            </p>
          </div>

          {/* Summary */}
          <div className="mb-4">
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Professional Summary
            </h2>
            <p className="text-slate-700 m-0">{aboutSummary}</p>
          </div>

          {/* Education */}
          <div className="mb-4">
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Education
            </h2>
            <div className="flex justify-between font-semibold text-slate-900">
              <span>Bachelor of Computer Application — Madurai Kamaraj University</span>
              <span>2022 – 2025 | 77%</span>
            </div>
            <div className="flex justify-between font-semibold text-slate-800 mt-1">
              <span>Higher Secondary Certificate (12th Grade) — GHSS, Muduvarpatti</span>
              <span>2021 – 2022 | 74%</span>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-4">
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Technical Skills
            </h2>
            <div className="space-y-1 text-slate-700 text-xs sm:text-sm">
              <div><strong>Programming:</strong> Python 3.13 64 bit, Object-Oriented Programming (OOP), Exception Handling, Functions, Modules</div>
              <div><strong>Backend:</strong> Django, Django REST Framework, REST API, CRUD Operations, JWT Authentication, Server-Side Logic</div>
              <div><strong>Database:</strong> PostgreSQL, SQL, Database Design, Joins, Queries, CRUD Operations, Database Integration</div>
              <div><strong>Frontend:</strong> HTML5, CSS3, JavaScript, React.js, Bootstrap 5, Responsive Design, DOM Manipulation, Component-Based UI</div>
              <div><strong>API &amp; Web:</strong> REST APIs, JSON, HTTP Methods, API Integration, Authentication &amp; Authorization</div>
              <div><strong>Development Concepts:</strong> MVT Architecture, Debugging, Error Handling, Form Validation, Database Integration</div>
              <div><strong>Tools &amp; Technologies:</strong> Git, GitHub, VS Code</div>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="mb-4">
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Soft Skills
            </h2>
            <p className="text-slate-700 m-0">
              {softSkills.map((s) => s.name).join(' • ')}
            </p>
          </div>

          {/* Projects */}
          <div className="mb-4">
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Projects
            </h2>
            <div className="space-y-3 text-slate-700">
              <div>
                <div className="flex justify-between flex-wrap gap-1 font-bold text-slate-900">
                  <span>PARKING PULSE – Parking Slot Management System</span>
                  <span className="font-semibold text-xs">Python, React, Django, REST API, PostgreSQL</span>
                </div>
                <ul className="list-disc ml-5 mt-1 space-y-0.5 text-xs sm:text-sm">
                  <li>Developed a web-based parking slot management application using React, Django, and PostgreSQL.</li>
                  <li>Implemented user registration and login functionality with backend authentication and built a parking slot dashboard displaying parking slots, vehicle types, and availability status.</li>
                  <li>Integrated React frontend with Django backend APIs and implemented CRUD operations to create, view, update, and delete parking slot records.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between flex-wrap gap-1 font-bold text-slate-900">
                  <span>Student Management System</span>
                  <span className="font-semibold text-xs">Python, Django REST Framework, PostgreSQL, React</span>
                </div>
                <ul className="list-disc ml-5 mt-1 space-y-0.5 text-xs sm:text-sm">
                  <li>Built basic student CRUD functionality including add, edit and delete operations.</li>
                  <li>Connected the Django application with PostgreSQL for storing and managing student data.</li>
                  <li>Developed a simple user interface for interacting with student records.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between flex-wrap gap-1 font-bold text-slate-900">
                  <span>Portfolio Website</span>
                  <span className="font-semibold text-xs">HTML5, CSS3, Bootstrap 5</span>
                </div>
                <ul className="list-disc ml-5 mt-1 space-y-0.5 text-xs sm:text-sm">
                  <li>Developed a responsive personal portfolio website using semantic HTML5, CSS3, and Bootstrap 5 to present technical skills, projects, and professional information.</li>
                  <li>Implemented a mobile-first layout with responsive grid systems, reusable UI components, navigation elements, and adaptive styling for cross-device compatibility.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Internship */}
          <div>
            <h2 className="text-sm font-extrabold uppercase border-b border-slate-300 pb-1 mb-2 text-slate-900">
              Internship
            </h2>
            <div className="flex justify-between font-bold text-slate-900">
              <span>Generative AI Virtual Internship — Skillible</span>
              <span>Jun 2024 – Aug 2024</span>
            </div>
            <ul className="list-disc ml-5 mt-1 space-y-0.5 text-slate-700 text-xs sm:text-sm">
              <li>Applied Generative AI and prompt engineering techniques to develop structured AI workflows and improve output quality.</li>
              <li>Evaluated AI-generated responses for relevance, consistency, limitations, and potential bias.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
