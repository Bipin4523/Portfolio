import { useCallback, useEffect, useRef, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ToastBanner from './components/ToastBanner';
import HomePage from './pages/HomePage';

/**
 * Root React component coordinating global navigation, portfolio page sections,
 * and non-intrusive toast notifications.
 */
export default function App() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'info') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, type });
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <HomePage onNotify={showToast} />

      <Footer onNotify={showToast} />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
