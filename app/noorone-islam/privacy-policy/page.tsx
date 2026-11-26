import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/src/components/privacy/PrivacyPolicyPage";
import { nooroneIslamPrivacyPolicy } from "@/src/data/nooroneIslamPrivacy";
import "@/app/privacy/privacy.css";
import "./privacy-policy.css";

const canonical = "/noorone-islam/privacy-policy";
const title = "NoorOne Islam Privacy Policy — Draft";

export const metadata: Metadata = {
  title,
  description: nooroneIslamPrivacyPolicy.summary,
  alternates: { canonical },
  openGraph: {
    title,
    description: nooroneIslamPrivacyPolicy.summary,
    url: canonical,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description: nooroneIslamPrivacyPolicy.summary,
  },
  // Keep the unfinished policy out of search results until SDKs are verified.
  robots: { index: false, follow: true },
};

export default function NoorOneIslamPrivacyPolicyPage() {
  return (
    <div className="noorone-privacy">
      <aside className="noorone-policy-notice" aria-labelledby="policy-status">
        <div className="container">
          <h2 id="policy-status">Draft — not yet effective</h2>
          <p>
            Third-party diagnostic services and their data practices are awaiting
            verification. This page is not yet a finalized privacy policy for
            Google Play submission.
          </p>
        </div>
      </aside>
      <PrivacyPolicyPage policy={nooroneIslamPrivacyPolicy} />
    </div>
  );
}
