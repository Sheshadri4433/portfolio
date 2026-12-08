import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { RevealOnScroll } from '../common/RevealOnScroll';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', gotcha: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const web3formsKey = portfolioData.contact.web3formsKey?.trim();
  const formspreeId = portfolioData.contact.formspreeId?.trim();
  const hasDirectProvider = Boolean(web3formsKey || formspreeId);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const mailtoHref = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
    form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    form.message
      ? `From: ${form.name} (${form.email})\n\n${form.message}`
      : ''
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.gotcha) return; // Honeypot trap
    if (!validate()) return;

    if (!hasDirectProvider) {
      setStatus({
        state: 'success',
        message: `Ready to send via your email app to ${portfolioData.contact.email}. Click "Open in Email App" below if it did not open automatically.`,
      });
      window.location.href = mailtoHref;
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    try {
      const endpoint = web3formsKey
        ? 'https://api.web3forms.com/submit'
        : `https://formspree.io/f/${formspreeId}`;

      const payload = web3formsKey
        ? {
            access_key: web3formsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Contact Message',
            message: form.message.trim(),
          }
        : {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Contact Message',
            message: form.message.trim(),
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === false || data.success === 'false') {
        setStatus({
          state: 'error',
          message: 'Could not send message right now. Please use "Open in Email App" below.',
        });
        return;
      }

      setStatus({
        state: 'success',
        message: 'Thanks for reaching out! Your message has been sent.',
      });
      setForm({ name: '', email: '', subject: '', message: '', gotcha: '' });
    } catch {
      setStatus({
        state: 'error',
        message: 'Could not send message right now. Please use "Open in Email App" below.',
      });
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            05 / Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Contact Me
          </h2>
          <p className="mt-2 text-base text-muted">
            Interested in collaborating, discussing AI &amp; ML, or connecting? Drop a message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="theme-card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Email</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                  {portfolioData.contact.email}
                </p>
              </div>
            </a>

            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  LinkedIn
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                  linkedin.com/in/sheshadri-s-5208ba375
                </p>
              </div>
            </a>

            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="theme-card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">GitHub</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-ink">
                  github.com/Sheshadri4433
                </p>
              </div>
            </a>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="theme-card min-w-0 space-y-5 p-5 sm:p-8 lg:col-span-7"
          >
            {/* Spam honeypot */}
            <input
              type="text"
              name="_gotcha"
              value={form.gotcha}
              onChange={handleChange('gotcha')}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Alex Mercer"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full rounded-xl border border-borderc bg-elevated/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-email" className="block text-xs font-semibold text-ink">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-xl border border-borderc bg-elevated/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-ink">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder="Project collaboration or opportunity"
                className="mt-1.5 w-full rounded-xl border border-borderc bg-elevated/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-ink">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full resize-y rounded-xl border border-borderc bg-elevated/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-500">
                  {errors.message}
                </p>
              )}
            </div>

            {status.state === 'success' && (
              <div
                role="status"
                className="flex flex-col gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-3.5 text-xs font-medium text-ink"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-500" />
                  <span>{status.message}</span>
                </div>
                {!hasDirectProvider && (
                  <a
                    href={mailtoHref}
                    className="inline-flex w-fit items-center gap-1.5 font-semibold text-accent hover:underline"
                  >
                    Open in Email App →
                  </a>
                )}
              </div>
            )}

            {status.state === 'error' && (
              <div
                role="alert"
                className="flex flex-col gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-ink"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                  <span>{status.message}</span>
                </div>
                <a
                  href={mailtoHref}
                  className="inline-flex w-fit items-center gap-1.5 font-semibold text-accent hover:underline"
                >
                  Open in Email App →
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status.state === 'submitting'}
              className="theme-btn-primary w-full sm:w-auto disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
}
