import { ArrowDown, ArrowUpRight, ExternalLink, Layers, Mail, Phone, Server, Smartphone, Code2, Terminal, Flame, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { BentoCard } from './BentoCard';
import { LIVE_SITES, PROFILE } from '../data/portfolioData';

interface HeroAndMetricsProps {
  onHireClick: () => void;
}

const CORE_STACK_PILLS = [
  {
    label: 'Vue',
    icon: Layers,
    color:
      'text-emerald-700 border-emerald-600/25 bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/25',
  },
  {
    label: 'React',
    icon: Code2,
    color:
      'text-cyan-700 border-cyan-600/25 bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/25',
  },
  {
    label: 'Angular',
    icon: Shield,
    color:
      'text-rose-700 border-rose-600/25 bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/25',
  },
  {
    label: 'Node',
    icon: Server,
    color:
      'text-lime-700 border-lime-600/25 bg-lime-500/10 dark:text-lime-400 dark:border-lime-500/25',
  },
  {
    label: 'Python',
    icon: Terminal,
    color:
      'text-amber-700 border-amber-600/25 bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/25',
  },
  {
    label: 'Flask',
    icon: Flame,
    color:
      'text-violet-700 border-violet-600/25 bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/25',
  },
  {
    label: 'Flutter',
    icon: Smartphone,
    color:
      'text-sky-700 border-sky-600/25 bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/25',
  },
];

export function HeroCard({ onHireClick }: HeroAndMetricsProps) {
  return (
    <BentoCard className="p-6 sm:p-8 flex flex-col justify-between" accent="cyan" delay={0.04}>
        <div>
          <h1 className="bg-gradient-to-r from-cyan-600 via-sky-600 to-violet-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl dark:from-cyan-300 dark:via-sky-200 dark:to-violet-300">
            {PROFILE.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <p className="text-base font-semibold text-slate-900 sm:text-lg dark:text-zinc-100">{PROFILE.role}</p>
            <span className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-300">
              {PROFILE.badge}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <Phone className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
              <span>{PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-zinc-400">
            {PROFILE.pitch}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onHireClick}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:from-cyan-400 dark:to-violet-500 dark:text-zinc-950"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-900/12 bg-slate-900/[0.04] px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-cyan-500/40 hover:bg-slate-900/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            <span>Explore Work</span>
            <ArrowDown className="h-4 w-4 text-slate-500 dark:text-zinc-400" />
          </a>
        </div>
      </BentoCard>
  );
}

export function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Metric 1: 4.5+ Years */}
        <BentoCard className="p-5 flex flex-col justify-between" accent="violet" delay={0.08}>
          <div>
            <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">~5 Years</div>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">Full-Stack Experience</p>
          </div>

          {/* Animated Wave SVG */}
          <div className="mt-4 overflow-hidden rounded-lg border border-slate-900/[0.06] bg-slate-100/80 p-2 dark:border-white/[0.05] dark:bg-zinc-950/60">
            <svg viewBox="0 0 240 52" className="h-12 w-full" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0 32 Q 30 10, 60 28 T 120 24 T 180 30 T 240 20"
                stroke="url(#waveGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.2, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              />
              <motion.path
                d="M0 38 Q 40 20, 80 34 T 160 30 T 240 28"
                stroke="rgba(6, 182, 212, 0.3)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: 'easeOut' }}
              />
            </svg>
          </div>
        </BentoCard>

        {/* Metric 2: 700+ Live Sites */}
        <BentoCard className="p-5 flex flex-col justify-between" accent="cyan" delay={0.12}>
          <div>
            <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
              700+ Live Sites
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">1,200+ Clients • 50,000+ Customers</p>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {LIVE_SITES.map((site) => (
              <a
                key={site.label}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-cyan-600/25 bg-cyan-500/10 px-2 py-1 font-mono text-[11px] text-cyan-800 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/20 dark:border-cyan-500/20 dark:text-cyan-300 dark:hover:border-cyan-400/50 dark:hover:text-white"
              >
                <span>{site.label}</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            ))}
          </div>
        </BentoCard>

        {/* Metric 3: Core Cross-Platform Stack */}
        <BentoCard className="p-5 flex flex-col justify-between" accent="cyan" delay={0.16}>
          <div>
            <div className="font-mono text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-zinc-100">
              Vue • React • Angular • Node • Python • Flutter
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">Core Cross-Platform Stack</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CORE_STACK_PILLS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 ${item.color}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>
        </BentoCard>

        {/* Metric 4: 100 / 100 Core Web Vitals */}
        <BentoCard className="p-5 flex flex-col justify-between" accent="violet" delay={0.2}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                100 / 100
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">Performance &amp; Core Web Vitals</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              Lighthouse Optimal
            </span>
            <div className="relative h-14 w-14 shrink-0" aria-label="100 out of 100 Performance Gauge">
              <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  className="stroke-slate-900/10 dark:stroke-white/[0.08]"
                  strokeWidth="5"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="25"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="157.08"
                  initial={{ strokeDashoffset: 157.08 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                100
              </span>
            </div>
          </div>
        </BentoCard>
      </div>
  );
}
