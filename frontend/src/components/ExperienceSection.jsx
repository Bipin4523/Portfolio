import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Eye, GraduationCap } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/experience';
import CertificateModal from './CertificateModal';
import SectionHeader from './SectionHeader';

/**
 * Experience section rendering internship and academic milestones in a clean
 * vertical timeline layout.
 */
export default function ExperienceSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="experience"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Journey"
          title="Internship & Academic Timeline"
          subtitle="Hands-on industry internship experience alongside ongoing undergraduate AI & ML engineering education."
        />

        <div className="relative mt-14 pl-8 sm:pl-10">
          {/* Vertical Timeline Connector Line */}
          <div className="absolute top-2 bottom-2 left-3 w-0.5 bg-gradient-to-b from-blue-600 via-purple-600 to-slate-200 sm:left-4" />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const isInternship = item.type === 'Internship';
              const Icon = isInternship ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node Marker */}
                  <span className="absolute top-6 -left-8 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm sm:-left-9.5">
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-200 hover:shadow-md sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isInternship
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-purple-50 text-purple-700'
                          }`}
                        >
                          {item.type}
                        </span>
                        <h3 className="mt-2 text-xl font-bold text-slate-900">
                          {item.role}
                        </h3>
                        <p className="text-sm font-semibold text-blue-700">
                          {item.organization}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {item.certificateFile && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedCert({
                              title: `${item.role} — Certificate`,
                              issuer: item.organization,
                              completionDate: item.period,
                              certificateFile: item.certificateFile,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Internship Certificate</span>
                        </button>
                      )}
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
