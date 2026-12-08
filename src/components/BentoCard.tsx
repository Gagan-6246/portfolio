import { useRef, useState, type ReactNode, type MouseEvent, type TouchEvent } from 'react';
import { motion } from 'framer-motion';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'cyan' | 'violet';
  delay?: number;
  id?: string;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function BentoCard({
  children,
  className = '',
  accent = 'cyan',
  delay = 0,
  id,
  onClick,
  asButton = false,
  ariaLabel,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!cardRef.current || e.touches.length === 0) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
      opacity: 1,
    });
  };

  const glowColor =
    accent === 'cyan' ? 'rgba(6, 182, 212, 0.14)' : 'rgba(139, 92, 246, 0.15)';

  return (
    <motion.div
      ref={cardRef}
      id={id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      onClick={onClick}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        asButton && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`bento-card group relative overflow-hidden rounded-2xl transition-colors duration-300 ${
        asButton
          ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70'
          : ''
      } ${className}`}
    >
      {/* Radial hover spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, ${glowColor}, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
