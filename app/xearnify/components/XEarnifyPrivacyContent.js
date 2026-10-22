import Image from "next/image";
import Link from "next/link";

export default function XEarnifyPrivacyContent() {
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
          <Link href="/xearnify/privacy-policy" className="nav-btn nav-btn-primary">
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
          <span className="dot"></span> Official Legal Document
        </div>
        <h1 className="hero-title">Privacy Policy for XEarnify</h1>
        <p className="hero-subtitle">
          Your privacy is extremely important to us. This Privacy Policy describes how{" "}
          <strong>Anaya Software</strong> collects, uses, and protects your
          information when you download, install, and use the{" "}
          <strong>XEarnify</strong> mobile application.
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
            <span className="meta-label">Last Updated</span>
            <span className="meta-value">October 2026</span>
          </div>
        </div>
      </section>

      {/* Main Privacy Policy Content */}
      <main className="policy-card">
        {/* Section 1 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> Introduction & Overview
          </h2>
          <p className="policy-text">
            Welcome to <strong>XEarnify</strong>, a rewards and engagement platform developed
            and published by <strong>Anaya Software</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
            This Privacy Policy applies to the XEarnify mobile application available
            on the Google Play Store (Package ID: <code>com.anayasoftware.xearnify</code>).
          </p>
          <p className="policy-text">
            By downloading, installing, or logging into XEarnify, you consent to the collection
            and use of your information in accordance with this policy. If you do not agree with
            any aspect of this policy, please do not use our application.
          </p>
        </section>

        {/* Section 2 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> Information We Collect
          </h2>
          <p className="policy-text">
            To provide rewards, prevent fraudulent activity, and facilitate payout redemptions,
            XEarnify collects the following essential information:
          </p>
          <ul className="policy-list">
            <li>
              <strong>Google Account Information:</strong> When you sign in using Google Sign-In,
              we collect your verified email address, display name, profile avatar URL, and
              Firebase Authentication User Identifier (UID).
            </li>
            <li>
              <strong>Device Identifiers & Security Data:</strong> We collect your hardware device
              model, operating system version, and a unique device fingerprint for security and
              anti-fraud validation to enforce our strictly monitored one-account-per-device rule.
            </li>
            <li>
              <strong>IP Address & Regional Data:</strong> We collect your IP address solely to
              identify your geographic region and deliver relevant country-tier rewards and localized
              offerwalls.
            </li>
            <li>
              <strong>Push Notification Token:</strong> We generate and store a Google Firebase
              Cloud Messaging (FCM) registration token on your device to notify you when your coins
              are credited, payouts are completed, or new daily reward milestones are unlocked.
            </li>
            <li>
              <strong>Activity & Transaction Records:</strong> We maintain records of coin history,
              completed tasks, referral bonuses, and payout redemptions.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> How We Use Your Information
          </h2>
          <p className="policy-text">
            We use the information collected strictly for legitimate business purposes:
          </p>
          <ul className="policy-list">
            <li>To authenticate your identity and maintain your personal reward account.</li>
            <li>To credit virtual coins earned from completed tasks, surveys, offerwalls, and ads.</li>
            <li>To calculate and disburse referral commissions and VIP promoter bonuses.</li>
            <li>To process your requested payout redemptions (e.g. Google Play vouchers, UPI, digital codes).</li>
            <li>
              To detect, prevent, and mitigate fraud, multiple accounts, emulator abuse, VPN exploitation,
              and unauthorized automation.
            </li>
            <li>To send important push notifications about your account, transactions, and security updates.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">4</span> Third-Party Service Providers & Offerwalls
          </h2>
          <p className="policy-text">
            XEarnify integrates trusted third-party SDKs and partner offerwalls that allow users
            to complete interactive tasks and surveys for reward coins. These partners operate
            under their respective privacy policies:
          </p>
          <ul className="policy-list">
            <li>
              <strong>Google Play Services & Firebase:</strong> For authentication, Firestore database,
              Cloud Functions, and Firebase Cloud Messaging (FCM).{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                Google Privacy Policy
              </a>
            </li>
            <li>
              <strong>Unity Ads:</strong> For delivering opt-in rewarded video advertisements.{" "}
              <a href="https://unity.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                Unity Privacy Policy
              </a>
            </li>
            <li>
              <strong>TimeWall (MakeOpinion UG):</strong> For rewarded surveys, micro-tasks, and offers.{" "}
              <a href="https://timewall.io/privacy" target="_blank" rel="noopener noreferrer">
                TimeWall Privacy Policy
              </a>
            </li>
            <li>
              <strong>CPX Research:</strong> For market research surveys.{" "}
              <a href="https://cpx-research.com/privacy" target="_blank" rel="noopener noreferrer">
                CPX Research Privacy Policy
              </a>
            </li>
            <li>
              <strong>PubScale (GreedyGame):</strong> For interactive offerwalls and rewarded missions.{" "}
              <a href="https://greedygame.com/privacy-policy" target="_blank" rel="noopener noreferrer">
                PubScale Privacy Policy
              </a>
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">5</span> Data Security & Storage
          </h2>
          <p className="policy-text">
            Your data is stored securely on Google Cloud Platform and Firebase infrastructure
            using industry-standard encryption in transit (HTTPS/TLS) and encryption at rest.
            We do not sell, rent, or trade your personal information to any third parties for
            direct marketing purposes.
          </p>
        </section>

        {/* Section 6 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">6</span> User Rights & Account Deletion
          </h2>
          <p className="policy-text">
            In accordance with Google Play Data Safety standards, you have the right to request
            the complete deletion of your XEarnify account and all associated personal data at any time.
          </p>
          <p className="policy-text">
            To request permanent deletion of your account and data, simply send an email from your
            registered Google account to <strong>support@anayasoftware.in</strong> with the subject
            line <em>&quot;Account Deletion Request - XEarnify&quot;</em>. All identifying data will
            be securely deleted from our databases within 7 business days.
          </p>
        </section>

        {/* Section 7 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">7</span> Children&apos;s Privacy
          </h2>
          <p className="policy-text">
            XEarnify is not intended for children under 13 years of age. We do not knowingly collect
            personally identifiable information from children under 13. If you become aware that a child
            has provided us with personal information, please contact us immediately, and we will promptly
            remove such data from our servers.
          </p>
        </section>

        {/* Section 8 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">8</span> Changes to This Privacy Policy
          </h2>
          <p className="policy-text">
            We may update our Privacy Policy periodically to reflect changes in our legal requirements
            or application features. Updates will be published directly on this page with an updated
            &quot;Last Updated&quot; timestamp.
          </p>
        </section>

        {/* Section 9 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">9</span> Contact Us
          </h2>
          <p className="policy-text">
            If you have any questions or feedback regarding this Privacy Policy or your data,
            please reach out to us:
          </p>

          <div className="contact-box">
            <h4>Anaya Software Developer Support</h4>
            <p>For questions related to XEarnify, privacy practices, or data deletion inquiries:</p>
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
