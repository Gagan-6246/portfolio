import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { BentoCard } from './BentoCard';
import { EXPERIENCES, type CompanyExperience } from '../data/portfolioData';

export function ExperienceCard() {
  const [activeTab, setActiveTab] = useState<CompanyExperience['id']>('tenant');
  const current = EXPERIENCES.find((e) => e.id === activeTab) ?? EXPERIENCES[0];

  return (
    <BentoCard id="experience" className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between" accent="cyan" delay={0.14}>
      <div>
        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Work Experience Companies"
          className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-zinc-950/70 p-1"
        >
          {EXPERIENCES.map((exp) => {
            const isActive = exp.id === activeTab;
            return (
              <button
                key={exp.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${exp.id}`}
                id={`tab-${exp.id}`}
                onClick={() => setActiveTab(exp.id)}
                className={`relative rounded-lg px-3 py-2 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeExperienceTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-500/15 to-violet-500/15"
                  />
                )}
                <span className="relative z-10">[{exp.company}]</span>
              </button>
            );
          })}
        </div>

        {/* Company Meta */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            {current.location}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Calendar className="h-3.5 w-3.5 text-violet-400" />
            {current.period}
          </span>
        </div>

        {/* Role Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-5 space-y-6"
          >
            <div className="relative space-y-6 pl-5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-white/10">
              {current.roles.map((role) => (
                <div key={role.title} className="relative">
                  <span
                    className={`absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#121216] ${
                      role.accent === 'cyan' ? 'bg-cyan-400' : 'bg-violet-400'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-sm font-semibold text-zinc-100 sm:text-base">{role.title}</h2>
                    <span className="font-mono text-[11px] text-zinc-400">{role.period}</span>
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                    {role.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Tech Tags */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
        {current.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </BentoCard>
  );
}
