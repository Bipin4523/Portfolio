import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

/**
 * Lightweight toast notification providing clear feedback when visitors
 * copy contact info, download the resume, or click placeholder links.
 */
export default function ToastBanner({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-24 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 sm:bottom-6 sm:left-6 sm:translate-x-0"
        >
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-900 px-4 py-3.5 text-sm text-white shadow-xl">
            {toast.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
            )}
            <p className="flex-1 leading-snug text-slate-100">{toast.message}</p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
