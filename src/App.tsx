import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { EXTENSION_CONFIG } from './config/extension';

export function App() {
  const [showDownloadToast, setShowDownloadToast] = useState(false);

  useEffect(() => {
    if (!showDownloadToast) return;
    const timer = window.setTimeout(() => setShowDownloadToast(false), 8000);
    return () => window.clearTimeout(timer);
  }, [showDownloadToast]);

  const handleDownloadClick = () => {
    setShowDownloadToast(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#16803C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <Hero onDownloadClick={handleDownloadClick} />
      </main>

      {showDownloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xl shadow-emerald-950/15 sm:left-auto"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#16803C]"
              aria-hidden="true"
            />
            <div className="flex-1 text-sm">
              <p className="font-bold text-slate-900">
                Downloading {EXTENSION_CONFIG.archiveFilename}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Extract the ZIP folder and load it as an unpacked extension in Chrome.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowDownloadToast(false)}
              aria-label="Dismiss download notification"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
