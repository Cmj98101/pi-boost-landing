/**
 * The two Investigation Flow products. Cases is the main platform; Video is the
 * desktop companion for surveillance footage. The nav's Products menu, each
 * product page and the footer all read from here.
 *
 * Photos: drop image files into /public/products/<id>/ using the file names in
 * `photos` below. A photo shows on the page as soon as its file exists; missing
 * ones are skipped in production and shown as labeled empty slots in `npm run dev`
 * so you can see where each one goes. Set width and height to the file's pixel
 * size so it shows uncropped at its own shape.
 */
import { WAITLIST } from "./leads";

export type ProductId = "cases" | "video";

export interface ProductPhoto {
  // Path under /public, e.g. "/products/cases/dashboard.webp".
  src: string;
  // Describe what's in the picture for screen readers and search.
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface Product {
  id: ProductId;
  name: string;
  path: string;
  // One-line category, shown under the name in the nav.
  kind: string;
  // Short description for the nav menu.
  summary: string;
  status: "Available now" | "Coming soon";
  // Accent tile color in the nav (full-fill surface, per the design system).
  tile: string;
  icon: string;
  photos: ProductPhoto[];
}

export const PRODUCTS: Record<ProductId, Product> = {
  cases: {
    id: "cases",
    name: WAITLIST.productName,
    path: WAITLIST.path,
    kind: "Case management for investigators",
    summary:
      "Run every case in one place: clients, assignments, field notes, evidence and the final report. Web, iPhone and Android.",
    status: "Coming soon",
    tile: "bg-accent-purple",
    icon: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z",
    photos: [
      {
        src: "/products/cases/case-file.webp",
        alt: "An Investigation Flow Cases case page showing the claim, client instructions, and tabs for the case file, activity log, photos and video, and reports",
        title: "One file per case",
        caption: "The claim, the client's instructions, your activity log, photos, video and reports, all on one page. The client's rules sit at the top so nobody misses them.",
        width: 1920,
        height: 720,
      },
      {
        src: "/products/cases/stills-on-entry.webp",
        alt: "A time-stamped surveillance entry with two still photos of the subject attached",
        title: "Stills right on the entry",
        caption: "Drop stills onto the entry they belong to. They land in the report next to the observation, in order.",
        width: 1220,
        height: 932,
      },
      {
        src: "/products/cases/wording-check.webp",
        alt: "Investigation Flow Cases flagging the word 'normal' in an entry as a judgment and suggesting an objective description",
        title: "Catches opinion words before the adjuster does",
        caption: "Write \"normal pace\" and Cases flags it as a judgment, with an example of what to describe instead.",
        width: 1220,
        height: 776,
      },
      {
        src: "/products/cases/phrase-menu.webp",
        alt: "A searchable menu of standard surveillance report phrases grouped by Arrival & setup and Subject",
        title: "Your standard phrases, one tap away",
        caption: "Arrival, setup, subject sightings: insert the wording you already use, then fill in the blanks. Edit the list to match your agency.",
        width: 1282,
        height: 1182,
      },
      {
        src: "/products/cases/phone.webp",
        alt: "Investigation Flow Cases on a phone: the surveillance timeline editor and the report preview",
        title: "Works from the car",
        caption: "Log entries, dictate, grab your location and preview the report from your phone. Finish it at your desk, or don't.",
        width: 1328,
        height: 1358,
      },
      {
        src: "/products/cases/finished-report.webp",
        alt: "A finished surveillance report with agency header, assignment, summary, subject profile and time-stamped observations with photos",
        title: "A report your client can use",
        caption: "Agency header, assignment, summary, subject profile and a time-stamped narrative with photos. Print it or save it as a PDF.",
        width: 1400,
        height: 1190,
      },
    ],
  },
  video: {
    id: "video",
    name: "Investigation Flow Video",
    path: "/video",
    kind: "Surveillance video editing",
    summary: "Timestamp, stitch, clean up and deliver surveillance video. Windows and Mac.",
    status: "Available now",
    tile: "bg-accent-blue",
    icon: "M15 10l4.55-2.28A1 1 0 0121 8.62v6.76a1 1 0 01-1.45.9L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
    photos: [
      {
        src: "/products/video/in-the-field.webp",
        alt: "An investigator reviewing surveillance footage on a laptop in a parked car",
        title: "Built for the car, not the studio",
        caption: "Process the day's footage on your laptop before you even get home.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/products/video/before-after.webp",
        alt: "Raw surveillance clips next to the stitched, timestamped video Investigation Flow Video produces",
        title: "From a folder of clips to one clean file",
        caption: "Dozens of camera clips become one timestamped video your client can actually watch.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/products/video/delivery.webp",
        alt: "A finished surveillance video and still images ready to send to a client",
        title: "Ready to deliver",
        caption: "Video, stills and a processing log, ready to attach to the report.",
        width: 1600,
        height: 1000,
      },
    ],
  },
};

// Order shown in menus: the main platform first.
export const PRODUCT_LIST: Product[] = [PRODUCTS.cases, PRODUCTS.video];
