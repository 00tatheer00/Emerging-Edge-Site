import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the Emerging Edge website.",
  alternates: { canonical: "/terms/" },
};

// TODO(content): have this reviewed before launch.
export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using {site.url} you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2>Use of the website</h2>
      <p>The content of this website is for general information about our services. It may change without notice and does not constitute a binding offer.</p>
      <h2>Intellectual property</h2>
      <p>All content on this website, including text, graphics, logos and code, is owned by {site.legalName} unless stated otherwise, and may not be reproduced without permission.</p>
      <h2>Project agreements</h2>
      <p>Any services we provide are governed by a separate written agreement or proposal, which takes precedence over these terms.</p>
      <h2>Third-party links</h2>
      <p>We are not responsible for the content or practices of websites we link to.</p>
      <h2>Limitation of liability</h2>
      <p>The website is provided &quot;as is&quot;. To the extent permitted by law, we are not liable for any loss arising from its use.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of {site.address.country}.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`} className="text-ember-600 underline">{site.email}</a>.</p>
    </LegalPage>
  );
}
