import type { Metadata } from "next";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/ProductGallery";
import { WaitlistForm } from "@/components/LeadForms";
import { PRODUCTS } from "@/lib/products";

const PRODUCT = PRODUCTS.cases;
const PAGE_URL = PRODUCT.path;
const TITLE = `${PRODUCT.name}: Case Management for Private Investigators`;
const DESCRIPTION =
  "Join the waitlist for Investigation Flow Cases: one place for every case, from the client's first call to the finished surveillance report. Web, iPhone and Android.";

export const metadata: Metadata = {
  title: `${PRODUCT.name} | Join the Waitlist`,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
};

// Where cases live today. The pain section names them so readers recognize their own week.
const SCATTERED = [
  "Assignments buried in email threads",
  "Notes in a phone app, a notepad and your memory",
  "Footage on three SD cards and a laptop",
  "Deadlines in a spreadsheet nobody updates",
  "Reports written at 11pm from all of the above",
];

// What Cases does, matched to the screenshots in /public/products/cases. Keep this
// list to features that exist or are definitely shipping: a waitlist page should
// never promise something you won't ship.
const FEATURES = [
  {
    title: "Every case in one place",
    body: "Client, claim, subject, client instructions, activity log, photos, video and reports in a single case file, on any device.",
    tile: "bg-accent-purple",
  },
  {
    title: "Your timeline becomes the report",
    body: "Log time-stamped entries as you go, by typing or dictating. The report builds itself beside you, with summary and subject profile, ready to print or save as a PDF.",
    tile: "bg-accent-pink",
  },
  {
    title: "Objective wording, built in",
    body: "Cases flags judgment words like \"normal\" and suggests what to describe instead, and your standard phrases are one tap away.",
    tile: "bg-accent-blue",
  },
  {
    title: "Stills where they belong",
    body: "Attach photos to the exact entry they document, and they land in the report in the right place. Finished video from Investigation Flow Video goes in the case too.",
    tile: "bg-accent-orange",
  },
];

const PERKS = [
  "Early access before the public launch",
  "Progress updates as features land, with screenshots",
  "A say in what we build. We read every reply.",
];

const FAQ = [
  {
    q: "When does it launch?",
    a: "We're building it now. Waitlist members get progress updates along the way and are the first to get access.",
  },
  {
    q: "Will it work with my clients' report formats?",
    a: "That's the goal. Tell us which formats you deal with when you reply to our welcome email, and we'll make sure they're covered.",
  },
  {
    q: "How does it fit with Investigation Flow Video?",
    a: "Video stays the desktop app for timestamping, stitching and stills. Cases is where the case itself lives, and finished video goes into it.",
  },
  {
    q: "Does joining cost anything?",
    a: "No. Joining the waitlist is free and doesn't commit you to anything.",
  },
];

function Check() {
  return (
    <svg className="mt-1 h-5 w-5 flex-none text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function CasesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hook + opt-in */}
      <section className="relative overflow-hidden bg-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">{PRODUCT.name} · Coming soon</p>
            <h1 className="display-xl mt-3">Run every case from one place</h1>
            <p className="mt-5 body-lg">
              From the client&apos;s first call to the report on their desk.{" "}
              {PRODUCT.name} keeps the assignment, your field notes, the evidence and the
              report together, on your phone and at your desk.
            </p>
            <a href="#join" className="btn-primary mt-6 inline-flex w-full items-center justify-center lg:hidden">
              Join the waitlist
            </a>
            <ul className="mt-6 space-y-2">
              {PERKS.map((perk) => (
                <li key={perk} className="flex gap-3 text-body">
                  <Check />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <div id="join" className="card shadow-layered scroll-mt-24">
            <p className="mb-5 text-center display-xs">Get early access</p>
            <WaitlistForm location="cases_hero" />
          </div>
        </div>

        {/* The real app: the report editor with its live preview. */}
        <div className="relative mx-auto mt-16 w-full max-w-6xl px-6 md:mt-20 md:px-12">
          <Image
            src="/products/cases/report-editor.webp"
            alt="Investigation Flow Cases report editor: time-stamped surveillance entries with location and stills on the left, the finished report updating live on the right"
            width={1920}
            height={1200}
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="h-auto w-full rounded-lg border border-hairline shadow-layered"
          />
          <p className="mt-4 text-center text-sm text-mute">
            The actual app. Log on the left, the report writes itself on the right.
          </p>
        </div>
      </section>

      {/* Pain */}
      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="display-lg mt-3">Your case is in five places at once</h2>
            <p className="mt-4 text-lg text-body-mid">
              The surveillance is the job you trained for. Chasing down the pieces of a case
              is what eats your evenings, and it&apos;s where details slip and reports come
              back for revision.
            </p>
          </div>
          <ul className="card space-y-4">
            {SCATTERED.map((item) => (
              <li key={item} className="flex gap-3 text-body">
                <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-ink" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we're building */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we&apos;re building</p>
            <h2 className="display-lg mt-3">One case file, start to finish</h2>
            <p className="mt-4 text-lg text-body-mid">
              Built by the team behind Investigation Flow Video, for investigators who do
              surveillance.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="card">
                <span className={`mb-5 block h-2 w-10 rounded-sm ${feature.tile}`} aria-hidden="true" />
                <h3 className="text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-body-mid">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductGallery
        photos={PRODUCT.photos}
        eyebrow="Early look"
        heading="A closer look at Cases"
        intro="Real screens from the app as we build it, with a sample case. Waitlist members see new ones first."
      />

      {/* Companion product */}
      <section className="bg-white pb-20">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="card-dark grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow-sm text-white/70">Available today</p>
              <p className="display-sm mt-2 text-white">Need your footage ready now?</p>
              <p className="mt-2 text-white/75">
                Investigation Flow Video timestamps, stitches and cleans up surveillance
                video on Windows and Mac. It works today, and it will plug into Cases.
              </p>
            </div>
            <a href={PRODUCTS.video.path} className="btn-secondary btn-on-dark inline-flex items-center justify-center">
              See Investigation Flow Video
            </a>
          </div>
        </div>
      </section>

      {/* FAQ + second opt-in */}
      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div>
            <h2 className="display-lg">Questions</h2>
            <dl className="mt-8 space-y-6">
              {FAQ.map((item) => (
                <div key={item.q}>
                  <dt className="font-semibold text-ink">{item.q}</dt>
                  <dd className="mt-1 text-body-mid">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="card lg:self-start">
            <p className="mb-5 text-center display-xs">Join the waitlist</p>
            <WaitlistForm location="cases_footer" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
