import { Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_LINKS } from './Navbar';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

/**
 * Clean portfolio footer with brand summary, quick navigation links,
 * social buttons, and copyright notice.
 */
export default function Footer({ onNotify }) {
  const year = new Date().getFullYear();

  const handleQuickNav = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEmailClick = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      onNotify?.(`Copied "${PROFILE.contact.email}" to clipboard.`, 'success');
    } catch {
      onNotify?.(`Email placeholder: ${PROFILE.contact.email}`, 'info');
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white">
                B.
              </span>
              <span className="font-display text-lg font-bold text-white">
                Bipin.dev
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {PROFILE.name} — {PROFILE.headline}. Built with React, Tailwind CSS,
              Framer Motion, and Python FastAPI.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleQuickNav(link.id);
                    }}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Social &amp; Contact
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleEmailClick}
                aria-label="Copy Email Address"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-purple-500 hover:text-purple-400"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {year} {PROFILE.name} ({PROFILE.brandName}). All rights reserved.</p>
          <p>Vardhaman College of Engineering • CSE (AI &amp; ML)</p>
        </div>
      </div>
    </footer>
  );
}
