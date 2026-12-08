import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ProjectModal({ project, onClose }) {
  const reducedMotion = useReducedMotion();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="theme-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-full border border-borderc bg-elevated p-2 text-muted transition hover:border-accent hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="mb-5 h-32 w-full rounded-xl p-5 flex flex-col justify-end"
              style={{
                background: `linear-gradient(135deg, ${project.accentFrom}33, ${project.accentTo}44)`,
                border: '1px solid var(--border-color)',
              }}
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {project.category}
              </span>
              <h3 id="project-modal-title" className="mt-1 font-display text-2xl font-bold text-ink">
                {project.title}
              </h3>
            </div>

            <p className="text-sm font-semibold text-accent">{project.subtitle}</p>
            <p className="mt-3 text-base leading-relaxed text-ink/90">{project.details}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-borderc bg-elevated/80 px-2.5 py-1 font-mono text-xs text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-borderc pt-5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-btn-primary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-btn border border-dashed border-borderc bg-elevated/60 px-4 py-2.5 text-xs font-medium text-muted">
                  <Info className="h-4 w-4 text-accent" />
                  {project.livePlaceholderText || 'Live Demo URL Placeholder'}
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-btn-secondary"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-btn border border-dashed border-borderc bg-elevated/60 px-4 py-2.5 text-xs font-medium text-muted">
                  <Github className="h-4 w-4 text-accent" />
                  {project.githubPlaceholderText || 'GitHub Repo URL Placeholder'}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
