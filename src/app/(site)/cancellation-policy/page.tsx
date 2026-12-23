import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/policy-page";

export const metadata = pageMetadata({
  title: "Cancellation Policy",
  description: `Cancellation and refund policy for bookings with ${site.name}.`,
  path: "/cancellation-policy",
});

/* TODO(content): write the real refund rules, e.g. how much is refunded and how many days before travel. */
export default function CancellationPage() {
  return (
    <PolicyPage title="Cancellation Policy" pageKey="policy.cancellation">
      <p>We understand plans change. This page explains how cancellations and refunds work.</p>
      <h2>How to cancel</h2>
      <p>
        Contact us by phone, WhatsApp or email with your booking reference number. Your cancellation is effective from the
        time we receive it.
      </p>
      <h2>Refunds</h2>
      <p>
        Refund terms depend on your booking. Please ask us for the terms that apply to you before you pay the {site.advancePercent}% advance.
      </p>
      <h2>Changes to bookings</h2>
      <p>We will try to accommodate date or vehicle changes, subject to availability. Any change in fare will be confirmed before it applies.</p>
      <h2>Cancellation by us</h2>
      <p>If we must cancel a confirmed booking, we will offer an alternative vehicle or a full refund of the amount you paid.</p>
    </PolicyPage>
  );
}
