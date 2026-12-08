import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

/**
 * Detailed modal displaying extended project overview, focus highlights,
 * technology tags, and GitHub/Demo launch actions.
 */
export default function ProjectModal({
  project,
  onClose,
  onPlaceholderLink,
}) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const handleLink = (type, url) => {
    if (url && url.trim()) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    onPlaceholderLink?.(project.title, type);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header Image */}
            <div className="relative aspect-[16/8] border-b border-slate-100 bg-slate-50">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white backdrop-blur-xs transition hover:bg-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {project.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-slate-900"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {project.longDescription || project.description}
              </p>

              {/* Key Highlights */}
              {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Key Focus &amp; Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Technologies &amp; Concepts
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleLink('GitHub repository', project.githubUrl)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLink('Live Demo', project.demoUrl)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:opacity-95"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
