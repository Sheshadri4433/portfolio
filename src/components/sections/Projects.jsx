import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Info } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { ProjectModal } from './ProjectModal';

function TiltProjectCard({ project, onSelect, reducedMotion }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      layout
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 160ms ease-out',
            }
      }
      className="theme-card group flex flex-col overflow-hidden"
    >
      <div
        className="relative h-44 w-full overflow-hidden p-5 flex flex-col justify-between"
        style={{
          background: `linear-gradient(135deg, ${project.accentFrom}2B, ${project.accentTo}44)`,
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-borderc bg-surface/80 px-3 py-1 font-mono text-[11px] font-semibold text-accent backdrop-blur-sm">
            {project.category}
          </span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open details for ${project.title}`}
            className="rounded-full border border-borderc bg-surface/80 p-2 text-ink transition hover:border-accent hover:text-accent"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold text-ink">{project.title}</h3>
          <p className="mt-0.5 text-xs font-medium text-muted line-clamp-1">{project.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-borderc bg-elevated/70 px-2.5 py-1 font-mono text-[11px] text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderc pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            ) : (
              <span
                title={project.livePlaceholderText}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted"
              >
                <Info className="h-3.5 w-3.5 text-accent" />
                Live URL Placeholder
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : (
              <span
                title={project.githubPlaceholderText || 'GitHub Repo URL Placeholder'}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted"
              >
                <Github className="h-3.5 w-3.5 text-accent" />
                GitHub Placeholder
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-semibold text-accent transition hover:underline"
          >
            View Details →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolioData.projects.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              03 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Projects
            </h2>
            <p className="mt-2 text-base text-muted">
              Practical applications built to explore AI, software development, and deployment.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-2 rounded-xl border border-borderc bg-surface p-1.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? 'text-[var(--accent-contrast)]' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent to-accent2"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </RevealOnScroll>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
