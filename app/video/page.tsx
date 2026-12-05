import type { Metadata } from "next";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import Showcase from "@/components/Showcase";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import ProductGallery from "@/components/ProductGallery";
import DownloadLink from "@/components/DownloadLink";
import { PRODUCTS } from "@/lib/products";

const PRODUCT = PRODUCTS.video;
const PAGE_URL = PRODUCT.path;
const TITLE = `${PRODUCT.name}: Surveillance Video Software for Investigators`;
const DESCRIPTION =
  "Timestamp, stitch, remove audio and pull stills from surveillance footage in minutes. Investigation Flow Video runs on Windows and Mac. Free trial, no credit card.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
};

export default function VideoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hook */}
      <section className="relative overflow-hidden bg-white pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
          <p className="eyebrow">{PRODUCT.name} · Windows and Mac</p>
          <h1 className="display-xl mt-3 text-balance">
            A day of surveillance footage, client-ready in minutes
          </h1>
          <p className="mx-auto mt-5 max-w-2xl body-lg">
            Stop losing evenings to Premiere. Burn in timestamps, stitch the clips, strip the
            audio and pull stills, with a log of every step.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <DownloadLink location="video_hero" className="btn-primary inline-flex flex-col items-center justify-center">
              Try it free
              <span className="mt-1 text-xs font-normal text-white/80">No credit card required</span>
            </DownloadLink>
            <a href="/pricing" className="btn-secondary inline-flex items-center justify-center">
              See pricing
            </a>
          </div>
        </div>
        <div className="relative mx-auto mt-12 w-full max-w-6xl px-6 md:mt-14 md:px-12">
          <Image
            src="/screenshots/hero.webp"
            alt="Investigation Flow Video with a day of surveillance clips loaded, a burned-in timestamp on the footage, and the timestamp settings panel open"
            width={1920}
            height={1068}
            priority
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </section>

      <Features />
      <Showcase />

      <ProductGallery
        photos={PRODUCT.photos}
        eyebrow="In the field"
        heading="Made for how investigators actually work"
      />

      <HowItWorks />
      <Testimonials />

      {/* The main platform */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="card grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow-sm text-body-mid">Coming soon</p>
              <p className="display-sm mt-2">Run the whole case, not just the video</p>
              <p className="mt-2 text-body-mid">
                {PRODUCTS.cases.name} keeps the assignment, field notes, evidence and report in
                one case file. Your finished video drops right in.
              </p>
            </div>
            <a href={PRODUCTS.cases.path} className="btn-primary inline-flex items-center justify-center">
              Join the Cases waitlist
            </a>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
