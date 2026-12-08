import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTypewriter } from '../../hooks/useTypewriter';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const typedRole = useTypewriter(portfolioData.personal.typingRoles, {
    disabled: reducedMotion,
  });

  const fadeUp = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: 'easeOut' },
        };

  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-borderc bg-surface px-3.5 py-1.5 text-xs font-semibold text-accent shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {portfolioData.personal.availabilityBadge}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.1]"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">
              {portfolioData.personal.name}
            </span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.2)}
            className="mt-4 flex min-h-[2.25rem] items-center gap-2 font-mono text-lg sm:text-xl text-muted"
            aria-live="polite"
          >
            <span className="text-accent">&gt;</span>
            <span className="font-semibold text-ink">{typedRole}</span>
            {!reducedMotion && (
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[2px] bg-accent animate-pulse"
              />
            )}
          </motion.div>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Aspiring AI &amp; Machine Learning professional crafting responsive web applications,
            thoughtful interfaces, and practical software solutions.
          </motion.p>

          <motion.div {...fadeUp(0.36)} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="theme-btn-primary">
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </a>
            <a
              href={portfolioData.personal.resume}
              download={portfolioData.personal.resumeFileName}
              className="theme-btn-secondary"
            >
              <Download className="h-4 w-4 text-accent" />
              Download Resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.44)} className="mt-8 flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Connect
            </span>
            <div className="h-px w-8 bg-borderc" />
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-borderc bg-surface p-2 text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-borderc bg-surface p-2 text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label="Email"
              className="rounded-lg border border-borderc bg-surface p-2 text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          {...(reducedMotion
            ? {}
            : {
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.7, delay: 0.2 },
              })}
          className="min-w-0 lg:col-span-5"
        >
          <div className="theme-card relative overflow-hidden p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-borderc pb-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 rounded-full p-[2px]">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full ${reducedMotion ? '' : 'animate-portrait-spin'}`}
                    style={{
                      background:
                        'conic-gradient(from 0deg, var(--accent-primary), var(--accent-secondary), transparent 45%, var(--accent-primary))',
                    }}
                  />
                  <img
                    src={portfolioData.personal.photo}
                    alt={portfolioData.personal.name}
                    className="relative h-full w-full rounded-full object-cover object-top bg-elevated"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-ink leading-tight">
                    {portfolioData.personal.name}
                  </p>
                  <p className="font-mono text-[11px] text-accent">profile.config.js</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
            </div>

            <pre className="mt-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-ink">
              <code>
                <span className="text-accent2">const</span> developer = {'{\n'}
                {'  '}name: <span className="text-accent">&quot;{portfolioData.personal.name}&quot;</span>,{'\n'}
                {'  '}focus: <span className="text-accent">&quot;AI &amp; Machine Learning&quot;</span>,{'\n'}
                {'  '}degree: <span className="text-accent">&quot;Semester 3 · AI &amp; ML&quot;</span>,{'\n'}
                {'  '}stack: [<span className="text-accent">&quot;React&quot;</span>, <span className="text-accent">&quot;Python&quot;</span>, <span className="text-accent">&quot;C++&quot;</span>],{'\n'}
                {'  '}goal: <span className="text-accent">&quot;Build impactful tech&quot;</span>{'\n'}
                {'}'};
              </code>
            </pre>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-borderc pt-4 text-xs">
              <div className="rounded-lg bg-elevated/70 p-3">
                <p className="text-muted">Featured Projects</p>
                <p className="mt-1 font-display text-lg font-bold text-ink">
                  {portfolioData.projects.length} Live / Repo
                </p>
              </div>
              <div className="rounded-lg bg-elevated/70 p-3">
                <p className="text-muted">University</p>
                <p className="mt-1 font-display text-sm font-bold text-ink">
                  NIAT × S-Vyasa
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-12 flex justify-center lg:mt-16">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-muted transition hover:text-accent"
        >
          <span>Scroll to explore</span>
          <ArrowDown className={`h-4 w-4 ${reducedMotion ? '' : 'animate-bounce'}`} />
        </a>
      </div>
    </section>
  );
}
