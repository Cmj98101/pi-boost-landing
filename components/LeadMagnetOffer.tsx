"use client";

import TimedPopup from "@/components/TimedPopup";
import { LeadMagnetForm } from "@/components/LeadForms";
import { LEAD_MAGNETS, type LeadMagnetId } from "@/lib/leads";

/*
 * One free PDF, offered two ways in the same style:
 *   <LeadMagnetPopup magnet="report-kit" />       opens a few seconds after landing
 *   <LeadMagnetSection magnet="video-checklist" /> sits on the page, no popup
 * Copy and files come from LEAD_MAGNETS in lib/leads.ts.
 */

function Cover({ magnet, className }: { magnet: LeadMagnetId; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={LEAD_MAGNETS[magnet].coverUrl} alt="" className={className} loading="lazy" />;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body">
          <svg className="mt-1 h-5 w-5 flex-none text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function LeadMagnetPopup({
  magnet,
  delayMs,
}: {
  magnet: LeadMagnetId;
  delayMs?: number;
}) {
  const m = LEAD_MAGNETS[magnet];
  const titleId = `${magnet}-popup-title`;
  return (
    <TimedPopup id={magnet} titleId={titleId} delayMs={delayMs}>
      {(onSignedUp) => (
        <>
          <div className="mb-6 flex gap-5">
            <Cover
              magnet={magnet}
              className="hidden h-auto w-24 flex-none self-start rounded border border-hairline sm:block"
            />
            <div>
              <p className="eyebrow-sm pr-10">{m.name}</p>
              <h2 id={titleId} className="display-xs mt-2 pr-8">
                {m.title}
              </h2>
              <p className="mt-2 text-sm text-body-mid">{m.pitch}</p>
            </div>
          </div>
          <LeadMagnetForm magnet={magnet} location={`${magnet}_popup`} onSuccess={onSignedUp} />
        </>
      )}
    </TimedPopup>
  );
}

export function LeadMagnetSection({
  magnet,
  location,
}: {
  magnet: LeadMagnetId;
  location: string;
}) {
  const m = LEAD_MAGNETS[magnet];
  return (
    <section id="free-checklist" className="relative scroll-mt-24 bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow">Free download</p>
          <h2 className="display-lg mt-4">{m.hook}</h2>
          <p className="body-lg mt-6">
            Get <span className="font-medium text-ink">{m.title}</span>. {m.pitch}
          </p>
          <div className="mt-8">
            <Bullets items={m.bullets} />
          </div>
        </div>

        <div className="card shadow-layered">
          <Cover
            magnet={magnet}
            className="mx-auto -mt-2 mb-6 h-auto w-36 rounded border border-hairline"
          />
          <LeadMagnetForm magnet={magnet} location={location} heading="Where should we send it?" />
        </div>
      </div>
    </section>
  );
}
