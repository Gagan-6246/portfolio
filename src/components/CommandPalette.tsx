import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onOpenContact: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: 'Navigate' | 'Actions';
  icon: 'arrow' | 'copy' | 'external' | 'download';
  run: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onCopyEmail,
  onOpenContact,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-home',
        label: 'Jump to Home & Metrics',
        hint: '#home',
        group: 'Navigate',
        icon: 'arrow',
        run: () => {
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience',
        hint: '#experience',
        group: 'Navigate',
        icon: 'arrow',
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-projects',
        label: 'Jump to Featured Projects',
        hint: '#projects',
        group: 'Navigate',
        icon: 'arrow',
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-stack',
        label: 'Jump to Technical Stack',
        hint: '#stack',
        group: 'Navigate',
        icon: 'arrow',
        run: () => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'act-contact',
        label: 'Open Contact / Hire Me Modal',
        hint: 'Contact',
        group: 'Actions',
        icon: 'arrow',
        run: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: 'act-copy-email',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        group: 'Actions',
        icon: 'copy',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        group: 'Actions',
        icon: 'external',
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume PDF',
        hint: 'PDF',
        group: 'Actions',
        icon: 'download',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Gagan_KC_Resume.pdf';
          a.click();
          onClose();
        },
      },
    ],
    [onClose, onCopyEmail, onOpenContact],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  const renderIcon = (icon: CommandAction['icon']) => {
    switch (icon) {
      case 'copy':
        return <Copy className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />;
      case 'external':
        return <ExternalLink className="h-4 w-4 text-violet-600 dark:text-violet-400" />;
      case 'download':
        return <Download className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <ArrowRight className="h-4 w-4 text-slate-400 dark:text-zinc-400" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-900/12 bg-white shadow-2xl dark:border-white/12 dark:bg-[#111115]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-slate-900/[0.08] px-4 py-3.5 dark:border-white/[0.08]">
              <Search className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-900/[0.06] hover:text-slate-800 dark:text-zinc-500 dark:hover:bg-white/[0.06] dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-slate-500 dark:text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {filtered.map((action, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={action.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={action.run}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isSelected
                              ? 'bg-cyan-500/15 text-slate-950 dark:text-white'
                              : 'text-slate-700 hover:bg-slate-900/[0.05] dark:text-zinc-300 dark:hover:bg-white/[0.05]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {renderIcon(action.icon)}
                            <span>{action.label}</span>
                          </span>
                          <span className="rounded border border-slate-900/10 bg-slate-900/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                            {action.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-slate-900/[0.06] bg-slate-50 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-white/[0.06] dark:bg-zinc-950/60 dark:text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                Command Center
              </span>
              <span>↑↓ navigate • ↵ select • esc close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
