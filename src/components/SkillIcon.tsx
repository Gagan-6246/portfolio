import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileText,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Mail,
  Network,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
  className?: string;
}

export function SkillIcon({ name, className = 'h-4 w-4' }: SkillIconProps) {
  switch (name) {
    case 'Vue.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#41B883" d="M2 3h4l6 10.5L18 3h4L12 20.5 2 3z" />
          <path fill="#35495E" d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.5L6 3z" />
        </svg>
      );

    case 'Nuxt.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#00DC82" d="M9.5 4L2 18h7.5l3.75-6.5L9.5 4z" />
          <path fill="#00C16A" d="M14.5 7L9 18h13l-7.5-11z" />
        </svg>
      );

    case 'Vuetify':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1867C0" d="M3 4h6l3 7 3-7h6L12 21 3 4z" />
          <path fill="#5CBBF6" d="M8.5 4h7L12 12 8.5 4z" />
        </svg>
      );

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'Redux.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#764ABC"
            strokeWidth="1.8"
            strokeLinecap="round"
            d="M15.5 16.5c2.2-1.3 3.5-3.8 3.2-6.4-.3-2.7-2.2-4.8-4.7-5.5M8.2 7.5C6.2 9 5.1 11.5 5.5 14c.4 2.6 2.3 4.7 4.8 5.4M8.5 17.5c2.3 1.4 5.2 1.3 7.4-.2 2.2-1.6 3.3-4.3 2.7-7"
          />
          <circle cx="15" cy="6.2" r="1.6" fill="#764ABC" />
          <circle cx="6.5" cy="14.2" r="1.6" fill="#764ABC" />
          <circle cx="15.5" cy="17.2" r="1.6" fill="#764ABC" />
        </svg>
      );

    case 'Angular':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#DD0031" d="M12 2L3 5.2l1.4 11.9L12 22l7.6-4.9L21 5.2 12 2z" />
          <path fill="#C3002F" d="M12 2v20l7.6-4.9L21 5.2 12 2z" />
          <path fill="#FFF" d="M12 5.3L7.2 16h1.8l1-2.3h4l1 2.3h1.8L12 5.3zm1.3 6.8h-2.6L12 9l1.3 3.1z" />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M6.5 11.2h5.2v1.6H10v6.7H8.2v-6.7H6.5v-1.6zm6.5 4.4c0-1.6 1.2-2.6 3-2.6 1.2 0 2.1.4 2.7 1.1l-1.1 1.2c-.4-.4-.9-.7-1.5-.7-.7 0-1.2.3-1.2.8 0 .5.4.7 1.4 1 1.5.4 2.5 1 2.5 2.4 0 1.6-1.3 2.6-3.2 2.6-1.3 0-2.4-.5-3-1.3l1.1-1.2c.5.6 1.1.9 1.9.9.8 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.5-1.1-1.4-.4-2.4-1-2.4-2.3z"
          />
        </svg>
      );

    case 'JavaScript (ES6+)':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M11.3 16.8c0 1.8-1 2.8-2.7 2.8-1.2 0-2.1-.6-2.5-1.5l1.5-.9c.3.5.6.8 1 .8.5 0 .8-.2.8-1v-5.6h1.9v5.4zm2.2.7c.5.8 1.2 1.2 2.2 1.2.9 0 1.4-.4 1.4-.9 0-.6-.5-.9-1.5-1.3l-.6-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.9 1.5l-1.5 1c-.3-.6-.7-.8-1.3-.8-.6 0-1 .3-1 .8 0 .6.4.8 1.4 1.2l.6.3c1.8.7 2.8 1.5 2.8 3.1 0 1.8-1.4 2.8-3.3 2.8-1.8 0-3-.8-3.6-2l1.1-1.1z"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFF"
            d="M12 10.5H8.8l-.2-2.2H12V6.1H6.3l.6 6.6H12v-2.2zm0 5.7l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3zm0-5.7v2.2h2.9l-.3 2.8-2.6.7v2.3l4.6-1.3.6-6.7H12zm0-4.4v2.2h5.4l.2-2.2H12z"
          />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFF"
            d="M12 10.5H8.6l-.2-2.2H12V6.1H6.3l.6 6.6H12v-2.2zm0 5.7l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3zm0-5.7v2.2h2.9l-.3 2.8-2.6.7v2.3l4.6-1.3.6-6.7H12zm0-4.4v2.2h5.4l.2-2.2H12z"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 5.5c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.9 15 5.5 12 5.5zM6 12.7c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.5-2.6-5.5-2.6z"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.7H5.7s-3.2-.4-3.2 4.4 2.8 4.6 2.8 4.6h1.7v-2.2s-.1-2.8 2.8-2.8h4.4s2.5 0 2.5-2.4V4.9s.4-2.4-4.8-2.4zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.7h6.3s3.2.4 3.2-4.4-2.8-4.6-2.8-4.6H17v2.2s.1 2.8-2.8 2.8H9.8s-2.5 0-2.5 2.4v4.1s-.4 2.3 4.8 2.3zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
          />
        </svg>
      );

    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#47C5FB" d="M13.8 2L4.5 11.3l2.9 2.9L19.6 2h-5.8z" />
          <path fill="#47C5FB" d="M13.8 11.2l-4.9 4.9 2.9 2.9 7.8-7.8h-5.8z" />
          <path fill="#00569E" d="M11.8 19l2 2h5.8l-4.9-4.9-2.9 2.9z" />
        </svg>
      );

    case 'Dart':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#0175C2" d="M5 7.5L13.5 3 21 10.5V18l-3 3H8.5L3 15.5V9.5L5 7.5z" />
          <path fill="#13B9FD" d="M5 7.5L13.5 3l3.5 3.5-9.5 9.5L3 11.5l2-4z" />
          <path fill="#004D80" d="M8.5 21L18 21l3-3-7.5-7.5-5 10.5z" />
        </svg>
      );

    case 'Android SDK':
    case 'Android Development':
    case 'Android Studio':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3DDC84"
            d="M16.6 8.3l1.3-2.2a.4.4 0 00-.7-.4l-1.3 2.2a7.2 7.2 0 00-7.8 0L6.8 5.7a.4.4 0 00-.7.4l1.3 2.2A6.9 6.9 0 004 14h16a6.9 6.9 0 00-3.4-5.7zM9 12a.8.8 0 110-1.6A.8.8 0 019 12zm6 0a.8.8 0 110-1.6.8.8 0 010 1.6zM4.5 15.2H19.5V19a2 2 0 01-2 2h-11a2 2 0 01-2-2v-3.8z"
          />
        </svg>
      );

    case 'iOS Development':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.5 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.6.8-3.3 2-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2 2.5 2 1 0 1.4-.6 2.6-.6 1.2 0 1.6.6 2.6.6 1.1 0 1.8-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-1.9-.7-1.9-3zm-2-6.1c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5 1 .1 1.9-.5 2.5-1.2z"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#539E43" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" />
          <path fill="#FFF" d="M12 5.2L6.2 8.5v6.8L12 18.6l5.8-3.3V8.5L12 5.2zm0 2.2l3.8 2.2v4.6L12 16.4l-3.8-2.2V9.6L12 7.4z" />
        </svg>
      );

    case 'Express.js':
      return <Server className={`${className} text-slate-600 dark:text-zinc-300`} />;

    case 'Stripe (Apple Pay, Google Pay)':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#635BFF" />
          <path
            fill="#FFF"
            d="M11.6 9.9c0-.6.5-.9 1.4-.9 1.2 0 2.7.4 3.9 1v-3c-1.3-.5-2.6-.7-3.9-.7-3.1 0-5.2 1.6-5.2 4.3 0 4.2 5.8 3.5 5.8 5.3 0 .7-.6 1-1.5 1-1.3 0-3-.5-4.4-1.3v3.1c1.5.6 3 .9 4.4.9 3.2 0 5.4-1.5 5.4-4.3 0-4.5-5.9-3.7-5.9-5.4z"
          />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#00758F"
            d="M4 17c2-4.5 5.5-8.5 10.5-10 1.8-.5 3.5-.2 4.5.8-.9 0-1.9.4-2.6 1.1 1.3.4 2.3 1.4 2.6 2.7-.8-.6-1.9-.8-2.9-.5-2.6.8-4.5 3.1-5.6 5.9H4z"
          />
          <circle cx="14.5" cy="9.2" r="0.9" fill="#F29111" />
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#336791"
            d="M12 3C8.5 3 5.5 5.3 5.5 8.5c0 2.3 1.2 4.1 2.7 5.2v4.8c0 1.4 1.1 2.5 2.5 2.5h2.6c1.4 0 2.5-1.1 2.5-2.5v-4.8c1.5-1.1 2.7-2.9 2.7-5.2C18.5 5.3 15.5 3 12 3z"
          />
          <circle cx="9.8" cy="8.5" r="1" fill="#FFF" />
          <circle cx="14.2" cy="8.5" r="1" fill="#FFF" />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#47A248" d="M12 2s5.5 5.2 5.5 11.2c0 3.7-2.2 6.6-5.5 8.8-3.3-2.2-5.5-5.1-5.5-8.8C6.5 7.2 12 2 12 2z" />
          <path fill="#B8E986" d="M12 2v20c3.3-2.2 5.5-5.1 5.5-8.8C17.5 7.2 12 2 12 2z" opacity="0.35" />
          <path stroke="#FFF" strokeWidth="1.2" d="M12 6v14" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#DC382D" d="M12 3l9 4.2-9 4.2-9-4.2L12 3z" />
          <path fill="#A41E11" d="M3 11.2l9 4.2 9-4.2v2.4l-9 4.2-9-4.2v-2.4z" />
          <path fill="#DC382D" d="M3 15.4l9 4.2 9-4.2v2.4L12 22l-9-4.2v-2.4z" />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#2496ED"
            d="M13 6h2.5v2.3H13V6zm-3 0h2.5v2.3H10V6zm-3 0h2.5v2.3H7V6zm3 3h2.5v2.3H10V9zm-3 0h2.5v2.3H7V9zm-3 0h2.5v2.3H4V9zm9 0h2.5v2.3H13V9zm7.8 2.6c-.5-.3-1.4-.4-2.1-.2-.2-1.2-1-2.1-1.9-2.6l-.4-.2-.3.4c-.4.6-.5 1.5-.3 2.3.2.6.5 1.1 1 1.4H3.2c-.3 1.9.3 3.9 1.6 5.3 1.3 1.4 3.2 2.2 5.7 2.2 4.9 0 8.8-2.3 10.5-6.7.8 0 2.3 0 3.1-1.3l.2-.3-.5-.3z"
          />
        </svg>
      );

    case 'AWS (S3, Lambda, EC2, CloudFront)':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FF9900"
            d="M4.5 15.8c4.2 3 10.4 3 14.8-.2.4-.3.8.2.4.6-4.7 3.8-11.5 3.9-15.8.3-.4-.3.1-.9.6-.7z"
          />
          <path fill="#FF9900" d="M18.6 14.8c.9-.1 1.9-.2 2.3.3.3.4-.1 1.6-.6 2.3-.2.3-.5.2-.4-.1.3-.7.5-1.5.3-1.8-.2-.3-1-.3-1.6-.2-.3 0-.4-.4 0-.5z" />
          <path fill="currentColor" d="M7.5 7.5L5.8 13h1.4l.4-1.3h2l.4 1.3h1.5L9.7 7.5H7.5zm.4 3.1l.7-2 .7 2H7.9zm4.8-3.1l1.2 5.5h1.4l.9-3.6.9 3.6h1.4l1.2-5.5h-1.4l-.6 3.5-.9-3.5h-1.3l-.9 3.5-.6-3.5h-1.3z" />
        </svg>
      );

    case 'GitHub Actions (CI/CD)':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z"
          />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 00-1.8 0L9.3 4.4l2.2 2.2a1.6 1.6 0 012 2l2.1 2.1a1.6 1.6 0 11-.9.9l-2-2v5.2a1.6 1.6 0 11-1.3 0V9.5a1.6 1.6 0 01-.9-2.1L8.4 5.3 2.6 11.1a1.3 1.3 0 000 1.8l8.5 8.5a1.3 1.3 0 001.8 0l8.5-8.5a1.3 1.3 0 000-1.8z"
          />
        </svg>
      );

    case 'GitLab':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E24329" d="M12 21L8.5 10.5h7L12 21z" />
          <path fill="#FC6D26" d="M12 21l-3.5-10.5H3.5L12 21zM12 21l3.5-10.5h5L12 21z" />
          <path fill="#FCA326" d="M3.5 10.5L2 14.8c-.1.4 0 .9.4 1.2L12 21 3.5 10.5zm17 0L22 14.8c.1.4 0 .9-.4 1.2L12 21l8.5-10.5z" />
          <path fill="#E24329" d="M3.5 10.5h5L6.4 4c-.1-.3-.6-.3-.7 0l-2.2 6.5zm17 0h-5L17.6 4c.1-.3.6-.3.7 0l2.2 6.5z" />
        </svg>
      );

    case 'Linux (Ubuntu)':
      return <Terminal className={`${className} text-orange-500`} />;

    case 'Grafana':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#F46800" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="3.5" fill="#F46800" />
        </svg>
      );

    case 'New Relic':
      return <Gauge className={`${className} text-emerald-500`} />;

    case 'GA4':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="14" width="4" height="6" rx="1.5" fill="#F9AB00" />
          <rect x="10" y="9" width="4" height="11" rx="1.5" fill="#F9AB00" />
          <rect x="16" y="4" width="4" height="16" rx="1.5" fill="#E37400" />
        </svg>
      );

    case 'Cloudinary':
      return <Cloud className={`${className} text-sky-500`} />;

    case 'Jira':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#2684FF" d="M11.5 3L3 11.5l3.5 3.5L15 6.5 11.5 3z" />
          <path fill="#0052CC" d="M12.5 21L21 12.5 17.5 9 9 17.5 12.5 21z" />
        </svg>
      );

    case 'Confluence':
      return <FileText className={`${className} text-blue-500`} />;

    case 'Chroma DB (Vector DB)':
      return <Database className={`${className} text-amber-500`} />;

    case 'RAG Pipelines':
    case 'Multi-Agent Workflows':
      return <Workflow className={`${className} text-violet-500`} />;

    case 'LLMs':
    case 'AI-Assisted Engineering (GitHub Copilot, Claude / Anthropic, LLM APIs)':
      return <Sparkles className={`${className} text-cyan-500`} />;

    case 'AI Chatbots (Rental Conversion)':
      return <Bot className={`${className} text-cyan-500`} />;

    case 'Custom MCP Servers':
      return <Cpu className={`${className} text-violet-500`} />;

    case 'RESTful APIs':
    case 'Microservices':
      return <Network className={`${className} text-cyan-500`} />;

    case 'SQL':
    case 'Schema Design & Query Optimization':
      return <Database className={`${className} text-indigo-500`} />;

    case 'SPA/SSR Architecture':
    case 'System Design':
      return <Layers className={`${className} text-cyan-500`} />;

    case 'Core Web Vitals':
    case 'Lazy Loading & Priority Fetch':
      return <Zap className={`${className} text-emerald-500`} />;

    case 'Technical SEO (Schema Markup, Sitemaps, Meta Optimization)':
    case 'llms.txt & AI Search Optimization (GEO)':
      return <Search className={`${className} text-cyan-500`} />;

    case 'ADA & Regulatory Compliance':
    case 'ID Verification':
      return <ShieldCheck className={`${className} text-emerald-500`} />;

    case 'Email/SMS Services (Postmark, Twilio)':
      return <Mail className={`${className} text-sky-500`} />;

    case 'PandaDoc':
    case 'Carbone':
      return <FileCode2 className={`${className} text-violet-500`} />;

    case 'Cron Jobs & Caching':
    case 'Idempotency & Deduplication':
      return <RefreshCw className={`${className} text-cyan-500`} />;

    case 'Code Reviews':
      return <GitBranch className={`${className} text-violet-500`} />;

    case 'Agile/Scrum':
      return <Users className={`${className} text-cyan-500`} />;

    default:
      return name.toLowerCase().includes('mobile') ? (
        <Smartphone className={`${className} text-sky-500`} />
      ) : name.toLowerCase().includes('security') ? (
        <Lock className={`${className} text-emerald-500`} />
      ) : (
        <Code2 className={`${className} text-cyan-500`} />
      );
  }
}
