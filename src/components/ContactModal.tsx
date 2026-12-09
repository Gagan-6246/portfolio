import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  copied: boolean;
}

export function ContactModal({ isOpen, onClose, onCopyEmail, copied }: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-slate-900/12 bg-white p-6 shadow-2xl dark:border-white/12 dark:bg-[#111115]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">Open to Senior Roles</span>
                <h2 id="contact-modal-title" className="mt-1 text-xl font-bold text-slate-900 dark:text-zinc-100">
                  Connect with {PROFILE.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="rounded-lg border border-slate-900/10 bg-slate-900/[0.04] p-1.5 text-slate-500 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Reach out directly for Senior Software Engineer / Full Stack opportunities in Bengaluru or remote.
            </p>

            <div className="mt-5 space-y-3">
              {/* Email row with Copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-800 hover:text-cyan-700 dark:text-zinc-200 dark:hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-600/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-800 transition-colors hover:bg-cyan-500/20 dark:border-cyan-500/30 dark:text-cyan-200"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-2.5 text-sm text-slate-800 transition-colors hover:border-violet-500/40 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-violet-400/40 dark:hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.phone}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">Call</span>
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-2.5 text-sm text-slate-800 transition-colors hover:border-cyan-500/40 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <ExternalLink className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span className="font-mono text-xs sm:text-sm">linkedin.com/in/gagan-kc</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">Profile</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
