import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Contact Us & Support - XEarnify | Anaya Software",
  description: "Official Help Center and 24/7 Customer Support for XEarnify rewards platform by Anaya Software.",
};

export default function XEarnifyContactUsPage() {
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
          <span className="dot"></span> Official Help & Support Desk
        </div>
        <h1 className="hero-title">Contact Us & Customer Support</h1>
        <p className="hero-subtitle">
          Have questions about your XCoins balance, pending offerwall tasks, or payout redemptions?
          Our dedicated developer support team is here to assist you.
        </p>

        <div className="meta-grid">
          <div className="meta-item">
            <span className="meta-label">Application</span>
            <span className="meta-value">XEarnify</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Developer</span>
            <span className="meta-value">Anaya Software</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Primary Email</span>
            <span className="meta-value">support@anayasoftware.in</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Response Time</span>
            <span className="meta-value">Within 24–48 Hours</span>
          </div>
        </div>
      </section>

      {/* Main Support Content */}
      <main className="policy-card">

        {/* Section 1: Quick Support Cards */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> Direct Support Channels
          </h2>
          <p className="policy-text">
            Choose your preferred channel below to reach our official customer support team:
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "16px",
              marginTop: "20px",
            }}
          >
            {/* Email Support Card */}
            <div
              style={{
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-md)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#2563eb",
                    backgroundColor: "#eff6ff",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    marginBottom: "8px",
                  }}
                >
                  ✉️ Email Support (Fast)
                </span>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "4px" }}>
                  support@anayasoftware.in
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                  Best for payment queries, redeem status checks, account recovery, and partnership inquiries.
                </p>
              </div>

              <a
                href="mailto:support@anayasoftware.in?subject=XEarnify%20App%20Support%20Request"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 16px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  textDecoration: "none",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                Send Email Now ➔
              </a>
            </div>

            {/* Telegram Channel Card */}
            <div
              style={{
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-md)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "#0891b2",
                    backgroundColor: "#ecfeff",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    marginBottom: "8px",
                  }}
                >
                  📢 Community & Giveaways
                </span>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "4px" }}>
                  Telegram: @XEarnifyOfficial
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                  Get instant updates on new high-paying offers, daily promo codes, maintenance alerts, and payout proofs.
                </p>
              </div>

              <a
                href="https://t.me/XEarnifyOfficial"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 16px",
                  backgroundColor: "#0284c7",
                  color: "#ffffff",
                  textDecoration: "none",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                Join Telegram Channel ➔
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Frequently Asked Questions (FAQ) */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> Common Help Topics
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "16px" }}>
            <div
              style={{
                padding: "16px",
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "6px" }}>
                💰 When will my Redeem / Withdrawal request be completed?
              </h4>
              <p style={{ fontSize: "0.88rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                All redeem requests (UPI, Paytm, Gift Vouchers) are verified by our team to protect against fraud. Verification and payout processing usually takes between <strong>24 to 48 business hours</strong>. You can check the live status anytime in the app under <em>Redeem History</em>.
              </p>
            </div>

            <div
              style={{
                padding: "16px",
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "6px" }}>
                ⏳ Why are my Offerwall coins (PubScale / TimeWall / CPX) not credited?
              </h4>
              <p style={{ fontSize: "0.88rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                Certain partner apps and high-paying surveys require the offerwall partner to verify task completion. Most offers credit instantly, but some can take up to 2–6 hours. If coins are still missing, open the partner offerwall inside XEarnify and tap <strong>&quot;Reward Status / Support&quot;</strong> on that specific task.
              </p>
            </div>

            <div
              style={{
                padding: "16px",
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "6px" }}>
                🔒 Multiple Accounts &amp; Anti-Fraud Policy
              </h4>
              <p style={{ fontSize: "0.88rem", color: "var(--text-body)", lineHeight: 1.6 }}>
                To maintain fair rewards for all honest earners, XEarnify strictly enforces a <strong>one-account-per-device rule</strong>. Use of VPNs, automated scripts, emulators, or multiple duplicate accounts will result in immediate disqualification and account suspension.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Helpful Details for Faster Support */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> What to Include in Your Email
          </h2>
          <p className="policy-text">
            To help our support agents resolve your query as quickly as possible, please include:
          </p>
          <ul className="policy-list">
            <li>Your registered <strong>Google Account email address</strong>.</li>
            <li>Your <strong>User UID</strong> (visible under the Profile Screen in XEarnify).</li>
            <li>A clear screenshot of the issue (e.g., offerwall reward status, transaction receipt, or error message).</li>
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
          <Link href="/xearnify/contact-us" className="footer-link">
            Contact Us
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
