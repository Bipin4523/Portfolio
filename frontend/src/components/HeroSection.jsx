import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  GraduationCap,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

/**
 * Hero section introducing Bipin Pusuluri with primary actions, social links,
 * and a clean developer-themed profile card visual.
 */
export default function HeroSection({ onNotify }) {
  const handleExploreClick = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeDownload = () => {
    onNotify?.(
      'Starter resume PDF downloaded. Replace frontend/public/Bipin_Pusuluri_Resume.pdf with your final resume anytime.',
      'success'
    );
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle developer dot-grid & soft ambient gradient accents */}
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Core Identity & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
            <GraduationCap className="h-4 w-4 text-blue-600" />
            <span>B.Tech 2nd Year • CSE (AI & ML) • Vardhaman College of Engineering</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-4 font-display text-xl font-semibold text-slate-800 sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-600/25 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
            >
              <Download className="h-4 w-4 text-blue-600" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Connect
            </span>
            <div className="h-4 w-px bg-slate-200" />
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <GithubIcon className="h-4 w-4 text-slate-900" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
            >
              <LinkedinIcon className="h-4 w-4 text-blue-600" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Developer-Themed Interactive Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-slate-200/80 bg-slate-900 p-6 text-slate-100 shadow-2xl shadow-slate-900/15">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-blue-400" />
                <span>bipin_profile.py</span>
              </div>
            </div>

            {/* Syntax-Styled Developer Profile Snippet */}
            <pre className="mt-5 overflow-x-auto font-mono text-xs leading-6 sm:text-[13px]">
              <code>
                <span className="text-purple-400">class</span>{' '}
                <span className="text-blue-300">BipinPusuluri</span>:
                {'\n'}  <span className="text-slate-400">education</span> ={' '}
                <span className="text-emerald-300">&quot;B.Tech 2nd Yr • CSE (AI &amp; ML)&quot;</span>
                {'\n'}  <span className="text-slate-400">college</span> ={' '}
                <span className="text-emerald-300">&quot;Vardhaman College of Engg&quot;</span>
                {'\n'}  <span className="text-slate-400">languages</span> = [
                <span className="text-amber-300">&quot;Python&quot;</span>,{' '}
                <span className="text-amber-300">&quot;Java&quot;</span>,{' '}
                <span className="text-amber-300">&quot;C++&quot;</span>,{' '}
                <span className="text-amber-300">&quot;JS&quot;</span>]
                {'\n'}  <span className="text-slate-400">frontend</span> = [
                <span className="text-amber-300">&quot;HTML&quot;</span>,{' '}
                <span className="text-amber-300">&quot;CSS&quot;</span>,{' '}
                <span className="text-amber-300">&quot;React&quot;</span>]
                {'\n'}  <span className="text-slate-400">learning</span> = [
                <span className="text-sky-300">&quot;Spring Boot&quot;</span>,{' '}
                <span className="text-sky-300">&quot;FastAPI&quot;</span>]
                {'\n'}  <span className="text-slate-400">goal</span> ={' '}
                <span className="text-emerald-300">&quot;AI/ML Engineer &amp; IIT Studies&quot;</span>
              </code>
            </pre>

            {/* Status Highlight Footer inside Terminal Card */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-800/60 p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Open to Learning &amp; Collaborating
                  </p>
                  <p className="text-[11px] text-slate-400">
                    AI/ML Engineering &amp; Full-Stack Projects
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleExploreClick}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-blue-50"
              >
                Projects
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
