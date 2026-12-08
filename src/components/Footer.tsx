import { Mail, Phone, ExternalLink, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export function Footer({ onOpenCommandPalette }: FooterProps) {
  return (
    <footer
      id="contact"
      className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101014]/90 px-5 py-4 backdrop-blur-md"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex touch-manipulation flex-wrap items-center gap-2 rounded-lg px-2 py-2 -mx-2 text-left text-xs text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <Terminal className="h-3.5 w-3.5 text-cyan-400" />
          <span>Press</span>
          <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
            Ctrl + K
          </kbd>
          <span>/</span>
          <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
            Cmd + K
          </kbd>
          <span>to launch command center</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-cyan-300"
          >
            <Phone className="h-3.5 w-3.5 text-violet-400" />
            <span>{PROFILE.phone}</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5 text-cyan-400" />
            <span>{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono transition-colors hover:text-cyan-300"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
