import Image from "next/image";
import Link from "next/link";
import DeleteAccountForm from "./DeleteAccountForm";

export const metadata = {
  title: "Delete Account & Data - XEarnify | Anaya Software",
  description: "Request account and data deletion for XEarnify mobile application.",
};

export default function XEarnifyDeleteAccountPage() {
  return (
    <div className="page-container">
      {/* Site Header */}
      <header className="site-header">
        <div className="brand-wrapper">
          <Image
            src="/xearnify-icon.png"
            alt="XEarnify Logo"
            width={42}
            height={42}
            className="brand-logo"
            style={{ borderRadius: "10px" }}
            priority
          />
          <div>
            <div className="brand-title">XEarnify</div>
            <div className="brand-sub">Anaya Software</div>
          </div>
        </div>
        <nav className="nav-links">
          <Link href="/xearnify/privacy-policy" className="nav-btn">
            Privacy Policy
          </Link>
          <Link href="/xearnify/terms-of-service" className="nav-btn">
            Terms of Service
          </Link>
        </nav>
      </header>

      {/* Hero Header */}
      <section className="hero-card">
        <div className="badge-tag">
          <span className="dot"></span> Account & Data Management
        </div>
        <h1 className="hero-title">Account & Data Deletion Request</h1>
        <p className="hero-subtitle">
          In compliance with Google Play Store User Data policies, XEarnify provides
          users with complete control over their personal data, including the option
          to request permanent account and data deletion online.
        </p>

        <div className="meta-grid">
          <div className="meta-item">
            <span className="meta-label">Application</span>
            <span className="meta-value">XEarnify</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Package Name</span>
            <span className="meta-value">com.anayasoftware.xearnify</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Developer</span>
            <span className="meta-value">Anaya Software</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Processing Time</span>
            <span className="meta-value">Within 7 Business Days</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="policy-card">
        {/* Section 1: Interactive Form */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> Submit Account Deletion Request
          </h2>
          <p className="policy-text">
            Enter your registered Google Account email below to submit an automated request.
            Your account and all associated personal data will be permanently wiped from our
            servers within 7 business days.
          </p>

          {/* Interactive Form Component with Success Popup */}
          <DeleteAccountForm />

          <div style={{ marginTop: "24px" }}>
            <h3 style={{ fontSize: "0.95rem", color: "var(--text-main)", marginBottom: "6px" }}>
              Alternative Method:
            </h3>
            <p className="policy-text" style={{ fontSize: "0.88rem" }}>
              You may also send an email directly to{" "}
              <a href="mailto:support@anayasoftware.in?subject=Account%20Deletion%20Request%20-%20XEarnify">
                support@anayasoftware.in
              </a>{" "}
              from your registered email address with the subject line <em>&quot;Account Deletion Request - XEarnify&quot;</em>.
            </p>
          </div>
        </section>

        {/* Section 2: Data Deleted */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> What Data Will Be Deleted
          </h2>
          <p className="policy-text">
            Upon processing your deletion request, the following information will be permanently purged from our systems:
          </p>
          <ul className="policy-list">
            <li>Google Account profile data (name, email address, avatar photo).</li>
            <li>Firebase Authentication record and unique UID.</li>
            <li>Accumulated coin balance, earnings, and level progress.</li>
            <li>Coin transaction history, completed task records, and milestone achievements.</li>
            <li>Device binding records and push notification FCM tokens.</li>
          </ul>
        </section>

        {/* Section 3: Important Notice */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> Important Notes on Deletion
          </h2>
          <ul className="policy-list">
            <li>
              <strong>Irreversible Action:</strong> Account deletion is permanent and cannot be undone. Once deleted, your remaining coin balance and VIP tier benefits cannot be restored.
            </li>
            <li>
              <strong>Uncompleted Redemptions:</strong> If you have pending payout redemptions, please allow them to complete or cancel them before requesting deletion.
            </li>
            <li>
              <strong>Data Retention for Compliance:</strong> Anonymized transaction records may be retained temporarily where strictly required to satisfy tax, legal, or financial auditing requirements.
            </li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-links">
          <Link href="/xearnify/privacy-policy" className="footer-link">
            Privacy Policy
          </Link>
          <span style={{ color: "var(--text-muted)" }}>•</span>
          <Link href="/xearnify/terms-of-service" className="footer-link">
            Terms of Service
          </Link>
          <span style={{ color: "var(--text-muted)" }}>•</span>
          <Link href="/xearnify/delete-account" className="footer-link">
            Delete Account
          </Link>
        </div>
        <p>
          © {new Date().getFullYear()} Anaya Software. All rights reserved.
          XEarnify is developed and published by Anaya Software.
        </p>
      </footer>
    </div>
  );
}
