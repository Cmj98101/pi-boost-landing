/**
 * Lead capture: the free Surveillance Report Kit and the waitlist for the new
 * reporting app. Both go to Brevo, one list each (see BREVO_SETUP.md).
 */

// The lists a signup form can target. The API route maps each one to a Brevo
// list ID from the environment, so list IDs never reach the browser.
export const LEAD_LISTS = ["report-kit", "video-checklist", "waitlist", "discount"] as const;
export type LeadList = (typeof LEAD_LISTS)[number];

export const REPORT_KIT = {
  path: "/surveillance-report-template",
  // Regenerate from lead-magnet/surveillance-report-kit.html (see BREVO_SETUP.md).
  downloadUrl: "/downloads/surveillance-report-kit.pdf",
  title: "The Surveillance Report Kit",
};

/**
 * Free PDF lead magnets. Each one has its own Brevo list, and the same config
 * drives its form, popup and homepage spot (components/LeadMagnetOffer.tsx).
 */
export type LeadMagnetId = "report-kit" | "video-checklist";

export interface LeadMagnet {
  id: LeadMagnetId;
  // Short product name, shown above the title in the popup.
  name: string;
  // Pain-first title, the same as the PDF cover's headline.
  title: string;
  // Pain-first headline for the homepage spot and the popup.
  hook: string;
  // One line on what they get, shown under the title.
  pitch: string;
  bullets: string[];
  downloadUrl: string;
  // Picture of the PDF's first page, made from the PDF (see BREVO_SETUP.md).
  coverUrl: string;
  button: string;
  // What they agree to by signing up, shown under the button.
  consent: string;
}

export const LEAD_MAGNETS: Record<LeadMagnetId, LeadMagnet> = {
  "report-kit": {
    id: "report-kit",
    name: REPORT_KIT.title,
    title: "Stop Writing Surveillance Reports That Get Sent Back and Cost You the Next Case",
    hook: "Your report is the only part of the job the client actually reads.",
    pitch: "A fill-in report template and the writing rules that keep adjusters and attorneys sending you cases.",
    bullets: [
      "Fill-in surveillance report template",
      "12 rules for a defensible report",
      "Subjective-to-objective phrase swaps",
      "Before-you-send checklist",
    ],
    downloadUrl: REPORT_KIT.downloadUrl,
    coverUrl: "/lead-magnets/surveillance-report-kit-cover.png",
    button: "Send me the free kit",
    consent: "get the kit by email from Investigation Flow, plus occasional report-writing tips and product news",
  },
  "video-checklist": {
    id: "video-checklist",
    name: "7 Costly Video Mistakes",
    // Regenerate from lead-magnet/video-mistakes-checklist.html (see the comment at its top).
    title: "7 Costly Video Mistakes That Make Adjusters Stop Sending Investigators Cases",
    hook: "You got the shot. So why does the file keep coming back?",
    pitch: "A 10-minute self-check for investigators who want to stop late nights editing, footage that gets questioned, and reports that come back with \"please revise.\"",
    bullets: [
      "The 7 video mistakes, with a quick check for each",
      "A scorecard that shows where you're losing clients",
      "A 7-day cleanup plan, one small task a day",
    ],
    downloadUrl: "/downloads/video-mistakes-checklist.pdf",
    coverUrl: "/lead-magnets/video-mistakes-checklist-cover.png",
    button: "Send me the free self-check",
    consent: "get the self-check by email from Investigation Flow, plus occasional surveillance video tips and product news",
  },
};

// Email-for-a-discount popup on the homepage. One code works on any plan's first
// payment (Monthly, Yearly, Lifetime). The code itself lives in Lemon Squeezy and
// is sent only by email, never shown on the site. If you change the percent,
// change the Lemon Squeezy code and the email too.
export const DISCOUNT_OFFER = {
  percent: 20,
};

// Waitlist for Investigation Flow Cases, the case management platform (see
// lib/products.ts). The old /waitlist URL redirects here (next.config.js).
export const WAITLIST = {
  path: "/cases",
  // Change the name here and every page follows.
  productName: "Investigation Flow Cases",
};

// Required "which describes you" question on the waitlist. Stored on the Brevo
// contact as the ROLE attribute so you can email agencies and solo investigators
// differently. "Other" asks for a short description, saved as "Other: <text>".
export const OTHER_ROLE = "Other";
export const ROLES = [
  "Solo investigator",
  "Investigator at an agency",
  "Agency owner or manager",
  OTHER_ROLE,
] as const;
