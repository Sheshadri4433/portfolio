import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { portfolioData } from '../../data/portfolioData';

export function Footer() {
  const { currentThemeMeta } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-borderc bg-surface/65 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-ink">
            {portfolioData.personal.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            © {year} {portfolioData.personal.name} · Theme: {currentThemeMeta.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolioData.contact.email}`}
            aria-label="Send email"
            className="rounded-full border border-borderc bg-elevated/60 p-2.5 text-muted transition hover:border-accent hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-full border border-borderc bg-elevated/60 p-2.5 text-muted transition hover:border-accent hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-full border border-borderc bg-elevated/60 p-2.5 text-muted transition hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-btn border border-borderc bg-surface px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
