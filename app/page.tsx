import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Showcase from "@/components/Showcase";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import DiscountOffer from "@/components/DiscountOffer";
import { LeadMagnetSection } from "@/components/LeadMagnetOffer";
import Footer from "@/components/Footer";
import HashRedirect from "@/components/HashRedirect";
import { FAQS } from "@/lib/faq";
import { SITE } from "@/lib/site";

export default function Home() {
  // The <FAQ /> accordion renders real Q&A that search engines otherwise can't
  // associate as a FAQ. Both read from lib/faq.ts, so the schema always matches
  // what's visible on the page.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HashRedirect />
      <Navigation />
      <Hero />
      <Features />
      <Showcase />
      <HowItWorks />
      <Testimonials />
      {/* Free PDF opt-in, on the page rather than a popup. Shows once its Brevo
          list is set (BREVO_VIDEO_CHECKLIST_LIST_ID in Vercel), like the popup below. */}
      {process.env.BREVO_VIDEO_CHECKLIST_LIST_ID && (
        <LeadMagnetSection magnet="video-checklist" location="home_section" />
      )}
      <FAQ />
      <CTA />
      <Footer />
      {/* Hidden until the Brevo list exists, so visitors never get a popup whose
          signup fails. Set BREVO_DISCOUNT_LIST_ID in Vercel and redeploy to turn it on. */}
      {process.env.BREVO_DISCOUNT_LIST_ID && <DiscountOffer />}
    </main>
  );
}
