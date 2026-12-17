import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { navLinks, personalInfo } from '../../data/portfolio';
import { cn } from '../../lib/utils';

export function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      aria-label="Primary Navigation"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 py-3.5 transition-all duration-300',
        scrolled
          ? 'glass bg-[#070714]/85 border-b border-violet-500/20 shadow-lg shadow-black/30'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.04 }}
          className="flex items-center gap-2.5 no-underline"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 inline-flex items-center justify-center text-white text-sm font-bold shadow-md shadow-violet-600/30">
            {personalInfo.initials}
          </span>
          <span className="text-gradient text-xl font-extrabold tracking-tight">
            {personalInfo.firstName}
          </span>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover={{ y: -1 }}
                className={cn(
                  'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors no-underline',
                  isActive
                    ? 'text-sky-400 bg-sky-400/10'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                )}
              >
                {link.label}
              </motion.a>
            );
          })}

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenResume}
            className="ml-3 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-violet-400/40 text-violet-300 text-sm font-semibold cursor-pointer inline-flex items-center gap-1.5 hover:border-sky-400/60 hover:text-sky-300 transition-colors"
          >
            <FileText size={15} /> Resume
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 cursor-pointer"
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mx-6 mt-2 rounded-2xl border border-violet-500/25 overflow-hidden"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block px-5 py-3 text-sm font-medium border-b border-violet-500/10 no-underline',
                    isActive ? 'text-sky-400 bg-sky-400/10' : 'text-slate-300'
                  )}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="p-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText size={16} /> View ATS Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
