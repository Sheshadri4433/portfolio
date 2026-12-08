import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { NatureBackdrop } from './NatureBackdrop';
import { SunsetAlmondBackdrop } from './SunsetAlmondBackdrop';

function StarfieldCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    let scrollY = window.scrollY;

    const stars = Array.from({ length: 140 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 3) * 0.65 + 0.6,
      depth: (i % 3) * 0.25 + 0.15,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (!reducedMotion) {
          s.twinkle += 0.025;
        }
        const alpha = 0.45 + 0.45 * Math.sin(s.twinkle);
        const yPos = ((s.y - scrollY * s.depth * 0.35) % height + height) % height;
        ctx.beginPath();
        ctx.arc(s.x, yPos, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 226, 255, ${alpha.toFixed(2)})`;
        ctx.fill();
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export function ThemeBackground() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const parallaxRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const onScroll = () => {
      if (!parallaxRef.current) return;
      const offset = Math.min(window.scrollY * 0.14, 180);
      parallaxRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-500"
    >
      {theme === 'minimal-light' && (
        <div
          ref={parallaxRef}
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px), radial-gradient(circle at 80% 10%, rgba(37, 99, 235, 0.09), transparent 45%)',
            backgroundSize: '26px 26px, 100% 100%',
          }}
        />
      )}

      {theme === 'midnight-dark' && (
        <div ref={parallaxRef} className="absolute -inset-24">
          <div
            className="absolute -top-24 left-1/4 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #38BDF8, transparent 70%)' }}
          />
          <div
            className="absolute top-1/2 right-1/6 h-[30rem] w-[30rem] rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #818CF8, transparent 70%)' }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>
      )}

      {theme === 'cyberpunk-neon' && (
        <div ref={parallaxRef} className="absolute inset-0">
          <div
            className="absolute top-0 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,42,133,0.7) 0%, rgba(0,240,255,0.35) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0,240,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,42,133,0.12) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)',
            }}
          />
        </div>
      )}

      {theme === 'anime-sunset' && (
        <SunsetAlmondBackdrop parallaxRef={parallaxRef} reducedMotion={reducedMotion} />
      )}

      {theme === 'space-galaxy' && (
        <div className="absolute inset-0">
          <div
            ref={parallaxRef}
            className="absolute inset-0 opacity-45"
            style={{
              background:
                'radial-gradient(circle at 20% 25%, rgba(167,139,250,0.28), transparent 45%), radial-gradient(circle at 80% 70%, rgba(45,212,191,0.2), transparent 48%)',
            }}
          />
          <StarfieldCanvas reducedMotion={reducedMotion} />
        </div>
      )}

      {theme === 'nature' && (
        <NatureBackdrop parallaxRef={parallaxRef} reducedMotion={reducedMotion} />
      )}
    </div>
  );
}
