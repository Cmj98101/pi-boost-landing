import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { LeadMagnetForm } from "@/components/LeadForms";
import { LEAD_MAGNETS } from "@/lib/leads";

/*
 * Standalone opt-in page for the 7 Costly Video Mistakes self-check: the link to share in
 * posts, ads and emails. The homepage section offers the same PDF to people already on the site.
 * Hidden (404) until BREVO_VIDEO_CHECKLIST_LIST_ID is set, so the form can't fail.
 */

const PAGE_URL = "/video-mistakes-checklist";
const TITLE = "7 Costly Video Mistakes That Make Adjusters Stop Sending Investigators Cases";
const DESCRIPTION =
  "A free 10-minute self-check for surveillance investigators: the 7 video delivery mistakes that get files questioned and clients lost, a scorecard, and a 7-day cleanup plan.";

export const metadata: Metadata = {
  title: `${TITLE} | Investigation Flow`,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
};

// The mistakes by name only: the PDF has the check and the fix for each.
const MISTAKES = [
  "Timestamps that are missing or don't match the report",
  "Sending a pile of raw clips",
  "Leaving the audio on",
  "No record of what you did to the footage",
  "Stills that don't prove anything",
  "Only the edited cut survives",
  "Hours of video work you can't bill",
];

const STEPS = [
  { title: "Check yourself", body: "Answer Yes, No or Sometimes for each of the 7 mistakes." },
  { title: "Score it", body: "The scorecard shows whether you have a surveillance problem or a delivery problem." },
  { title: "Fix one thing a day", body: "A 7-day plan with one small task a day, starting with what adjusters notice first." },
];

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. Enter your name and email and the PDF downloads right away. We send a copy to your inbox too.",
  },
  {
    q: "Who is it for?",
    a: "Surveillance investigators who deliver video to insurance carriers, TPAs, attorneys and employers, solo or at an agency.",
  },
  {
    q: "How long does it take?",
    a: "About 10 minutes for the self-check. The cleanup plan is one small task a day for a week.",
  },
  {
    q: "What will you email me?",
    a: "The self-check, a few short tips on video delivery, and news about Investigation Flow. Unsubscribe with one click anytime.",
  },
];

function CheckIcon() {
  return (
    <svg className="mt-1 h-5 w-5 flex-none text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function VideoMistakesPage() {
  if (!process.env.BREVO_VIDEO_CHECKLIST_LIST_ID) notFound();
  const m = LEAD_MAGNETS["video-checklist"];

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero + opt-in */}
      <section className="bg-canvas pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Free self-check for private investigators</p>
            <h1 className="display-xl mt-3">{m.title}</h1>
            <p className="body-lg mt-5">{m.pitch}</p>
            <a href="#get-the-checklist" className="btn-primary mt-6 inline-flex w-full items-center justify-center lg:hidden">
              Get the free self-check
            </a>
            <ul className="mt-6 space-y-3">
              {m.bullets.map((item) => (
                <li key={item} className="flex gap-3 text-body">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div id="get-the-checklist" className="card shadow-layered scroll-mt-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.coverUrl} alt="" className="mx-auto -mt-2 mb-6 h-auto w-36 rounded border border-hairline" />
            <LeadMagnetForm magnet="video-checklist" location="checklist_page_hero" heading="Where should we send it?" />
          </div>
        </div>
      </section>

      {/* The pain, then the 7 by name */}
      <section className="bg-surface py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-12">
          <p className="eyebrow">Why this matters</p>
          <h2 className="display-lg mt-4">
            Most investigators don&apos;t lose clients because they missed the shot. They lose them at the desk.
          </h2>
          <p className="body-lg mt-6">
            The times don&apos;t match the report. There are 40 clips in no order. A radio talk show is
            playing over the subject. Someone asks, &ldquo;Was this edited?&rdquo; Adjusters don&apos;t
            explain why they stop calling. They just call someone else.
          </p>
          <ol className="mt-10 divide-y divide-hairline border-y border-hairline">
            {MISTAKES.map((title, i) => (
              <li key={title} className="flex items-baseline gap-5 py-4">
                <span className="w-8 flex-none text-sm font-medium text-mute">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium text-ink">{title}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-body-mid">The PDF has a quick check for each one, and how to fix it.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <h2 className="display-lg text-center">Ten minutes, three steps</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="card">
                <p className="eyebrow-sm">Step {i + 1}</p>
                <h3 className="mt-3 text-lg font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-body-mid">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + second opt-in */}
      <section className="bg-surface py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div>
            <h2 className="display-lg">Questions</h2>
            <dl className="mt-8 space-y-6">
              {FAQ.map((item) => (
                <div key={item.q}>
                  <dt className="font-medium text-ink">{item.q}</dt>
                  <dd className="mt-1 text-body-mid">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="card lg:self-start">
            <LeadMagnetForm magnet="video-checklist" location="checklist_page_footer" heading="Get the free self-check" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
