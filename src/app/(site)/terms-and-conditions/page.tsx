import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/policy-page";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `Terms and conditions for bookings with ${site.name}.`,
  path: "/terms-and-conditions",
});

/* TODO(content): describe balance payment and accepted payment methods. */
export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions" pageKey="policy.terms">
      <p>By sending an enquiry or making a booking with {site.name}, you agree to the following terms.</p>
      <h2>Enquiries and quotations</h2>
      <ul>
        <li>An enquiry is not a confirmed booking. A booking is confirmed only after we confirm it to you.</li>
        <li>Quotations are valid for the dates, route and vehicle stated in them.</li>
        <li>Prices shown on the website as &quot;Request a Quote&quot; are confirmed only in a written quotation.</li>
      </ul>
      <h2>Payments</h2>
      <p>
        <strong>{site.advancePercent}% of the total fare must be paid in advance to confirm a booking.</strong> Please ask us about the
        balance and accepted payment methods when you book.
      </p>
      <h2>Charges not included</h2>
      <p>Unless your quotation says otherwise, tolls, parking, state permits and entry tickets are charged as applicable.</p>
      <h2>Travel</h2>
      <ul>
        <li>Please be ready at the pickup point at the agreed time.</li>
        <li>Changes to the route or extra stops may change the fare.</li>
        <li>Delays caused by traffic, weather, road closures or events beyond our control are not our responsibility, but we will always do our best to keep you on schedule.</li>
        <li>Passengers are responsible for their own luggage and belongings.</li>
      </ul>
      <h2>Cancellations</h2>
      <p>
        There is no refund if you cancel, but you can postpone or extend your travel date. See our{" "}
        <a href="/cancellation-policy">Cancellation Policy</a>.
      </p>
    </PolicyPage>
  );
}
