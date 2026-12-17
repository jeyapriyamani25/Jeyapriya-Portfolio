import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackgroundEffects() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: (i * 41 + 7) % 100,
        y: (i * 67 + 13) % 100,
        size: (i % 3) + 2,
        duration: 14 + (i % 10),
        delay: (i % 5) * 0.8,
        opacity: 0.14 + (i % 4) * 0.04,
      })),
    []
  );

  return (
    <>
      <div className="animated-gradient-bg" aria-hidden="true" />
      <div className="grid-pattern-overlay" aria-hidden="true" />
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: `rgba(139, 92, 246, ${p.opacity})`,
              boxShadow: `0 0 10px rgba(139, 92, 246, ${p.opacity * 2})`,
            }}
            animate={{
              y: [0, -32, 0],
              x: [0, 14, -14, 0],
              opacity: [p.opacity, p.opacity * 2, p.opacity],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </>
  );
}

export function LoadingScreen({ loading }: { loading: boolean }) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-[#070714] z-[9999]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              className="w-14 h-14 rounded-2xl border-[3px] border-violet-500/20 border-t-sky-400 border-r-purple-500 mx-auto mb-5"
            />
            <motion.p
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-sky-400 font-semibold text-base tracking-wide"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Initializing Python Environment...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle, { passive: true });
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          id="scroll-to-top"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-7 right-7 w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-violet-600/40 z-50 cursor-pointer border-0"
          title="Back to Top"
        >
          <ArrowUp size={21} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Toast({ message, onClose }: { message: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3800);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#12122c] border border-sky-400/70 text-slate-50 px-5 py-3.5 rounded-xl shadow-2xl z-[3000] flex items-center gap-2.5 text-sm font-medium max-w-[90vw]"
        >
          <Sparkles size={18} className="text-sky-400 shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
