import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Wrench,
};

/**
 * Skills section presenting categorized technical capabilities using clean
 * progress-free skill pills rather than invented proficiency bars.
 */
export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Engineering Focus"
          subtitle="Organized honestly across core languages, frontend technologies, backend frameworks currently in progress, and AI/ML fundamentals."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;
            const spanClass =
              index === SKILL_CATEGORIES.length - 1
                ? 'md:col-span-2 lg:col-span-1'
                : '';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`group rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md ${spanClass}`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-xs`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {category.subtitle}
                </p>

                {/* Progress-free skill pills */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors group-hover:border-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
                      <span>{skill.name}</span>
                      {skill.status && (
                        <span className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                          {skill.status}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
