import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/policy-page";

export const metadata = pageMetadata({
  title: "Cancellation Policy",
  description: `Bookings with ${site.name} are not refunded if you cancel, but you can postpone or extend your travel date.`,
  path: "/cancellation-policy",
});

export default function CancellationPage() {
  return (
    <PolicyPage title="Cancellation Policy" pageKey="policy.cancellation">
      <p>
        <strong>There is no refund if you cancel your booking. You can postpone or extend your travel date instead.</strong>
      </p>
      <h2>Postponing or extending your trip</h2>
      <p>
        <strong>Tell us at least {site.dateChangeDays} days before your trip</strong> by phone, WhatsApp or email, with the new dates
        you want. New dates depend on vehicle availability. We will confirm any change in fare with you before it applies.
      </p>
      <h2>If you cancel</h2>
      <p>The {site.advancePercent}% advance and any other amount you have paid will not be refunded.</p>
      <h2>Cancellation by us</h2>
      <p>If we must cancel a confirmed booking, we will offer an alternative vehicle or a full refund of the amount you paid.</p>
    </PolicyPage>
  );
}
