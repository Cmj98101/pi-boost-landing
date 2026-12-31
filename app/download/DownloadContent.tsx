"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PlatformIcon from "@/components/PlatformIcon";
import { getConfig } from "@/lib/config";
import { analytics } from "@/lib/analytics";
import { useState } from "react";

type PlatformKey = "mac" | "windows";

// What to do once the installer is in their Downloads folder.
const INSTALL_STEPS: Record<PlatformKey, string[]> = {
  mac: [
    "Open the InvestigationFlow .dmg file from your Downloads folder.",
    "Drag Investigation Flow into your Applications folder.",
    "Open Investigation Flow from Applications. Your first 25 conversions are free.",
  ],
  windows: [
    "Open the InvestigationFlow Setup .exe file from your Downloads folder.",
    "Follow the installer. If Windows asks whether to allow the app to make changes, choose Yes.",
    "Open Investigation Flow from the Start menu. Your first 25 conversions are free.",
  ],
};

export default function DownloadContent() {
  const download = getConfig("download");
  // Set on the first click: swaps the buttons for a "download started" screen so
  // people can see it worked instead of clicking again.
  const [started, setStarted] = useState<PlatformKey | null>(null);
  const platforms: { key: PlatformKey; available: boolean; name: string; req: string; href: string }[] = [
    { key: "mac" as const, available: download.macAvailable, name: "macOS", req: "macOS 12 (Monterey) or later", href: "/download/mac" },
    { key: "windows" as const, available: download.windowsAvailable, name: "Windows", req: "Windows 10 or later (64-bit)", href: "/download/windows" },
  ].filter((p) => p.available);

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-white">

        <div className="relative max-w-3xl mx-auto px-6 md:px-12 text-center">
          <h1 className="display-xl mb-4">
            Download Investigation Flow
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12">
            Choose your platform to get started.
          </p>

          {started ? (
            <DownloadStarted
              platform={platforms.find((p) => p.key === started)!}
              onChooseAnother={() => setStarted(null)}
            />
          ) : platforms.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {platforms.map((p) => (
                <a
                  key={p.key}
                  href={p.href}
                  onClick={() => {
                    analytics.downloadStarted(p.key);
                    setStarted(p.key);
                  }}
                  className="card group flex flex-col items-center text-center p-8 transition-shadow hover:shadow-layered"
                >
                  <div className="text-slate-800 group-hover:text-body-mid transition-colors mb-4">
                    <PlatformIcon platform={p.key} className="w-12 h-12" />
                  </div>
                  <h2 className="display-xs mb-1">
                    Download for {p.name}
                  </h2>
                  <p className="text-sm text-slate-500 mb-6">{p.req}</p>
                  <span className="btn-primary mt-auto w-full">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="card p-10">
              <p className="text-slate-600">
                Desktop apps for this platform are coming soon. Check back shortly.
              </p>
            </div>
          )}

          <p className="text-sm text-slate-500 mt-10 leading-relaxed">
            Your license key activates Investigation Flow on up to two computers, or on every
            computer your team plan covers. Move it to another machine anytime by deactivating it on
            the old one first.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function DownloadStarted({
  platform,
  onChooseAnother,
}: {
  platform: { key: PlatformKey; name: string; href: string };
  onChooseAnother: () => void;
}) {
  return (
    <div className="card text-left" role="status" aria-live="polite">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-accent-green text-white">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h2 className="display-sm">Your download has started</h2>
          <p className="text-body-mid">
            Investigation Flow for {platform.name} is downloading. It can take a minute, so
            there&apos;s no need to click again.
          </p>
        </div>
      </div>

      <h3 className="eyebrow-sm mt-8">Next steps</h3>
      <ol className="mt-3 space-y-3">
        {INSTALL_STEPS[platform.key].map((step, i) => (
          <li key={step} className="flex gap-3 text-body">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-hairline text-sm font-medium text-ink">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col gap-2 border-t border-hairline pt-6 text-sm text-body-mid sm:flex-row sm:items-center sm:justify-between">
        <p>
          Didn&apos;t start?{" "}
          <a
            href={platform.href}
            onClick={() => analytics.downloadRetried(platform.key)}
            className="font-medium text-ink underline underline-offset-2"
          >
            Download again
          </a>
        </p>
        <button type="button" onClick={onChooseAnother} className="text-left font-medium text-ink underline underline-offset-2 sm:text-right">
          Need the other version?
        </button>
      </div>
    </div>
  );
}
