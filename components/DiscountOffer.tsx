"use client";

import { useState } from "react";
import TimedPopup from "@/components/TimedPopup";
import { DiscountForm } from "@/components/LeadForms";
import { DISCOUNT_OFFER } from "@/lib/leads";
import { SITE_CONFIG } from "@/lib/config";

// Prices come from the pricing config so the offer never drifts from /pricing.
const PLAN_LABEL: Record<string, string> = {
  monthly: "First month",
  yearly: "First year",
  lifetime: "Lifetime license",
};
const usd = (n: number) => "$" + (Number.isInteger(n) ? n.toString() : n.toFixed(2));
const PRICES = SITE_CONFIG.pricing.options
  .filter((o) => PLAN_LABEL[o.id] && o.price > 0)
  .map((o) => ({
    id: o.id,
    label: PLAN_LABEL[o.id],
    full: usd(o.price),
    offer: usd(Math.round(o.price * (100 - DISCOUNT_OFFER.percent)) / 100),
  }));

/** Email-for-a-discount popup, rendered on the homepage only (app/page.tsx). */
export default function DiscountOffer() {
  return (
    <TimedPopup id="discount" titleId="discount-popup-title">
      {(onSignedUp) => <DiscountContent onSignedUp={onSignedUp} />}
    </TimedPopup>
  );
}

function DiscountContent({ onSignedUp }: { onSignedUp: () => void }) {
  const [signedUp, setSignedUp] = useState(false);

  return (
    <>
      {signedUp ? (
        <h2 id="discount-popup-title" className="sr-only">
          Discount code sent
        </h2>
      ) : (
        <div className="mb-6">
          <p className="eyebrow-sm pr-10">New customer offer</p>
          <h2 id="discount-popup-title" className="display-sm mt-2 pr-10">
            Get {DISCOUNT_OFFER.percent}% off Investigation Flow
          </h2>
          <p className="mt-2 text-body-mid">
            One code, any plan. Use it on your first month, your first year, or a Lifetime license.
          </p>
          {PRICES.length > 0 && (
            <dl className="mt-4 divide-y divide-hairline rounded-md border border-hairline text-sm">
              {PRICES.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-4 py-2">
                  <dt className="text-body">{p.label}</dt>
                  <dd>
                    <span className="mr-2 text-body-mid line-through">{p.full}</span>
                    <span className="font-medium text-ink">{p.offer}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}

      <DiscountForm
        location="home_popup"
        compact
        onSuccess={() => {
          setSignedUp(true);
          onSignedUp();
        }}
      />
    </>
  );
}
