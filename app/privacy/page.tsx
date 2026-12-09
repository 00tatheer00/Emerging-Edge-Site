import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Emerging Edge collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy/" },
};

// TODO(content): have this reviewed before launch.
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>This policy explains how {site.legalName} (&quot;we&quot;, &quot;us&quot;) handles personal information collected through {site.url}.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you give us:</strong> your name, email, company, and project details when you submit our contact form or email us.</li>
        <li><strong>Technical information:</strong> basic, anonymised usage data (such as pages visited and device type) used to improve the website.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your inquiry and discuss your project.</li>
        <li>To provide and improve our services and website.</li>
        <li>To meet legal or regulatory obligations.</li>
      </ul>
      <p>We do not sell your personal information or use it for unrelated marketing without your consent.</p>
      <h2>Service providers</h2>
      <p>Contact form submissions are delivered by email through EmailJS. Our site may embed Google Maps. These providers process data under their own privacy policies.</p>
      <h2>Retention</h2>
      <p>We keep inquiry information only as long as needed to respond and, if we work together, for the duration of our relationship and any legal requirements.</p>
      <h2>Your rights</h2>
      <p>You can ask us to access, correct, or delete the personal information we hold about you by emailing <a href={`mailto:${site.email}`} className="text-ember-600 underline">{site.email}</a>.</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.country}. Email: {site.email}.</p>
    </LegalPage>
  );
}
