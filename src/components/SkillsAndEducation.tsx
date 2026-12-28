import { GraduationCap } from 'lucide-react';
import { BentoCard } from './BentoCard';
import { SkillIcon } from './SkillIcon';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsAndEducation() {
  return (
    <div className="space-y-4">
      {/* Categorized Technical Skills Bento Card */}
      <BentoCard id="stack" className="p-5 sm:p-6" accent="cyan" delay={0.28}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-900/[0.08] bg-slate-50/70 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
            >
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300">
                {group.category}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    title={skill}
                    className={`group/skill flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-900/[0.08] bg-white px-2 py-2.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 dark:border-white/[0.08] dark:bg-[#141419] ${
                      group.accent === 'cyan'
                        ? 'hover:border-cyan-500/50 hover:bg-cyan-500/[0.06] dark:hover:border-cyan-400/50 dark:hover:bg-cyan-500/[0.08]'
                        : 'hover:border-violet-500/50 hover:bg-violet-500/[0.06] dark:hover:border-violet-400/50 dark:hover:bg-violet-500/[0.08]'
                    }`}
                  >
                    <SkillIcon
                      name={skill}
                      className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover/skill:scale-110"
                    />
                    <span className="line-clamp-2 font-mono text-[10px] leading-tight text-slate-700 dark:text-zinc-300">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      {/* Education Compact Card */}
      <BentoCard className="px-5 py-4" accent="violet" delay={0.32}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-600/25 bg-violet-500/10 text-violet-700 dark:border-violet-500/25 dark:text-violet-300">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{PROFILE.education.degree}</h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400">{PROFILE.education.institution}</p>
            </div>
          </div>
          <span className="rounded-full border border-slate-900/10 bg-slate-900/[0.03] px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400">
            Education
          </span>
        </div>
      </BentoCard>
    </div>
  );
}
