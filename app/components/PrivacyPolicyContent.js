import Image from "next/image";
import Link from "next/link";

export default function PrivacyPolicyContent() {
  return (
    <div className="page-container">
      {/* Site Header */}
      <header className="site-header">
        <div className="brand-wrapper">
          <Image
            src="/logo.png"
            alt="Sweet Arrow Logo"
            width={42}
            height={42}
            className="brand-logo"
            priority
          />
          <div>
            <div className="brand-title">Sweet Arrow</div>
            <div className="brand-sub">Anaya Software</div>
          </div>
        </div>
        <nav className="nav-links">
          <Link href="/" className="nav-btn">
            Home
          </Link>
          <Link href="/privacy-policy" className="nav-btn nav-btn-primary">
            Privacy Policy
          </Link>
        </nav>
      </header>

      {/* Hero Header */}
      <section className="hero-card">
        <div className="badge-tag">
          <span className="dot"></span> Official Legal Document
        </div>
        <h1 className="hero-title">Privacy Policy for Sweet Arrow</h1>
        <p className="hero-subtitle">
          Your privacy is important to us. This Privacy Policy describes how{" "}
          <strong>Anaya Software</strong> collects, uses, and discloses
          information when you download, install, and play the{" "}
          <strong>Sweet Arrow</strong> mobile game.
        </p>

        <div className="meta-grid">
          <div className="meta-item">
            <span className="meta-label">Application</span>
            <span className="meta-value">Sweet Arrow</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Package Name</span>
            <span className="meta-value">com.anayasoftware.sweetarrow</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Developer</span>
            <span className="meta-value">Anaya Software</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Last Updated</span>
            <span className="meta-value">September 29, 2026</span>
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
            Welcome to <strong>Sweet Arrow</strong>, a casual grid puzzle game developed
            and published by <strong>Anaya Software</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
            This Privacy Policy applies to the Sweet Arrow mobile application available
            on the Google Play Store (Package ID: <code>com.anayasoftware.sweetarrow</code>).
          </p>
          <p className="policy-text">
            By installing or playing Sweet Arrow, you agree to the collection and use of
            information in accordance with this policy. If you do not agree with any part
            of this policy, please do not use the application.
          </p>
        </section>

        {/* Section 2 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> Information We Collect
          </h2>
          <p className="policy-text">
            We are committed to user privacy. We design our games so that you can enjoy
            them without giving up your personal identity:
          </p>
          <ul className="policy-list">
            <li>
              <strong>No Personal Account Required:</strong> You do not need to create
              an account, sign up with social media, or provide your real name, email,
              address, or phone number to play the game.
            </li>
            <li>
              <strong>Game Progress Data:</strong> Your high scores, completed levels,
              sound preferences, theme settings, and in-game virtual currency (Sweet Coins)
              are saved locally on your device via standard local storage
              (SharedPreferences). This data stays on your phone and is not uploaded to our
              servers.
            </li>
            <li>
              <strong>Device & Technical Diagnostics:</strong> When using the app,
              standard non-personally identifiable diagnostic information may be
              automatically collected by integrated third-party SDKs (such as device model,
              operating system version, device language, battery state, and IP address for
              coarse regional ad serving).
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> Advertising & Third-Party SDKs
          </h2>
          <p className="policy-text">
            Sweet Arrow is supported by advertising to allow us to offer the game for
            free. We integrate trusted third-party advertising partners:
          </p>

          <div className="badge-row">
            <div className="service-pill">
              <span className="dot"></span> Google AdMob
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google Play Services
            </div>
            <div className="service-pill">
              <span className="dot"></span> Firebase Crashlytics
            </div>
          </div>

          <div className="highlight-box">
            <h4>Google AdMob (Google LLC)</h4>
            <p>
              We display banner, interstitial, and rewarded video ads served by Google AdMob.
              AdMob may collect and process device identifiers (such as the Google
              Advertising ID - GAID) and usage metrics to deliver contextual or personalized
              advertisements and prevent ad fraud.
            </p>
          </div>

          <p className="policy-text">
            For more details on how Google uses information from sites or apps that use
            their services, please review the{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy & Terms Policy
            </a>
            .
          </p>
        </section>

        {/* Section 4 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">4</span> Managing Your Ad Choices (Opt-Out)
          </h2>
          <p className="policy-text">
            You have full control over personalized advertising on your Android device:
          </p>
          <ul className="policy-list">
            <li>
              Go to your Android device&apos;s <strong>Settings &gt; Google &gt; Ads</strong>.
            </li>
            <li>
              Toggle on <strong>&quot;Delete advertising ID&quot;</strong> or <strong>&quot;Opt out of Ads Personalization&quot;</strong>.
            </li>
            <li>
              When opted out, you will still see ads, but they will be contextual rather
              than based on your past browsing or app usage patterns.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">5</span> Children&apos;s Privacy (COPPA Compliance)
          </h2>
          <p className="policy-text">
            Sweet Arrow is intended for a general audience. We do not knowingly solicit
            or collect personal information from children under 13 years of age (or under
            16 in the European Union).
          </p>
          <p className="policy-text">
            If you are a parent or guardian and believe that your child has provided us
            with personal information without your consent, please contact us immediately,
            and we will take prompt steps to remove such information.
          </p>
        </section>

        {/* Section 6 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">6</span> Data Security & Storage
          </h2>
          <p className="policy-text">
            We value your trust in providing us your information. We adopt appropriate data
            collection, storage, and processing practices and security measures to protect
            against unauthorized access, alteration, disclosure, or destruction of data.
            However, please remember that no method of electronic transmission or storage
            is 100% secure.
          </p>
        </section>

        {/* Section 7 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">7</span> User Rights (GDPR & CCPA)
          </h2>
          <p className="policy-text">
            Depending on your location, you may have statutory rights under data protection
            regulations such as the European General Data Protection Regulation (GDPR) or
            the California Consumer Privacy Act (CCPA):
          </p>
          <ul className="policy-list">
            <li><strong>Right to Know:</strong> You may request information regarding the categories of personal data processed.</li>
            <li><strong>Right to Delete:</strong> You can delete all locally stored game data at any time simply by clearing app storage or uninstalling the app.</li>
            <li><strong>Non-Discrimination:</strong> We will never discriminate against you for exercising your privacy rights.</li>
          </ul>
        </section>

        {/* Section 8 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">8</span> Changes to This Privacy Policy
          </h2>
          <p className="policy-text">
            We may update our Privacy Policy from time to time to reflect changes in our
            practices or for operational, legal, or regulatory reasons. We encourage you to
            review this page periodically for any changes. Changes are effective
            immediately upon posting to this website.
          </p>
        </section>

        {/* Section 9 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">9</span> Contact Us
          </h2>
          <p className="policy-text">
            If you have any questions, concerns, or requests regarding this Privacy
            Policy, please feel free to reach out to our team at:
          </p>

          <div className="contact-box">
            <h4>Anaya Software Developer Support</h4>
            <p>For questions related to Sweet Arrow, privacy practices, or data inquiries:</p>
            <a
              href="mailto:support@anayasoftware.in"
              className="contact-email"
            >
              support@anayasoftware.in
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-links">
          <Link href="/" className="footer-link">
            Home
          </Link>
          <span style={{ color: "var(--text-muted)" }}>•</span>
          <Link href="/privacy-policy" className="footer-link">
            Privacy Policy
          </Link>
          <span style={{ color: "var(--text-muted)" }}>•</span>
          <a
            href="https://play.google.com/store/apps/details?id=com.anayasoftware.sweetarrow"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Google Play
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} Anaya Software. All rights reserved.
          Sweet Arrow is a registered trademark of Anaya Software.
        </p>
      </footer>
    </div>
  );
}
