import { useEffect, useRef } from 'react';

interface Beam {
  x: number;
  y: number;
  horizontal: boolean;
  speed: number;
  length: number;
  color: string;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let animationFrameId = 0;
    let isHidden = document.hidden;
    let isDark = document.documentElement.classList.contains('dark');
    let width = window.innerWidth;
    let height = window.innerHeight;
    const gridSize = 64;
    const mouse = { x: -1000, y: -1000 };

    const beams: Beam[] = [];
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initEntities = () => {
      beams.length = 0;
      particles.length = 0;

      const beamCount = width < 768 ? 5 : 10;
      for (let i = 0; i < beamCount; i++) {
        const horizontal = i % 2 === 0;
        const isCyan = i % 2 === 0;
        beams.push({
          x: horizontal
            ? Math.random() * width
            : Math.floor((Math.random() * width) / gridSize) * gridSize,
          y: horizontal
            ? Math.floor((Math.random() * height) / gridSize) * gridSize
            : Math.random() * height,
          horizontal,
          speed: (0.7 + Math.random() * 1.1) * (Math.random() > 0.5 ? 1 : -1),
          length: 90 + Math.random() * 120,
          color: isCyan ? '6, 182, 212' : '139, 92, 246',
          alpha: 0.28 + Math.random() * 0.25,
        });
      }

      const particleCount = width < 768 ? 18 : 34;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          size: 1 + Math.random() * 1.4,
          alpha: 0.14 + Math.random() * 0.22,
          color: i % 3 === 0 ? '139, 92, 246' : '6, 182, 212',
        });
      }
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.032)' : 'rgba(15, 23, 42, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    const render = () => {
      if (isHidden || prefersReducedMotion) return;

      drawStaticGrid();

      // Soft mouse radial glow on grid
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
        grad.addColorStop(0, isDark ? 'rgba(6, 182, 212, 0.07)' : 'rgba(6, 182, 212, 0.12)');
        grad.addColorStop(0.5, isDark ? 'rgba(139, 92, 246, 0.03)' : 'rgba(139, 92, 246, 0.06)');
        grad.addColorStop(1, isDark ? 'rgba(9, 9, 11, 0)' : 'rgba(248, 250, 252, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Traveling light beams along grid lines
      for (const b of beams) {
        if (b.horizontal) {
          b.x += b.speed;
          if (b.speed > 0 && b.x - b.length > width) {
            b.x = -b.length;
            b.y = Math.floor((Math.random() * height) / gridSize) * gridSize;
          } else if (b.speed < 0 && b.x + b.length < 0) {
            b.x = width + b.length;
            b.y = Math.floor((Math.random() * height) / gridSize) * gridSize;
          }
          const grad = ctx.createLinearGradient(
            b.x,
            b.y,
            b.x - Math.sign(b.speed) * b.length,
            b.y,
          );
          grad.addColorStop(0, `rgba(${b.color}, ${b.alpha})`);
          grad.addColorStop(1, `rgba(${b.color}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y + 0.5);
          ctx.lineTo(b.x - Math.sign(b.speed) * b.length, b.y + 0.5);
          ctx.stroke();
        } else {
          b.y += b.speed;
          if (b.speed > 0 && b.y - b.length > height) {
            b.y = -b.length;
            b.x = Math.floor((Math.random() * width) / gridSize) * gridSize;
          } else if (b.speed < 0 && b.y + b.length < 0) {
            b.y = height + b.length;
            b.x = Math.floor((Math.random() * width) / gridSize) * gridSize;
          }
          const grad = ctx.createLinearGradient(
            b.x,
            b.y,
            b.x,
            b.y - Math.sign(b.speed) * b.length,
          );
          grad.addColorStop(0, `rgba(${b.color}, ${b.alpha})`);
          grad.addColorStop(1, `rgba(${b.color}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(b.x + 0.5, b.y);
          ctx.lineTo(b.x + 0.5, b.y - Math.sign(b.speed) * b.length);
          ctx.stroke();
        }
      }

      // Faint drifting particles with soft mouse repulsion
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18000 && distSq > 1) {
          const force = (18000 - distSq) / 18000;
          p.x += (dx / Math.sqrt(distSq)) * force * 0.7;
          p.y += (dy / Math.sqrt(distSq)) * force * 0.7;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !prefersReducedMotion) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        cancelAnimationFrame(animationFrameId);
        drawStaticGrid();
      } else if (!isHidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReducedMotion) drawStaticGrid();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
      initEntities();
      if (prefersReducedMotion) drawStaticGrid();
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReducedMotion) drawStaticGrid();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    initEntities();

    if (prefersReducedMotion) {
      drawStaticGrid();
    } else if (!isHidden) {
      animationFrameId = requestAnimationFrame(render);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      themeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Ambient corner glows */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-violet-500/15 dark:bg-violet-500/10 blur-[120px]" />
    </div>
  );
}
