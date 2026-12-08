import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';

/**
 * Helper to check if a certificate file path points to a PDF document.
 */
function isPdfFile(filePath = '') {
  return /\.pdf($|\?)/i.test(filePath);
}

/**
 * Modal viewer for displaying an attached certificate image or PDF document
 * along with download and external verification actions.
 */
export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  const fileUrl = certificate?.certificateFile?.trim() || '';
  const isPdf = isPdfFile(fileUrl);

  return (
    <AnimatePresence>
      {certificate && fileUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="text-base font-bold text-slate-900 sm:text-lg"
                  >
                    {certificate.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    {certificate.issuer} • {certificate.completionDate}
                    {certificate.certificateId
                      ? ` • ID: ${certificate.certificateId}`
                      : ''}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview Area */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6">
              {isPdf ? (
                <iframe
                  src={fileUrl}
                  title={`${certificate.title} PDF`}
                  className="h-[62vh] w-full rounded-2xl border border-slate-200 bg-white"
                />
              ) : (
                <img
                  src={fileUrl}
                  alt={`${certificate.title} certificate`}
                  className="mx-auto max-h-[62vh] w-full rounded-2xl border border-slate-200 bg-white object-contain"
                />
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open in New Tab</span>
                </a>

                <a
                  href={fileUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </a>

                {certificate.verificationUrl?.trim() && (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95 sm:text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Verify Online</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
