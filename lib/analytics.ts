import posthog from "posthog-js";

// Fires every tracked event to both GA4 and PostHog
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, any>
) => {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, eventParams);
    // Debug logging - remove in production
    console.log("📊 GA4 Event:", eventName, eventParams);
  } else {
    console.warn("⚠️ GA4 not loaded - Event not tracked:", eventName);
  }

  if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthog.capture(eventName, eventParams);
  }
};

// Specific event trackers
export const analytics = {
  // Email capture events
  emailCaptureStart: () => {
    trackEvent("email_capture_started", {
      event_category: "engagement",
      event_label: "email_form_interaction",
    });
  },

  emailCaptureSuccess: (email: string) => {
    trackEvent("email_capture_success", {
      event_category: "conversion",
      event_label: "waitlist_signup",
      value: 1,
    });
    // Also track as a conversion
    trackEvent("conversion", {
      send_to: "AW-CONVERSION_ID/CONVERSION_LABEL", // Replace with your conversion ID
      value: 1,
      currency: "USD",
    });
  },

  emailCaptureFailed: (error: string) => {
    trackEvent("email_capture_failed", {
      event_category: "error",
      event_label: error,
    });
  },

  // Payment button clicks
  paymentButtonClicked: (planType: string) => {
    trackEvent("payment_button_clicked", {
      event_category: "engagement",
      event_label: `${planType}_plan`,
      plan_type: planType,
    });
  },

  // Trial signup events
  trialSignupStarted: (planType: string) => {
    trackEvent("begin_checkout", {
      event_category: "ecommerce",
      event_label: `${planType}_trial`,
      plan_type: planType,
      value: planType === "yearly" ? 490 : 49,
      currency: "USD",
    });
  },

  // Redirected to the Lemon Squeezy hosted checkout (the buyer is about to pay)
  proceedToCheckout: (planType: string) => {
    trackEvent("proceed_to_checkout", {
      event_category: "ecommerce",
      event_label: `${planType}_checkout`,
      plan_type: planType,
    });
  },

  // "Download Now" button clicks (the nav CTA that opens the /download page)
  downloadNowClicked: (location: string) => {
    trackEvent("download_now_clicked", {
      event_category: "engagement",
      event_label: location,
    });
  },

  // Desktop app download clicks
  downloadStarted: (platform: string) => {
    trackEvent("download_started", {
      event_category: "engagement",
      event_label: `${platform}_app`,
      platform,
    });
  },

  // "Didn't start? Download again" on the download-started screen. Kept separate
  // from download_started so repeat clicks don't inflate the download count.
  downloadRetried: (platform: string) => {
    trackEvent("download_retried", {
      event_category: "engagement",
      event_label: `${platform}_app`,
      platform,
    });
  },

  // Signed up for a Brevo list: the report kit or the new-app waitlist.
  // generate_lead is GA4's recommended event, so it can be marked as a key event.
  leadSignup: (list: string, location: string) => {
    trackEvent("generate_lead", {
      event_category: "conversion",
      event_label: list,
      lead_list: list,
      location,
    });
  },

  // Clicked "Download the PDF" on a lead magnet's success screen.
  leadMagnetDownloaded: (magnet: string, location: string) => {
    trackEvent("lead_magnet_downloaded", {
      event_category: "engagement",
      event_label: magnet,
      lead_magnet: magnet,
      location,
    });
  },

  // Page view tracking (automatically handled by GA, but you can customize)
  pageView: (url: string) => {
    trackEvent("page_view", {
      page_path: url,
    });
  },
};
