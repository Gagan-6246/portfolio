import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { HeroCard, MetricsGrid } from './components/HeroAndMetrics';
import { ExperienceCard } from './components/ExperienceCard';
import { ProjectsGrid } from './components/ProjectsGrid';
import { EducationCard, SkillsSection } from './components/SkillsAndEducation';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { FloatingSkillMarquee } from './components/FloatingSkillMarquee';
import { PROFILE, type ProjectItem } from './data/portfolioData';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync theme class + theme-color meta tag
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#09090B' : '#F8FAFC');
    }
  }, [theme]);

  // Listen to browser/OS theme changes when user hasn't manually overridden
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
      <CyberBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          onOpenCommandPalette={() => setCommandOpen(true)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-8 lg:pt-8">
          <div className="space-y-4">
            {/* Main 2-Column Bento Layout: Left (Candidate + Metrics + Projects + Education) | Right (Company Experience) */}
            <section id="home" aria-label="Portfolio Overview" className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
              <div className="flex flex-col gap-4 lg:col-span-6">
                <HeroCard onHireClick={() => setContactOpen(true)} />
                <MetricsGrid />
                <ProjectsGrid onSelectProject={setSelectedProject} />
                <EducationCard />
              </div>

              <div className="flex flex-col gap-4 lg:col-span-6">
                <ExperienceCard />
              </div>
            </section>

            {/* Full-Width Categorized Technical Skills Grid (3x2 on desktop) */}
            <SkillsSection />

            {/* Footer Command Bar */}
            <Footer onOpenCommandPalette={() => setCommandOpen(true)} />
          </div>
        </main>
      </div>

      {/* Floating Skill Marquee */}
      <FloatingSkillMarquee />

      {/* Toast Notification for Email Copy */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-20 z-50 flex items-center gap-2 rounded-xl border border-cyan-600/30 bg-white px-4 py-2.5 text-xs font-medium text-cyan-800 shadow-xl dark:border-cyan-500/40 dark:bg-[#121216] dark:text-cyan-200"
          >
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>Copied {PROFILE.email} to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
        onOpenContact={() => setContactOpen(true)}
      />
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        onCopyEmail={handleCopyEmail}
        copied={copied}
      />
    </div>
  );
}

export default App;
