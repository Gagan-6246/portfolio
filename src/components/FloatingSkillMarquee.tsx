import { Sparkles } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((skill) => ({
    name: skill,
    category: group.category,
    accent: group.accent,
  })),
);

export function FloatingSkillMarquee() {
  return (
    <aside
      aria-label="Floating Technical Skills Marquee"
      className="fixed bottom-4 left-1/2 z-30 w-[min(94vw,76rem)] -translate-x-1/2"
    >
      <div className="skill-marquee-container flex items-center gap-3 rounded-2xl border border-slate-900/10 bg-white/85 px-3 py-2.5 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-colors hover:border-cyan-500/40 dark:border-white/12 dark:bg-[#0D0D12]/85 dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)] dark:hover:border-cyan-500/35">
        {/* Left label */}
        <div className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-cyan-600/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-800 sm:flex dark:border-cyan-500/25 dark:text-cyan-300">
          <Sparkles className="h-3 w-3" />
          <span>Skills</span>
        </div>

        {/* Scrolling track */}
        <div className="marquee-fade-mask relative flex-1 overflow-hidden">
          <div className="animate-skill-marquee flex items-center gap-2">
            {[...ALL_SKILLS, ...ALL_SKILLS].map((skill, idx) => (
              <span
                key={`${skill.name}-${idx}`}
                title={skill.category}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-900/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-700 transition-colors dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-200 ${
                  skill.accent === 'cyan'
                    ? 'hover:border-cyan-500/50 hover:bg-cyan-500/15 hover:text-cyan-900 dark:hover:border-cyan-400/50 dark:hover:text-cyan-200'
                    : 'hover:border-violet-500/50 hover:bg-violet-500/15 hover:text-violet-900 dark:hover:border-violet-400/50 dark:hover:text-violet-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    skill.accent === 'cyan' ? 'bg-cyan-500 dark:bg-cyan-400' : 'bg-violet-500 dark:bg-violet-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
