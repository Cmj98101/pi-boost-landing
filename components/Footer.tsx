"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-hairline text-body-mid py-16 md:py-20 overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo-full.png"
                alt="Investigation Flow"
                width={600}
                height={127}
                sizes="200px"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-body-mid text-sm leading-relaxed mb-6">
              Professional video timestamping software for private
              investigators.
            </p>
          </div>

          {/* Product */}
          <div>
            <h2 className="eyebrow-sm mb-5 text-ink">Product</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#features"
                  onClick={(e) => {
                    // Smooth-scroll on the home page; elsewhere, follow the link.
                    const target = document.querySelector("#features");
                    if (!target) return;
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Features
                </a>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  onClick={(e) => {
                    // Smooth-scroll on the home page; elsewhere, follow the link.
                    const target = document.querySelector("#how-it-works");
                    if (!target) return;
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    // Smooth-scroll on the home page; elsewhere, follow the link.
                    const target = document.querySelector("#faq");
                    if (!target) return;
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/learn"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Learn
                </a>
              </li>
              <li>
                <a
                  href="/updates"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Updates
                </a>
              </li>
              <li>
                <a
                  href="/surveillance-report-template"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Free Report Template
                </a>
              </li>
              <li>
                <a
                  href="/cases"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Investigation Flow Cases Waitlist
                </a>
              </li>
            </ul>
          </div>

          {/* Compare */}
          <div>
            <h2 className="eyebrow-sm mb-5 text-ink">Compare</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="/investigation-video-editor-alternative"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-start gap-2 group text-sm"
                >
                  <span className="w-1 h-1 mt-2 bg-hairline rounded-full shrink-0 group-hover:w-2 transition-all"></span>
                  Investigation Flow vs. IVE
                </a>
              </li>
              <li>
                <a
                  href="/v3-video-editor-alternative"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-start gap-2 group text-sm"
                >
                  <span className="w-1 h-1 mt-2 bg-hairline rounded-full shrink-0 group-hover:w-2 transition-all"></span>
                  Investigation Flow vs. V3
                </a>
              </li>
              <li>
                <a
                  href="/imovie-alternative"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-start gap-2 group text-sm"
                >
                  <span className="w-1 h-1 mt-2 bg-hairline rounded-full shrink-0 group-hover:w-2 transition-all"></span>
                  Investigation Flow vs. iMovie
                </a>
              </li>
              <li>
                <a
                  href="/wondershare-alternative"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-start gap-2 group text-sm"
                >
                  <span className="w-1 h-1 mt-2 bg-hairline rounded-full shrink-0 group-hover:w-2 transition-all"></span>
                  Investigation Flow vs. Wondershare
                </a>
              </li>
            </ul>
          </div>

          {/* Downloads */}
          <div>
            <h2 className="eyebrow-sm mb-5 text-ink">Download</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="/download"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface group-hover:bg-primary group-hover:text-ink flex items-center justify-center transition-all">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </div>
                  <span>Download for macOS</span>
                </a>
              </li>
              <li>
                <a
                  href="/download"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface group-hover:bg-primary group-hover:text-ink flex items-center justify-center transition-all">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                    </svg>
                  </div>
                  <span>Download for Windows</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="eyebrow-sm mb-5 text-ink">Support</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="/contact"
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.supportEmail}?subject=Cancel%20Subscription`}
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Cancel Subscription
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.supportEmail}?subject=Billing%20Question`}
                  className="text-body-mid hover:text-ink transition-colors inline-flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-hairline rounded-full group-hover:w-2 transition-all"></span>
                  Billing Questions
                </a>
              </li>
            </ul>
            <p className="text-slate-500 text-xs mt-4">
              We respond within 24 hours
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-hairline pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-body-mid text-sm">
              © {currentYear} Investigation Flow. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href="/privacy"
                className="text-body-mid hover:text-ink transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-body-mid hover:text-ink transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="/contact"
                className="text-body-mid hover:text-ink transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
