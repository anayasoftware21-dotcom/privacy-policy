import Image from "next/image";
import Link from "next/link";

export default function XEarnifyTermsContent() {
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
          <Link href="/xearnify/terms-of-service" className="nav-btn nav-btn-primary">
            Terms of Service
          </Link>
        </nav>
      </header>

      {/* Hero Header */}
      <section className="hero-card">
        <div className="badge-tag">
          <span className="dot"></span> Official User Agreement
        </div>
        <h1 className="hero-title">Terms of Service for XEarnify</h1>
        <p className="hero-subtitle">
          Please read these Terms of Service carefully before downloading, registering,
          or using the <strong>XEarnify</strong> mobile application operated by{" "}
          <strong>Anaya Software</strong>.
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
            <span className="meta-label">Effective Date</span>
            <span className="meta-value">October 2026</span>
          </div>
        </div>
      </section>

      {/* Main Terms of Service Content */}
      <main className="policy-card">
        {/* Section 1 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> Acceptance of Terms
          </h2>
          <p className="policy-text">
            By creating an account, accessing, or using XEarnify (&quot;the App&quot;),
            you acknowledge that you have read, understood, and agreed to be legally
            bound by these Terms of Service (&quot;Terms&quot;) and our Privacy Policy.
            If you do not agree to these Terms, you must immediately cease using the App.
          </p>
        </section>

        {/* Section 2 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> Eligibility & Account Registration
          </h2>
          <p className="policy-text">
            To use XEarnify, you must meet the following criteria:
          </p>
          <ul className="policy-list">
            <li>You must be at least 13 years of age (or the minimum legal age required in your country).</li>
            <li>You must register using a legitimate and active Google Account.</li>
            <li>You must provide accurate, truthful, and up-to-date information at all times.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> Strictly Prohibited Activities (Fair Play Policy)
          </h2>
          <p className="policy-text">
            XEarnify enforces a strict zero-tolerance fraud policy. The following actions are
            strictly prohibited and will result in immediate and permanent account termination,
            hardware device blacklisting, and complete forfeiture of all accumulated coins:
          </p>
          <ul className="policy-list">
            <li>
              <strong>Multiple Accounts:</strong> Creating more than one account per individual or
              operating multiple accounts on the same physical mobile device.
            </li>
            <li>
              <strong>Emulators & Virtual Devices:</strong> Accessing the App via Android emulators
              (e.g. Bluestacks, Nox, LDPlayer), virtual environments (e.g. Parallel Space, Dual Apps),
              or rooted devices with modified system signatures.
            </li>
            <li>
              <strong>VPN & Proxy Manipulation:</strong> Using VPNs, proxy servers, TOR, or spoofing
              GPS/IP addresses to circumvent geographical restrictions or fraudulently unlock higher-tier
              country offers.
            </li>
            <li>
              <strong>Automated Scripts:</strong> Utilizing bots, macros, autoclickers, or any
              automated software to interact with the App, watch ads, or submit fake offerwall completions.
            </li>
            <li>
              <strong>Self-Referral Fraud:</strong> Referring yourself using temporary emails, secondary
              devices, or manipulating referral links.
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">4</span> Virtual Coins & Earning Mechanism
          </h2>
          <p className="policy-text">
            Users earn virtual &quot;Coins&quot; by completing authorized activities within the App,
            including surveys, offerwall missions, daily check-ins, rewarded videos, and referral commissions.
          </p>
          <ul className="policy-list">
            <li>Coins have no direct cash value and do not represent fiat currency or property outside the App.</li>
            <li>Coins cannot be transferred, sold, or exchanged between different user accounts.</li>
            <li>
              If an offerwall partner (e.g. TimeWall, CPX, PubScale) reports a chargeback or invalidates
              a completed task due to fraud, Anaya Software reserves the right to deduct the corresponding
              coins from your account balance.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">5</span> Rewards & Redemption (Payouts)
          </h2>
          <p className="policy-text">
            Coins may be redeemed for digital rewards (e.g. Google Play gift cards, UPI transfers, or
            voucher codes) once the minimum threshold specified in the App is reached.
          </p>
          <ul className="policy-list">
            <li>
              <strong>Processing Timeline:</strong> Redemptions are subject to standard automated and
              manual security verification. Legitimate requests are typically processed within 24 to 48 hours.
            </li>
            <li>
              <strong>Accurate Details:</strong> You are solely responsible for providing accurate payout
              details (such as your correct UPI ID, phone number, or email). Anaya Software is not
              responsible for rewards delivered to incorrect details provided by the user.
            </li>
            <li>
              <strong>Rejection & Refunds:</strong> In the rare event that a reward cannot be fulfilled,
              your coins will be automatically credited back to your account balance.
            </li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">6</span> Intellectual Property Rights
          </h2>
          <p className="policy-text">
            All content, visual interfaces, graphics, design, logos, and code within XEarnify are the
            exclusive intellectual property of <strong>Anaya Software</strong>. You may not copy,
            decompile, reverse-engineer, or distribute any part of the App without prior written consent.
          </p>
        </section>

        {/* Section 7 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">7</span> Disclaimer of Warranties & Limitation of Liability
          </h2>
          <p className="policy-text">
            XEarnify is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without
            warranties of any kind, whether express or implied. Anaya Software shall not be liable for
            any indirect, incidental, or consequential damages resulting from the use or inability to
            use the service, including third-party offerwall downtime or survey disqualifications.
          </p>
        </section>

        {/* Section 8 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">8</span> Termination of Account
          </h2>
          <p className="policy-text">
            Anaya Software reserves the right to suspend or permanently terminate any account that
            violates these Terms or engages in behavior deemed detrimental to the service, other users,
            or our commercial partners, without prior notice.
          </p>
        </section>

        {/* Section 9 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">9</span> Contact Us
          </h2>
          <p className="policy-text">
            If you have questions, inquiries, or concerns regarding these Terms of Service,
            please contact our support desk:
          </p>

          <div className="contact-box">
            <h4>Anaya Software Developer Support</h4>
            <p>For questions related to XEarnify Terms of Service and user agreements:</p>
            <a href="mailto:support@anayasoftware.in" className="contact-email">
              support@anayasoftware.in
            </a>
          </div>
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
          <a
            href="https://play.google.com/store/apps/details?id=com.anayasoftware.xearnify"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Google Play
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} Anaya Software. All rights reserved.
          XEarnify is developed and published by Anaya Software.
        </p>
      </footer>
    </div>
  );
}
