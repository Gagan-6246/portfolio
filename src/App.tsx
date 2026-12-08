import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { HeroAndMetrics } from './components/HeroAndMetrics';
import { ExperienceCard } from './components/ExperienceCard';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsAndEducation } from './components/SkillsAndEducation';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { FloatingSkillMarquee } from './components/FloatingSkillMarquee';
import { PROFILE, type ProjectItem } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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
    <div className="relative min-h-screen bg-[#09090B] text-zinc-100">
      <CyberBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pt-8">
          <div className="space-y-4">
            {/* Top Row: Hero + 2x2 Metrics */}
            <HeroAndMetrics onHireClick={() => setContactOpen(true)} />

            {/* Middle/Lower Bento Grid: Experience (Left 6 cols) + Projects & Stack (Right 6 cols) */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
              <ExperienceCard />

              <div className="space-y-4 lg:col-span-6">
                <ProjectsGrid onSelectProject={setSelectedProject} />
                <SkillsAndEducation />
              </div>
            </div>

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
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-[#121216] px-4 py-2.5 text-xs font-medium text-cyan-200 shadow-xl"
          >
            <Check className="h-4 w-4 text-emerald-400" />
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
