import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import CertificateModal from './CertificateModal';
import SectionHeader from './SectionHeader';

function isPdfPath(path = '') {
  return /\.pdf($|\?)/i.test(path);
}

/**
 * Certifications section showcasing verified credentials, attached certificate
 * PDFs or images, and modular placeholder cards for upcoming certifications.
 */
export default function CertificationsSection({ onNotify }) {
  const [activeCertificate, setActiveCertificate] = useState(null);

  const handleVerifyClick = (cert) => {
    if (cert.verificationUrl && cert.verificationUrl.trim()) {
      window.open(cert.verificationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const idNote = cert.certificateId
      ? ` (Cert ID: ${cert.certificateId})`
      : '';
    onNotify?.(
      `Verification URL for "${cert.title}"${idNote} is not linked yet. Add verificationUrl or certificateFile in frontend/src/data/certifications.js.`,
      'info'
    );
  };

  return (
    <section id="certifications" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          subtitle="Verified programming credentials and dedicated placeholders for upcoming AI/ML and Full-Stack certifications."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const fileUrl = cert.certificateFile?.trim() || '';
            const hasFile = Boolean(fileUrl);
            const hasImagePreview = hasFile && !isPdfPath(fileUrl);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`flex flex-col overflow-hidden rounded-3xl border transition-all duration-200 hover:-translate-y-1 ${
                  cert.isPlaceholder
                    ? 'border-dashed border-slate-300 bg-slate-50/50 hover:border-purple-300'
                    : 'border-slate-200 bg-white shadow-xs hover:border-blue-200 hover:shadow-md'
                }`}
              >
                {/* Optional Certificate Image Thumbnail */}
                {hasImagePreview && (
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    className="group relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-50 text-left"
                  >
                    <img
                      src={fileUrl}
                      alt={`${cert.title} certificate preview`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      <Eye className="h-3 w-3" />
                      <span>Preview</span>
                    </span>
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        cert.isPlaceholder
                          ? 'bg-slate-100 text-slate-500'
                          : 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-xs'
                      }`}
                    >
                      {cert.isPlaceholder ? (
                        <PlusCircle className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {hasFile && isPdfPath(fileUrl) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                          <FileText className="h-3 w-3" />
                          <span>PDF</span>
                        </span>
                      )}
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          cert.isPlaceholder
                            ? 'bg-slate-200/70 text-slate-600'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {cert.isPlaceholder ? 'Future Slot' : 'Earned'}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {cert.title}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-blue-700">
                    {cert.issuer}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {cert.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{cert.completionDate}</span>
                      </div>
                      {cert.certificateId && (
                        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span className="truncate font-mono">
                            ID: {cert.certificateId}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {hasFile && (
                        <button
                          type="button"
                          onClick={() => setActiveCertificate(cert)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}

                      {(cert.verificationUrl || !hasFile) && (
                        <button
                          type="button"
                          onClick={() => handleVerifyClick(cert)}
                          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                            cert.isPlaceholder
                              ? 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                              : hasFile
                              ? 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                              : 'bg-slate-900 text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600'
                          }`}
                        >
                          <span>
                            {cert.verificationUrl
                              ? 'Verify Credential'
                              : 'Verification Link'}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
