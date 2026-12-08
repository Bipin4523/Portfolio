import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { submitContactForm } from '../services/api';
import SectionHeader from './SectionHeader';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact section offering public contact cards (copyable email placeholder,
 * LinkedIn, GitHub) and a validated full-stack contact form.
 */
export default function ContactSection({ onNotify }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({
    type: null,
    message: '',
  });

  const validateField = (fieldName, value) => {
    const trimmed = value.trim();
    switch (fieldName) {
      case 'name':
        if (trimmed.length < 2) return 'Please enter your name (at least 2 characters).';
        if (trimmed.length > 100) return 'Name must be under 100 characters.';
        return '';
      case 'email':
        if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      case 'subject':
        if (trimmed.length < 3) return 'Please enter a subject (at least 3 characters).';
        if (trimmed.length > 150) return 'Subject must be under 150 characters.';
        return '';
      case 'message':
        if (trimmed.length < 10) return 'Message must be at least 10 characters.';
        if (trimmed.length > 2000) return 'Message must be under 2000 characters.';
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const nextErrors = {};
    for (const key of Object.keys(INITIAL_FORM)) {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) nextErrors[key] = errorMsg;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      onNotify?.(`Copied "${PROFILE.contact.email}" to clipboard.`, 'success');
    } catch {
      onNotify?.(`Email placeholder: ${PROFILE.contact.email}`, 'info');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState({ type: null, message: '' });

    if (!validateAll()) return;

    setIsSubmitting(true);
    try {
      const response = await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      setSubmitState({
        type: 'success',
        message: response.message,
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitState({
        type: 'error',
        message:
          err.message ||
          'Unable to submit the form right now. Please make sure the FastAPI backend is running.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 bg-slate-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Open to AI/ML learning opportunities, software engineering collaborations, and internship discussions."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Public Contact Info & AI Shortcut */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Email {PROFILE.contact.isEmailPlaceholder ? '(Placeholder)' : ''}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold break-all text-slate-900">
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <LinkedinIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  LinkedIn
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {PROFILE.contact.linkedinLabel}
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                <GithubIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  GitHub
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {PROFILE.contact.githubLabel}
                </p>
              </div>
            </a>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-slate-900">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-600">
              Validated both on the client and via the FastAPI{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                /api/contact
              </code>{' '}
              endpoint.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="e.g., Ananya Sharma"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                        : 'border-slate-200 bg-slate-50/50 focus:border-blue-500 focus:bg-white focus:ring-blue-100'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                        : 'border-slate-200 bg-slate-50/50 focus:border-blue-500 focus:bg-white focus:ring-blue-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 ${
                    errors.subject
                      ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                      : 'border-slate-200 bg-slate-50/50 focus:border-blue-500 focus:bg-white focus:ring-blue-100'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Write your message here (minimum 10 characters)..."
                  className={`mt-1.5 w-full resize-y rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none transition focus:ring-2 ${
                    errors.message
                      ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                      : 'border-slate-200 bg-slate-50/50 focus:border-blue-500 focus:bg-white focus:ring-blue-100'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.type && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-rose-200 bg-rose-50 text-rose-800'
                  }`}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
