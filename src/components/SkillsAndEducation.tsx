import { GraduationCap } from 'lucide-react';
import { BentoCard } from './BentoCard';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsAndEducation() {
  return (
    <div className="space-y-4">
      {/* Categorized Technical Skills Bento Card */}
      <BentoCard id="stack" className="p-5 sm:p-6" accent="cyan" delay={0.28}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                {group.category}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-300 transition-colors ${
                      group.accent === 'cyan'
                        ? 'hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200'
                        : 'hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-violet-200'
                    }`}
                  >
                    {skill}
                  </span>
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
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">{PROFILE.education.degree}</h3>
              <p className="text-xs text-zinc-400">{PROFILE.education.institution}</p>
            </div>
          </div>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-400">
            Education
          </span>
        </div>
      </BentoCard>
    </div>
  );
}
