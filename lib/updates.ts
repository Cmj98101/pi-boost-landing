export type UpdateSection = {
  heading?: string;
  items: string[];
};

export type UpdateEntry = {
  date: string; // ISO date, e.g. "2026-07-08"
  version?: string; // e.g. "1.3.0"
  title: string;
  tag: "New" | "Improved" | "Fixed";
  body?: string; // optional short lead-in
  sections?: UpdateSection[]; // grouped bullet points
};

// Add a new entry to the top of this array each time you ship a change to the app.
export const updates: UpdateEntry[] = [
  {
    date: "2026-12-05",
    version: "1.4.0",
    title: "A fresh look, close-up stills and smarter exports",
    tag: "New",
    body: "A cleaner, calmer design with crisper buttons, neutral colors and less visual noise, so your footage is what stands out.",
    sections: [
      {
        heading: "New",
        items: [
          "Close-up stills: zoom into the preview and capture just the part of the frame that matters, like a license plate, a face or a doorway. Drag a box (press Z) or use Cmd/Ctrl + scroll to zoom, then press S to capture. Close-ups keep the real pixels with the timestamp burned in, and a full-frame copy with the close-up area outlined is saved alongside for context. Both are logged in the audit trail and the Action Report.",
          "Export Quality presets: choose Standard, Maximum Detail, Upload, Email or Custom, and see an estimated file size before you convert. Smaller exports never upscale your footage, and presets work for both merged and separate videos.",
          "Copy & Rename Videos: copy a batch of videos with their recording date and time in the file name, so they sort in order and are easy to find. Your original files are never changed, and videos without a recording time are set aside for you to decide on.",
          "Verify a file: a new dialog and guide for checking that an exported file matches its Action Report.",
        ],
      },
      {
        heading: "Improved",
        items: [
          "A PDF Action Report is now saved next to every export, so your documentation is done the moment the conversion finishes. You can turn it off in the Export tab.",
          "The right panel is now split into Timestamp and Export tabs, and Merge into one and Audio sit right above the Convert button.",
          "The Convert button is now black, and Stop stays red.",
        ],
      },
      {
        heading: "Fixed",
        items: [
          "Merged videos could lose their sound when clips were merged using the slower, safer method. Both merge methods now keep the audio, and clips without sound are filled with silence so everything stays in sync.",
        ],
      },
      {
        heading: "Privacy",
        items: [
          "The app now shares anonymous usage statistics, like how many videos are converted, which features are used, and any errors. Your videos, photos, file names, folders and case details are never collected. You can turn this off anytime in Settings → Usage Analytics. See our privacy policy for details.",
        ],
      },
      {
        heading: "Release",
        items: ["Version 1.4.0 for macOS and Windows."],
      },
    ],
  },
  {
    date: "2026-07-22",
    version: "1.3.0",
    title: "Faster conversions and cleaner effects",
    tag: "Improved",
    sections: [
      {
        heading: "Conversion engine overhaul",
        items: [
          "Dramatically faster video conversions, so large batches finish in a fraction of the time.",
          "Conversions now use your computer's full hardware encoding capability on every run.",
          "Merged exports are assembled directly, eliminating a wasteful second encoding pass.",
          "Adding blurs or spotlights no longer meaningfully slows down conversion.",
          "Fixed conversions getting progressively slower the longer the app was open.",
          "Faster exports on computers without hardware video encoders.",
        ],
      },
      {
        heading: "Timeline and effects fixes",
        items: [
          "Effects (blurs, spotlights, text) now clear from the timeline immediately after they're burned into an export. Previously they could linger until an app restart.",
          'New "Keep for all exports" option on picture overlays: keep it checked and your logo or badge re-applies to every export automatically, or uncheck it to burn the picture once and clear it like any other effect.',
        ],
      },
      {
        heading: "Release",
        items: ["Version 1.3.0 for macOS and Windows."],
      },
    ],
  },
];
