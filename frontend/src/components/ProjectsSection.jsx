import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

/**
 * Projects showcase section with category filtering, modular project cards,
 * and an interactive Project Details modal.
 */
export default function ProjectsSection({ onNotify }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handlePlaceholderLink = (projectTitle, linkType) => {
    onNotify?.(
      `${linkType} link for "${projectTitle}" is currently a placeholder. Update its URL in frontend/src/data/projects.js when ready.`,
      'info'
    );
  };

  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Software & AI/ML Work"
          subtitle="A growing collection of student web platforms alongside an expanding AI/ML project track."
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectProject={setActiveProject}
              onPlaceholderLink={handlePlaceholderLink}
            />
          ))}
        </motion.div>

        {/* Extensibility Note for Adding Future AI/ML Projects */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <FolderGit2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              <strong className="text-slate-900">Easy to expand:</strong> Add new AI/ML
              or full-stack projects anytime inside{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                frontend/src/data/projects.js
              </code>
              .
            </p>
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPlaceholderLink={handlePlaceholderLink}
      />
    </section>
  );
}
