import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Sparkles, User } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealOnScroll } from '../common/RevealOnScroll';

const AMBIENT_SPARKS = [
  { id: 1, left: '12%', bottom: '18%', delay: 0, duration: 3.6, size: 5 },
  { id: 2, left: '84%', bottom: '24%', delay: 0.9, duration: 4.1, size: 4 },
  { id: 3, left: '22%', bottom: '76%', delay: 1.4, duration: 3.8, size: 4 },
  { id: 4, left: '78%', bottom: '72%', delay: 0.4, duration: 4.4, size: 5 },
  { id: 5, left: '50%', bottom: '10%', delay: 1.8, duration: 3.5, size: 4 },
  { id: 6, left: '8%', bottom: '50%', delay: 2.2, duration: 4.0, size: 3 },
];

export function About() {
  const [imgFailed, setImgFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const reducedMotion = useReducedMotion();
  const frameRef = useRef(null);

  // Interactive 3D tilt & dynamic spotlight glare
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const glareX = useTransform(smoothX, [0, 1], ['15%', '85%']);
  const glareY = useTransform(smoothY, [0, 1], ['15%', '85%']);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.22), transparent 55%)`;

  const handleMouseMove = (e) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            01 / Introduction
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {portfolioData.about.heading}
          </h2>
          <p className="mt-2 text-base text-muted">{portfolioData.about.subheading}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-sm py-3">
              {/* Breathing ambient aura blobs behind portrait */}
              {!reducedMotion && (
                <>
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.09, 1], opacity: [0.35, 0.62, 0.35] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-4 rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, var(--accent-primary), transparent 62%), radial-gradient(circle at 75% 75%, var(--accent-secondary), transparent 60%)',
                    }}
                  />
                  {/* Subtle rotating orbital ring */}
                  <div
                    aria-hidden="true"
                    className="animate-portrait-orbit pointer-events-none absolute inset-2 rounded-[2.2rem] border border-dashed border-accent/30"
                  />
                </>
              )}

              {/* Floating levitating + 3D spring tilt portrait frame */}
              <motion.div
                ref={frameRef}
                onMouseEnter={() => setIsHovered(true)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => setBurstCount((c) => c + 1)}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                style={
                  reducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformPerspective: 1100,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="relative cursor-pointer select-none rounded-[calc(var(--radius-card)+2px)] p-[2.5px] shadow-glow"
              >
                {/* Rotating conic-gradient glowing border */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 overflow-hidden rounded-[calc(var(--radius-card)+2px)]`}
                >
                  <div
                    className={`absolute -inset-[60%] ${reducedMotion ? '' : 'animate-portrait-spin'}`}
                    style={{
                      background:
                        'conic-gradient(from 0deg, var(--accent-primary), var(--accent-secondary), transparent 35%, var(--accent-primary) 70%, transparent 90%, var(--accent-primary))',
                    }}
                  />
                </div>

                {/* Inner card surface */}
                <div className="theme-card relative overflow-hidden p-2.5 sm:p-3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.35rem)] bg-elevated">
                    {!imgFailed ? (
                      <>
                        <motion.img
                          src={portfolioData.personal.photo}
                          alt={`${portfolioData.personal.name} portrait`}
                          loading="lazy"
                          onError={() => setImgFailed(true)}
                          animate={
                            reducedMotion
                              ? undefined
                              : {
                                  scale: isHovered ? 1.05 : 1.0,
                                }
                          }
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className="h-full w-full object-cover object-top"
                        />

                        {/* Studio rim vignette */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[calc(var(--radius-card)-0.35rem)] ring-1 ring-inset ring-white/15"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 35%, transparent 56%, rgba(7, 11, 22, 0.36) 100%)',
                          }}
                        />

                        {/* Dynamic pointer-tracking spotlight glare */}
                        {!reducedMotion && (
                          <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                            style={{
                              background: glareBackground,
                              opacity: isHovered ? 1 : 0.35,
                            }}
                          />
                        )}

                        {/* Periodic diagonal light-shine sweep */}
                        {!reducedMotion && (
                          <div
                            aria-hidden="true"
                            className="animate-portrait-shine pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          />
                        )}

                        {/* Interactive click/tap pulse ring */}
                        {!reducedMotion && burstCount > 0 && (
                          <motion.div
                            key={burstCount}
                            aria-hidden="true"
                            initial={{ opacity: 0.85, scale: 0.65 }}
                            animate={{ opacity: 0, scale: 1.35 }}
                            transition={{ duration: 0.65, ease: 'easeOut' }}
                            className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-accent"
                          />
                        )}

                        {/* Floating ambient micro-sparks */}
                        {!reducedMotion &&
                          AMBIENT_SPARKS.map((spark) => (
                            <motion.span
                              key={spark.id}
                              aria-hidden="true"
                              animate={{
                                y: [0, -18, 0],
                                opacity: [0.15, 0.85, 0.15],
                                scale: [0.8, 1.25, 0.8],
                              }}
                              transition={{
                                duration: spark.duration,
                                delay: spark.delay,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                              className="pointer-events-none absolute rounded-full bg-accent shadow-glow"
                              style={{
                                left: spark.left,
                                bottom: spark.bottom,
                                width: spark.size,
                                height: spark.size,
                              }}
                            />
                          ))}

                        {/* Floating corner badges (kept off the face) */}
                        <motion.div
                          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
                          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md shadow-md"
                        >
                          <Sparkles className="h-3 w-3 text-accent" />
                          <span>AI &amp; ML</span>
                        </motion.div>

                        <motion.div
                          animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
                          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md shadow-md"
                        >
                          <Code2 className="h-3 w-3 text-accent2" />
                          <span>Web &amp; UI</span>
                        </motion.div>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-accent">
                          <User className="h-10 w-10" />
                        </div>
                        <p className="font-display text-base font-bold text-ink">
                          {portfolioData.personal.name}
                        </p>
                        <p className="text-xs text-muted">
                          Photo placeholder — add <code className="font-mono">public/photo.jpg</code>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7 space-y-5">
            {portfolioData.about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-ink/90 sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {portfolioData.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="theme-card p-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-sm font-bold text-ink">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
