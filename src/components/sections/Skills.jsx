import { motion } from 'framer-motion';
import { BrainCircuit, Code2, GitBranch, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealOnScroll } from '../common/RevealOnScroll';

const CATEGORY_ICONS = {
  'programming-web': Code2,
  'ai-ml': BrainCircuit,
  'tools-workflow': GitBranch,
  'soft-skills': Sparkles,
};

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            02 / Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Skills &amp; Strengths
          </h2>
          <p className="mt-2 text-base text-muted">
            Technologies, AI tools, and interpersonal strengths I bring to projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioData.skillCategories.map((category, catIndex) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="theme-card p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{category.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: catIndex * 0.05 + idx * 0.04 }}
                      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                      className="inline-flex items-center gap-2 rounded-xl border border-borderc bg-elevated/70 px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent"
                    >
                      <span>{skill.name}</span>
                      <span className="rounded-md bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                        {skill.tag}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
