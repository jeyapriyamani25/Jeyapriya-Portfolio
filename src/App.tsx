import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import {
  BackgroundEffects,
  LoadingScreen,
  ScrollToTop,
  Toast,
} from './components/common/Effects';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';

const About = lazy(() =>
  import('./components/sections/About').then((m) => ({ default: m.About }))
);
const Skills = lazy(() =>
  import('./components/sections/Skills').then((m) => ({ default: m.Skills }))
);
const Projects = lazy(() =>
  import('./components/sections/Projects').then((m) => ({ default: m.Projects }))
);
const Education = lazy(() =>
  import('./components/sections/Education').then((m) => ({ default: m.Education }))
);
const Internship = lazy(() =>
  import('./components/sections/Internship').then((m) => ({ default: m.Internship }))
);
const Contact = lazy(() =>
  import('./components/sections/Contact').then((m) => ({ default: m.Contact }))
);
const ResumeModal = lazy(() =>
  import('./components/modals/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

function SectionFallback() {
  return (
    <div className="section-container py-16 text-center text-slate-500 text-sm">
      Loading section...
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen loading={loading} />
      <BackgroundEffects />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="flex-1">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />

          <Suspense fallback={<SectionFallback />}>
            <About />
            <Skills />
            <Projects />
            <Education />
            <Internship />
            <Contact
              onShowToast={(msg) => setToastMessage(msg)}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          </Suspense>
        </main>

        <Footer onOpenResume={() => setIsResumeOpen(true)} />
        <ScrollToTop />
      </div>

      <AnimatePresence>
        {isResumeOpen && (
          <Suspense fallback={null}>
            <ResumeModal
              isOpen={isResumeOpen}
              onClose={() => setIsResumeOpen(false)}
            />
          </Suspense>
        )}
      </AnimatePresence>

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </MotionConfig>
  );
}
