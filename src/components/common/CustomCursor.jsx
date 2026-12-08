import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { drawThemeParticle, THEME_CURSOR_CONFIG } from './cursorEffects';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)');

    const updateState = () => {
      const active = finePointer.matches && !reducedMotion;
      setEnabled(active);
      document.documentElement.classList.toggle('has-custom-cursor', active);
    };

    updateState();
    finePointer.addEventListener('change', updateState);
    return () => {
      finePointer.removeEventListener('change', updateState);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let mouseX = -100;
    let mouseY = -100;
    let prevX = -100;
    let prevY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let isPointerInside = false;
    let isInteractiveHover = false;

    const particles = [];
    const MAX_PARTICLES = 160;

    const spawnParticle = (x, y, boost = 1, burst = false) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const config = THEME_CURSOR_CONFIG[themeRef.current] || THEME_CURSOR_CONFIG['midnight-dark'];
      const isFire = config.effect === 'fire';
      const isLeaves = config.effect === 'leaves';
      const isHearts = config.effect === 'hearts';

      const angle = burst
        ? Math.random() * Math.PI * 2
        : isFire || isHearts
          ? -Math.PI / 2 + (Math.random() - 0.5) * 1.4
          : Math.random() * Math.PI * 2;

      const speed = burst
        ? (1.5 + Math.random() * 2.8) * boost
        : (0.45 + Math.random() * 1.25) * boost;

      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed * (burst ? 1 : 0.7),
        vy:
          Math.sin(angle) * speed +
          (isFire ? -0.65 : isHearts ? -0.55 : isLeaves ? 0.55 : 0),
        size: (burst ? 5 : 6) + Math.random() * 5.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.08,
        color: config.colors[Math.floor(Math.random() * config.colors.length)],
        variant: Math.random() > 0.45,
        life: 0,
        maxLife: (burst ? 26 : 30) + Math.floor(Math.random() * 16),
        wobble: Math.random() * Math.PI * 2,
      });
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isPointerInside) {
        prevX = mouseX;
        prevY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
      }
      isPointerInside = true;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      isInteractiveHover = Boolean(
        target?.closest?.('a, button, input, textarea, select, [role="button"]')
      );
      setHovered(isInteractiveHover);

      const config = THEME_CURSOR_CONFIG[themeRef.current] || THEME_CURSOR_CONFIG['midnight-dark'];
      const spacing = config.effect === 'fire' ? 8 : 14;
      const dx = mouseX - prevX;
      const dy = mouseY - prevY;
      const dist = Math.hypot(dx, dy);
      const steps = Math.min(6, Math.max(1, Math.floor(dist / spacing)));

      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        spawnParticle(prevX + dx * t, prevY + dy * t, isInteractiveHover ? 1.15 : 1, false);
      }

      prevX = mouseX;
      prevY = mouseY;
    };

    const onDown = (e) => {
      setPressed(true);
      for (let i = 0; i < 12; i++) {
        spawnParticle(e.clientX, e.clientY, 1.35, true);
      }
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      isPointerInside = false;
      setVisible(false);
    };

    let idleCounter = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const config = THEME_CURSOR_CONFIG[themeRef.current] || THEME_CURSOR_CONFIG['midnight-dark'];

      // Gentle ambient flicker/sparkle while resting on the page
      if (isPointerInside) {
        idleCounter = (idleCounter + 1) % (config.effect === 'fire' ? 3 : 9);
        if (idleCounter === 0) {
          spawnParticle(mouseX, mouseY, 0.55, false);
        }
      }

      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      ctx.globalCompositeOperation = config.composite;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        p.wobble += 0.14;
        p.rotation += p.rotSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.4;
        p.y += p.vy;

        if (config.effect === 'fire') p.vy -= 0.035;
        if (config.effect === 'hearts') p.vy -= 0.02;
        if (config.effect === 'leaves') p.vy += 0.025;

        drawThemeParticle(ctx, p, config, progress);
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const config = THEME_CURSOR_CONFIG[theme] || THEME_CURSOR_CONFIG['midnight-dark'];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {visible && (
        <>
          <div ref={ringRef} className="fixed -top-4 -left-4 h-8 w-8">
            <div
              className={`h-full w-full rounded-full border transition-[transform,border-color,background-color] duration-150 ${
                pressed ? 'scale-75' : hovered ? 'scale-150' : 'scale-100'
              }`}
              style={{
                borderColor: config.ringBorder,
                backgroundColor: hovered || pressed ? config.hoverBg : 'transparent',
                boxShadow: `0 0 14px ${config.ringGlow}`,
              }}
            />
          </div>
          <div
            ref={dotRef}
            className="fixed -top-1.5 -left-1.5 h-3 w-3 rounded-full"
            style={{
              backgroundColor: config.coreColor,
              boxShadow: `0 0 12px ${config.coreColor}, 0 0 20px ${config.ringGlow}`,
            }}
          />
        </>
      )}
    </div>
  );
}
