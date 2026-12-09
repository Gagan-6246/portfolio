import { ArrowUpRight, Download, Moon, Sun, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommandPalette, theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/[0.08] bg-white/80 backdrop-blur-xl transition-colors dark:border-white/[0.07] dark:bg-[#09090B]/80">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Left: Brand + Availability */}
        <a
          href="#home"
          className="group flex flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <span className="font-mono text-sm font-bold tracking-wider text-slate-900 transition-colors group-hover:text-cyan-600 dark:text-zinc-100 dark:group-hover:text-cyan-300">
            {PROFILE.name}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-zinc-400">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </span>
        </a>

        {/* Center: Anchor Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:bg-slate-900/[0.05] hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"
              >
                [{link.label}]
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Cmd+K + Resume + LinkedIn + Theme Switch */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette"
            className="inline-flex touch-manipulation items-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-cyan-500/40 hover:text-slate-900 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-cyan-500/40 dark:hover:text-zinc-200"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span className="hidden sm:inline">Ctrl+K / ⌘K</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download="Gagan_KC_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-all hover:border-cyan-500/40 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:hover:bg-zinc-800/90 dark:hover:text-white"
          >
            <span className="hidden xs:inline sm:inline">Resume PDF</span>
            <span className="sm:hidden">Resume</span>
            <Download className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-lg border border-cyan-600/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-800 transition-all hover:border-cyan-500/60 hover:bg-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:inline-flex dark:border-cyan-500/30 dark:text-cyan-200 dark:hover:border-cyan-400/60 dark:hover:text-white"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex touch-manipulation items-center justify-center rounded-lg border border-slate-900/10 bg-slate-900/[0.04] p-1.5 text-slate-700 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-violet-600" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
