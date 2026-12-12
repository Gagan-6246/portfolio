import { ArrowUpRight, Bot, Cpu, HeartPulse, MapPin, Network } from 'lucide-react';
import { BentoCard } from './BentoCard';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ICON_MAP = {
  network: Network,
  cpu: Cpu,
  heartPulse: HeartPulse,
  mapPin: MapPin,
  bot: Bot,
};

export function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  return (
    <section id="projects" aria-label="Featured Systems and Projects" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {PROJECTS.map((project, index) => {
        const Icon = ICON_MAP[project.icon];
        const isCyan = project.accent === 'cyan';
        return (
          <BentoCard
            key={project.id}
            asButton
            accent={project.accent}
            delay={0.16 + index * 0.04}
            onClick={() => onSelectProject(project)}
            ariaLabel={`Open architecture details for ${project.title}`}
            className={`p-5 flex flex-col justify-between ${
              PROJECTS.length % 2 === 1 && index === PROJECTS.length - 1 ? 'sm:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-semibold text-slate-900 transition-colors group-hover:text-slate-950 sm:text-[15px] dark:text-zinc-100 dark:group-hover:text-white">
                  {project.title}
                </h2>
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isCyan
                      ? 'border-cyan-600/25 bg-cyan-500/10 text-cyan-700 group-hover:border-cyan-500/50 dark:border-cyan-500/25 dark:text-cyan-300 dark:group-hover:border-cyan-400/50'
                      : 'border-violet-600/25 bg-violet-500/10 text-violet-700 group-hover:border-violet-500/50 dark:border-violet-500/25 dark:text-violet-300 dark:group-hover:border-violet-400/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">{project.subtitle}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-900/[0.08] pt-3 dark:border-white/[0.06]">
              <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">{project.company}</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-700 opacity-90 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-cyan-300 dark:opacity-80">
                <span>Architecture</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </BentoCard>
        );
      })}
    </section>
  );
}
