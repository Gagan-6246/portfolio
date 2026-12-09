import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink, Layers, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm dark:bg-black/70"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-slate-900/10 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#0E0E12]"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-slate-900/[0.08] pb-4 dark:border-white/[0.08]">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    {project.company}
                  </span>
                  <h2 id="project-modal-title" className="mt-1 text-xl font-bold text-slate-900 dark:text-zinc-100">
                    {project.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="rounded-lg border border-slate-900/10 bg-slate-900/[0.04] p-2 text-slate-500 transition-colors hover:border-cyan-500/40 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:border-cyan-400/40 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">{project.summary}</p>

              {/* Key Metrics */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-lg border border-cyan-600/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-800 dark:border-cyan-500/25 dark:text-cyan-200"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              {/* Architecture & Impact */}
              <div className="mt-6">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-zinc-300">
                  <Layers className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                  <span>Architecture &amp; Engineering Impact</span>
                </h3>
                <ul className="mt-3 space-y-3">
                  {project.architecture.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-zinc-300">
                  Technologies Used
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live Production Sites (if any) */}
              {project.liveUrls && project.liveUrls.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-zinc-300">
                    Sample Live Production Sites
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.liveUrls.map((site) => (
                      <a
                        key={site.label}
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-600/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-800 transition-colors hover:border-cyan-500 hover:bg-cyan-500/20 dark:border-cyan-500/30 dark:text-cyan-200 dark:hover:border-cyan-400"
                      >
                        <span>{site.label}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-slate-900/[0.08] pt-4 text-right dark:border-white/[0.08]">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-900/10 bg-slate-900/[0.05] px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-900/[0.1] dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.1]"
              >
                Close (Esc)
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
