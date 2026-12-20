import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ActionModalProvider } from './context/ActionModalContext';
import { RegistrationModal } from './components/ui/RegistrationModal';
import { HomePage } from './pages/HomePage';

const ThankYouPage = lazy(() =>
  import('./pages/ThankYouPage').then((mod) => ({ default: mod.ThankYouPage }))
);

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#170C3B] text-[#E2C675] text-sm font-medium">
      Memuat halaman...
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ActionModalProvider>
          <ScrollManager />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
          <RegistrationModal />
        </ActionModalProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
