import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import styles from "../../astrosage/delete/page.module.css";

const title = "WordFall Account Deletion Request";
const description = `Delete your WordFall account and online data in the app, or by emailing ${siteConfig.companyName}. You do not need the app installed to request deletion.`;
const canonical = "/wordfall/delete";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function WordFallDeletionPage() {
  const { supportEmail } = siteConfig;
  const requestHref = `mailto:${supportEmail}?subject=${encodeURIComponent(title)}`;

  return (
    <div className={styles.page}>
      <div className={`container ${styles.content}`}>
        <section className={styles.intro} aria-labelledby="deletion-title">
          <div className={styles.app}>
            <div>
              <p className={styles.appName}>WordFall for Android</p>
              <p>{siteConfig.companyName}</p>
            </div>
          </div>
          <h1 id="deletion-title">Request Account Deletion</h1>
          <p className={styles.lede}>
            Delete your WordFall account, online backup, and leaderboard scores.
            If you no longer have the app installed, you can send your request by
            email.
          </p>
        </section>

        <section className={styles.request} aria-labelledby="request-heading">
          <div className={styles.instructions}>
            <h2 id="request-heading">How to delete your account</h2>
            <p>If you have the app:</p>
            <ol>
              <li>Open WordFall and go to <strong>Settings</strong>.</li>
              <li>Choose <strong>Delete Account</strong>.</li>
            </ol>
            <p>Without the app:</p>
            <ol>
              <li>Email the support address shown on this page.</li>
              <li>Use the subject <strong>{title}</strong>.</li>
              <li>
                Send the request from the Google email address you used to sign
                in to WordFall.
              </li>
              <li>Our support team may contact you to verify account ownership.</li>
              <li>After verification, we’ll process your deletion request.</li>
            </ol>
          </div>
          <div className={styles.contact}>
            <h3>Send your request by email</h3>
            <a className={`button ${styles.cta}`} href={requestHref} aria-describedby="email-help">
              <Mail size={19} aria-hidden="true" />
              Request Account Deletion
            </a>
            <p id="email-help">
              This opens an email draft. If your email app doesn’t open, copy the
              support address and follow the steps on this page.
            </p>
            <p className={styles.email}>{supportEmail}</p>
          </div>
        </section>

        <div className={styles.details}>
          <section className={styles.card} aria-labelledby="deleted-heading">
            <h2 id="deleted-heading">What data will be deleted</h2>
            <p>Deletion covers your WordFall account and its online data, including:</p>
            <ul>
              <li>Sign-in account details (name, email address, profile picture link, and user identifier)</li>
              <li>Backed-up coin balance, owned skins, and selected skins</li>
              <li>Leaderboard nickname and scores</li>
            </ul>
            <p>
              Coins, skins, and progress stored on your phone are not removed.
              Clear the app’s storage or uninstall the app to remove them.
              Deleting your WordFall account does not delete your personal Google
              account.
            </p>
          </section>

          <div className={styles.followUp}>
            <section className={styles.card} aria-labelledby="retention-heading">
              <h2 id="retention-heading"><ShieldCheck size={20} aria-hidden="true" /> Data retention</h2>
              <p>
                Account, backup, and leaderboard records are kept until you delete
                your account or ask us to delete them. Signing out does not delete
                them.
              </p>
              <p>
                Google Play keeps its own records of coin pack purchases under
                Google’s privacy policy.
              </p>
            </section>
          </div>
        </div>

        <Link href="/privacy/wordfall" className={`arrow-link ${styles.privacy}`}>
          WordFall Privacy Policy <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
