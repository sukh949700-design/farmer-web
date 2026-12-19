import { CheckCircle2, Download, FileCheck2, MapPin, Puzzle, Sparkles } from 'lucide-react';
import { EXTENSION_CONFIG } from '../config/extension';

interface HeroProps {
  onDownloadClick: () => void;
}

const HERO_HIGHLIGHTS = [
  { icon: MapPin, label: '37 States & UTs' },
  { icon: FileCheck2, label: '300 DPI PDF' },
  { icon: Puzzle, label: 'Chrome Extension' },
  { icon: Sparkles, label: 'Easy to Use' },
];

export function Hero({ onDownloadClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#F0FDF4] via-white to-white py-16 sm:py-24"
    >
      {/* Subtle geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-96 w-96 translate-x-1/3 -translate-y-1/4 rounded-full bg-emerald-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 -translate-x-1/3 translate-y-1/4 rounded-full bg-green-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex justify-center">
            <img
              src="./logo.png"
              alt={EXTENSION_CONFIG.displayName}
              className="h-20 w-auto object-contain sm:h-24"
            />
          </div>

          <h1 className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Generate Farmer ID Cards Easily with{' '}
            <span className="text-[#16803C]">{EXTENSION_CONFIG.displayName}</span>
          </h1>

          {/* Primary CTA */}
          <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
            <a
              href={EXTENSION_CONFIG.downloadHref}
              download={EXTENSION_CONFIG.archiveFilename}
              onClick={onDownloadClick}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#16803C] px-6 py-4 text-base font-bold text-white shadow-lg shadow-emerald-900/20 transition-all hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16803C]"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              <span>Download Extension – Free</span>
            </a>
          </div>

          {/* Feature Strip */}
          <div
            className="mt-9 grid grid-cols-2 gap-3 text-left sm:grid-cols-4"
            aria-label="Key Extension Highlights"
          >
            {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-white/90 px-3 py-2.5 shadow-2xs"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#16803C]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-slate-800 sm:text-[13px]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Clear Independent Utility Note */}
          <div className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-left text-xs leading-relaxed text-slate-600">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#16803C]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-slate-800">Independent Utility:</strong>{' '}
              {EXTENSION_CONFIG.displayName} is an independently developed browser extension and is not
              affiliated with or endorsed by the Government of India or any government
              department.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
