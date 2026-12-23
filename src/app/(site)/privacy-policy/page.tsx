import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/policy-page";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  path: "/privacy-policy",
});

/* TODO(content): confirm how long enquiry records are kept. */
export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" pageKey="policy.privacy">
      <p>
        {site.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what information we collect when
        you use this website or contact us, and how we use it.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you enter in our enquiry forms: name, mobile number, email, travel dates, pickup and destination, number of passengers and any message.</li>
        <li>For airport transfers, optional flight details you choose to share.</li>
        <li>For corporate enquiries, your company name and contact details.</li>
        <li>Basic technical information such as your IP address, used only to protect our forms from spam and abuse.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and send you a quotation.</li>
        <li>To arrange and manage your booking.</li>
        <li>To contact you by phone, WhatsApp or email about your trip.</li>
      </ul>
      <p>We do not sell your personal information. We share it only with the driver or partner needed to complete your trip.</p>
      <h2>WhatsApp</h2>
      <p>
        If you choose to continue on WhatsApp, your conversation is also subject to WhatsApp&apos;s own privacy policy.
      </p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry and booking records for as long as needed for our business and legal obligations.</p>
      <h2>Your choices</h2>
      <p>You can ask us to update or delete your details at any time by contacting us.</p>
    </PolicyPage>
  );
}
