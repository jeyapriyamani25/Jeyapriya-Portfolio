import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  Send,
  Download,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { SiPython, SiDjango, SiPostgresql, SiGithub, SiReact } from 'react-icons/si';
import { personalInfo, pythonHeroCode } from '../../data/portfolio';
import { Button } from '../ui/Button';

function useTypingEffect(words: string[], typingSpeed = 70, deletingSpeed = 42, pauseTime = 1800) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

const INITIAL_OUTPUT = [
  '>>> Python 3.13.0 ready (Django / DRF / PostgreSQL)',
  '>>> Candidate: Jeyapriya Pandi | Location: Arumbakkam, Chennai',
  '>>> Click "Run Script" to inspect developer profile...',
];

function HeroTerminal() {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string[]>(INITIAL_OUTPUT);

  const runCode = () => {
    setIsRunning(true);
    setOutput(['$ python developer_profile.py', '⚡ Executing Python 3.13 runtime...']);

    setTimeout(() => {
      setOutput([
        '$ python developer_profile.py',
        '========================================',
        '🚀 Candidate: Jeyapriya Pandi',
        '🎓 Education: BCA (77%) — Madurai Kamaraj University',
        '🛠️  Backend: Python 3.13, Django, DRF, JWT, REST API',
        '🗄️  Database: PostgreSQL, SQL, Joins, CRUD',
        '⚛️  Frontend: React.js, HTML5, CSS3, Bootstrap 5',
        '💼 Internship: Generative AI Virtual Intern @ Skillible',
        '========================================',
        '>>> Status: 200 OK — Open to Work (Fresher)',
      ]);
      setIsRunning(false);
    }, 900);
  };

  return (
    <div className="terminal-window max-w-[600px] w-full mx-auto text-left">
      <div className="terminal-header">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Terminal size={14} className="text-sky-400" /> developer_profile.py
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={runCode}
            disabled={isRunning}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:cursor-wait border-0"
          >
            <Play size={11} /> {isRunning ? 'Running...' : 'Run Script'}
          </button>
          <button
            onClick={() => setOutput(INITIAL_OUTPUT)}
            title="Reset Terminal"
            aria-label="Reset Terminal Output"
            className="bg-white/10 text-slate-300 px-2 py-1 rounded-md text-xs cursor-pointer hover:bg-white/15 border-0"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 text-xs sm:text-[13px] leading-relaxed text-slate-200 max-h-[250px] overflow-y-auto">
        <pre className="m-0 text-cyan-200 overflow-x-auto" style={{ fontFamily: 'var(--font-mono)' }}>
          {pythonHeroCode}
        </pre>
        <div className="border-t border-dashed border-violet-500/30 mt-3.5 pt-3">
          <div className="text-amber-400 text-[11px] font-bold tracking-wider mb-1">
            TERMINAL OUTPUT:
          </div>
          {output.map((line, idx) => (
            <div
              key={idx}
              className={
                line.includes('🚀')
                  ? 'text-sky-400'
                  : line.includes('Status: 200')
                  ? 'text-emerald-400 font-semibold'
                  : line.includes('==')
                  ? 'text-indigo-400'
                  : 'text-slate-200'
              }
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const typedText = useTypingEffect(personalInfo.roles);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-28 pb-16 px-6"
    >
      {/* Floating Tech Badges */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute top-[20%] left-[6%] bg-[#0e0e24]/85 border border-sky-400/30 rounded-xl px-4 py-2.5 items-center gap-2 shadow-xl z-10"
      >
        <SiPython size={20} color="#38bdf8" />
        <span className="text-sm font-semibold text-slate-100">Python 3.13</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="hidden lg:flex absolute top-[23%] right-[6%] bg-[#0e0e24]/85 border border-violet-500/30 rounded-xl px-4 py-2.5 items-center gap-2 shadow-xl z-10"
      >
        <SiDjango size={20} color="#34d399" />
        <span className="text-sm font-semibold text-slate-100">Django &amp; DRF</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="hidden lg:flex absolute bottom-[18%] left-[8%] bg-[#0e0e24]/85 border border-emerald-500/30 rounded-xl px-4 py-2.5 items-center gap-2 shadow-xl z-10"
      >
        <SiPostgresql size={20} color="#60a5fa" />
        <span className="text-sm font-semibold text-slate-100">PostgreSQL</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className="hidden lg:flex absolute bottom-[20%] right-[8%] bg-[#0e0e24]/85 border border-cyan-400/30 rounded-xl px-4 py-2.5 items-center gap-2 shadow-xl z-10"
      >
        <SiReact size={20} color="#61DAFB" />
        <span className="text-sm font-semibold text-slate-100">React.js</span>
      </motion.div>

      <div className="max-w-[1080px] w-full relative z-10 text-center">
        {/* Open to Work Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 mb-6 text-sm text-emerald-300 font-semibold"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" />
          {personalInfo.tagline} • {personalInfo.status}
        </motion.div>

        {/* Animated Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
          className="font-extrabold leading-tight mb-4 tracking-tight text-slate-50"
          style={{
            fontSize: 'clamp(2.4rem, 6.2vw, 4.3rem)',
            fontFamily: 'var(--font-display)',
          }}
        >
          Hi, I&apos;m <span className="text-gradient">{personalInfo.name}</span>
        </motion.h1>

        {/* Typing Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-slate-300 mb-5 min-h-[2.4em]"
          style={{ fontSize: 'clamp(1.15rem, 2.8vw, 1.65rem)' }}
        >
          Aspiring{' '}
          <span className="text-sky-400 font-bold">{typedText}</span>
          <span className="typing-cursor" />
        </motion.div>

        {/* Intro Summary */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-[740px] mx-auto mb-7"
        >
          Detail-oriented <strong className="text-slate-200">Python Developer</strong> &amp; BCA graduate (77%) skilled in{' '}
          <strong className="text-slate-200">Django, Django REST Framework, PostgreSQL,</strong> and{' '}
          <strong className="text-slate-200">React.js</strong>—building clean, database-driven applications and RESTful APIs.
        </motion.p>

        {/* Quick Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72 }}
          className="flex flex-wrap gap-x-6 gap-y-2 justify-center mb-8 text-sm text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-sky-400" /> {personalInfo.location}
          </span>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 no-underline transition-colors"
          >
            <Mail size={15} className="text-violet-400" /> {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-200 no-underline transition-colors"
          >
            <Phone size={15} className="text-emerald-400" /> {personalInfo.phone}
          </a>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap gap-3.5 justify-center mb-11"
        >
          <a href="#contact" className="no-underline">
            <Button variant="primary" size="lg">
              <Send size={18} /> Contact Me
            </Button>
          </a>

          <Button variant="secondary" size="lg" onClick={onOpenResume}>
            <Download size={18} /> Download Resume
          </Button>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline"
          >
            <Button variant="outline" size="lg">
              <SiGithub size={18} /> GitHub
            </Button>
          </a>
        </motion.div>

        {/* Interactive Python Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          <HeroTerminal />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25 }}
          className="mt-10"
        >
          <motion.a
            href="#about"
            aria-label="Scroll to About section"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block text-slate-500 hover:text-sky-400 transition-colors"
          >
            <ChevronDown size={28} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
