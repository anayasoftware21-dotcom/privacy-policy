import Image from "next/image";
import Link from "next/link";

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
          to request permanent account deletion.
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
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> How to Request Account Deletion
          </h2>
          <p className="policy-text">
            If you wish to delete your XEarnify account and erase all associated data,
            you can do so easily by submitting a request through either of the methods below:
          </p>

          <div className="contact-box" style={{ marginTop: "18px" }}>
            <h4>Option A: Send Email Request (Recommended)</h4>
            <p>Send an email from the Google email address registered with your XEarnify account:</p>
            <p style={{ marginTop: "6px" }}>
              <strong>To:</strong>{" "}
              <a href="mailto:support@anayasoftware.in?subject=Account%20Deletion%20Request%20-%20XEarnify" className="contact-email">
                support@anayasoftware.in
              </a>
            </p>
            <p style={{ marginTop: "4px" }}>
              <strong>Subject:</strong> Account Deletion Request - XEarnify
            </p>
            <p style={{ marginTop: "4px" }}>
              <strong>Body:</strong> Please include your registered Google Email and your User ID (visible in the app Profile screen).
            </p>
          </div>

          <div className="contact-box" style={{ marginTop: "18px" }}>
            <h4>Option B: In-App Support</h4>
            <p>
              Open XEarnify &gt; Profile Tab &gt; Contact Us, and send a message with the topic &quot;Account Deletion&quot;.
            </p>
          </div>
        </section>

        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> What Data Will Be Deleted
          </h2>
          <p className="policy-text">
            Upon processing your verified deletion request, the following information will be permanently purged from our systems:
          </p>
          <ul className="policy-list">
            <li>Google Account profile data (name, email address, avatar photo).</li>
            <li>Firebase Authentication record and unique UID.</li>
            <li>Accumulated coin balance, earnings, and level progress.</li>
            <li>Coin transaction history, completed task records, and milestone achievements.</li>
            <li>Device binding records and push notification FCM tokens.</li>
          </ul>
        </section>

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
              <strong>Data Retention for Compliance:</strong> Anonymized transaction records may be retained temporarily where required to satisfy tax, legal, or financial auditing requirements.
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
