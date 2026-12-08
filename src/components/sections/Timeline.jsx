import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealOnScroll } from '../common/RevealOnScroll';

gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="timeline" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            04 / Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Education &amp; Experience
          </h2>
          <p className="mt-2 text-base text-muted">
            Academic path and hands-on engineering journey.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-10">
          {/* Background track + animated GSAP progress line */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-[2px] bg-borderc sm:left-4"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent to-accent2 sm:left-4"
          />

          <div className="space-y-8">
            {portfolioData.timeline.map((item, idx) => {
              const isEducation = item.type === 'education';
              const Icon = isEducation ? GraduationCap : Briefcase;
              return (
                <RevealOnScroll key={item.id} delay={idx * 0.1}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.15rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-accent bg-surface text-accent shadow-glow sm:-left-[2.5rem]"
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="theme-card p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent">
                          {isEducation ? 'Education' : 'Experience'}
                        </span>
                        <span className="font-mono text-xs text-muted">{item.period}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent2">
                        {item.organization}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                        {item.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
