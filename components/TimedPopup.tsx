"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// After someone closes a popup, keep it away for a day. After a signup, never again.
const SNOOZE_DAYS = 1;

type Stored = { state: "dismissed" | "signed-up"; at: number };

function readStored(key: string): Stored | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return null;
  }
}

function writeStored(key: string, state: Stored["state"]) {
  try {
    localStorage.setItem(key, JSON.stringify({ state, at: Date.now() }));
  } catch {
    // Storage blocked (private mode): the popup may show again next visit. Fine.
  }
}

function shouldShow(key: string): boolean {
  const stored = readStored(key);
  if (!stored) return true;
  if (stored.state === "signed-up") return false;
  return Date.now() - stored.at > SNOOZE_DAYS * 24 * 60 * 60 * 1000;
}

/**
 * The shell every opt-in popup uses: opens once, a few seconds after landing,
 * and closes only from its X button or Escape (never a backdrop click).
 * Closing snoozes it for a day; signing up hides it for good.
 * Uses the native <dialog>, so focus handling and the backdrop come from the browser.
 *
 * `children` gets `onSignedUp`, to call when the visitor signs up.
 */
export default function TimedPopup({
  id,
  titleId,
  delayMs = 4000,
  children,
}: {
  // Names the popup in analytics and in localStorage, e.g. "discount".
  id: string;
  // The id of the popup's visible heading, for aria-labelledby.
  titleId: string;
  delayMs?: number;
  children: (onSignedUp: () => void) => React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [signedUp, setSignedUp] = useState(false);
  const storageKey = `if_${id}_popup`;

  useEffect(() => {
    if (!shouldShow(storageKey)) return;
    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      // Never stack on top of another open dialog.
      if (!dialog || dialog.open || document.querySelector("dialog[open]")) return;
      dialog.showModal();
      // Focus the panel, not the close button or a field: no stray focus ring,
      // and no keyboard jumping up on phones. Tab still reaches everything.
      contentRef.current?.focus();
      trackEvent(`${id}_popup_shown`, { location: window.location.pathname });
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [id, storageKey, delayMs]);

  // Runs for the close button and Escape alike.
  function onClose() {
    if (!signedUp) {
      writeStored(storageKey, "dismissed");
      trackEvent(`${id}_popup_dismissed`, { location: window.location.pathname });
    }
  }

  function onSignedUp() {
    setSignedUp(true);
    writeStored(storageKey, "signed-up");
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={titleId}
      className="discount-popup m-auto w-[calc(100%-32px)] max-w-md rounded-lg border border-hairline bg-canvas p-0 text-ink shadow-layered"
    >
      <div ref={contentRef} tabIndex={-1} className="relative max-h-[calc(100dvh-32px)] overflow-y-auto p-8 outline-none">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-md text-body-mid transition-colors hover:bg-surface hover:text-ink"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {children(onSignedUp)}
      </div>
    </dialog>
  );
}
