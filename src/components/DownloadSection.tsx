import { CheckCircle2, Download, FileArchive, Globe, ShieldCheck, Tag } from 'lucide-react';
import { EXTENSION_CONFIG } from '../config/extension';

interface DownloadSectionProps {
  onDownloadClick: () => void;
}

export function DownloadSection({ onDownloadClick }: DownloadSectionProps) {
  const details = [
    { label: 'Extension Name', value: EXTENSION_CONFIG.displayName, icon: ShieldCheck },
    { label: 'Browser', value: 'Google Chrome', icon: Globe },
    { label: 'Format', value: 'ZIP', icon: FileArchive },
    { label: 'Download Price', value: EXTENSION_CONFIG.downloadPrice, icon: Tag, highlight: true },
    {
      label: 'Version',
      value: `v${EXTENSION_CONFIG.verifiedVersion}`,
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="download" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14532D] via-[#16803C] to-[#15803D] p-8 text-white shadow-2xl shadow-emerald-950/20 sm:p-12">
          {/* Subtle decorative rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-white/15 bg-white/5"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-white/10 bg-white/5"
          />

          <div className="relative">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-lg">
                  <img
                    src="./icons/icon128.png"
                    alt="AgriStack Card Helper icon"
                    width={56}
                    height={56}
                    className="h-12 w-12 rounded-xl"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-50 backdrop-blur-xs">
                    Ready for Manual Chrome Installation
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Download AgriStack Card Helper
                  </h2>
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-base text-emerald-50/95 sm:text-lg">
              Get the extension and make Farmer Card PDF generation easier.
            </p>

            {/* Metadata Grid */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {details.map(({ label, value, icon: Icon, highlight }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-xs"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-emerald-100 uppercase">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                  <div
                    className={`mt-1.5 font-display text-base font-bold ${highlight ? 'text-lime-200' : 'text-white'
                      }`}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Download CTA */}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={EXTENSION_CONFIG.downloadHref}
                download={EXTENSION_CONFIG.archiveFilename}
                onClick={onDownloadClick}
                className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-extrabold tracking-wide text-[#14532D] shadow-xl transition-all hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <Download className="h-5 w-5 text-[#16803C]" aria-hidden="true" />
                <span>⬇ DOWNLOAD EXTENSION</span>
              </a>

              <div className="text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
                <div>
                  File:{' '}
                  <code className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-white">
                    {EXTENSION_CONFIG.archiveFilename}
                  </code>{' '}
                  ({EXTENSION_CONFIG.archiveSizeLabel})
                </div>
                <div className="mt-0.5">
                  Verified package manifest version:{' '}
                  <strong className="text-white">v{EXTENSION_CONFIG.verifiedVersion}</strong> (Manifest
                  V3)
                </div>
              </div>
            </div>

            {/* Extraction Note + Discrepancy Clarification */}
            <div className="mt-6 space-y-2 rounded-2xl border border-white/15 bg-black/15 p-4 text-xs leading-relaxed text-emerald-50/90 sm:text-sm">
              <p className="font-semibold text-white">
                After downloading, extract the ZIP file and follow the installation instructions.
              </p>
              <p className="text-xs text-emerald-100/85">
                Package note: The original distributed archive is named{' '}
                <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-white">
                  {EXTENSION_CONFIG.archiveFilename}
                </code>
                , while the verified <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-white">manifest.json</code>{' '}
                and extension popup inside the archive are{' '}
                <strong className="text-white">v{EXTENSION_CONFIG.verifiedVersion}</strong> (manifest
                name: <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-white">Farmer Card</code>).
                The archive is provided completely unmodified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
