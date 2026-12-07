"use client";

import { analytics } from "@/lib/analytics";

// Link to the /download chooser that records where it was clicked, for use in
// server-rendered pages that can't attach onClick handlers themselves.
export default function DownloadLink({
  location,
  className = "",
  children,
}: {
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href="/download" onClick={() => analytics.downloadNowClicked(location)} className={className}>
      {children}
    </a>
  );
}
