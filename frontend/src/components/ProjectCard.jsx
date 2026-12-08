import { motion } from 'framer-motion';
import { ExternalLink, Eye, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

/**
 * Individual portfolio project card featuring thumbnail visual, summary,
 * tech badges, and functional GitHub / Live Demo / View Details buttons.
 */
export default function ProjectCard({
  project,
  index,
  onSelectProject,
  onPlaceholderLink,
}) {
  const handleExternalClick = (type, url) => {
    if (url && url.trim()) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    onPlaceholderLink?.(project.title, type);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        project.isPlaceholderSlot
          ? 'border-dashed border-indigo-300 bg-indigo-50/20'
          : 'border-slate-200 hover:border-blue-200'
      }`}
    >
      {/* Project Visual Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-100 bg-slate-50">
        <img
          src={project.image}
          alt={`${project.title} preview illustration`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
            {project.category}
          </span>
          {project.isPlaceholderSlot && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
              <Sparkles className="h-3 w-3" />
              <span>Extensible Slot</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {project.description}
        </p>

        {/* Technologies Used */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons: GitHub, Live Demo, View Details */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => handleExternalClick('GitHub repository', project.githubUrl)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </button>

          <button
            type="button"
            onClick={() => handleExternalClick('Live Demo', project.demoUrl)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
