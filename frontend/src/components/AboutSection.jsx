import { motion } from 'framer-motion';
import { BookOpen, Compass, GraduationCap, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from './SectionHeader';

/**
 * About Me section detailing Bipin's academic foundation, technical interests,
 * IIT & AI/ML Engineer career objective, and structured learning journey.
 */
export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Building Strong CS Foundations for AI & Full-Stack Engineering"
          subtitle="Focused on learning deeply, shipping meaningful student projects, and preparing for impactful engineering & research."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Narrative & Learning Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Who I Am
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Learning Journey Steps */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Learning Journey
                </h3>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {PROFILE.learningJourney.map((step, idx) => (
                  <div
                    key={step.phase}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <h4 className="mt-3 text-sm font-bold text-slate-900">
                      {step.phase}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Highlight Cards: Education, Goal, Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Education Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-200">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                    Education
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {PROFILE.education.college}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {PROFILE.education.degree}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-block rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700">
                      {PROFILE.education.year}
                    </span>
                    {PROFILE.education.cgpa && (
                      <span className="inline-block rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                        CGPA: {PROFILE.education.cgpa}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Career Goal Card */}
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 text-white shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                    Career Goal
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    AI/ML Engineer &amp; IIT Aspirant
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {PROFILE.careerGoal}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Interests */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Compass className="h-5 w-5 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Technical Interests
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-purple-300 hover:bg-purple-50/60 hover:text-purple-700"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
