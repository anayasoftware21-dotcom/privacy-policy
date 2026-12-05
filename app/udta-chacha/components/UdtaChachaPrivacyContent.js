import Image from "next/image";
import Link from "next/link";

export default function UdtaChachaPrivacyContent() {
  return (
    <div className="page-container">
      {/* Site Header */}
      <header className="site-header">
        <div className="brand-wrapper">
          <Image
            src="/udta-chacha-icon.png"
            alt="Udta Chacha Logo"
            width={42}
            height={42}
            className="brand-logo"
            style={{ borderRadius: "10px" }}
            priority
          />
          <div>
            <div className="brand-title">Udta Chacha</div>
            <div className="brand-sub">Anaya Software</div>
          </div>
        </div>
        <nav className="nav-links">
          <Link href="/udta-chacha" className="nav-btn nav-btn-primary">
            Privacy Policy
          </Link>
        </nav>
      </header>

      {/* Hero Header */}
      <section className="hero-card">
        <div className="badge-tag">
          <span className="dot"></span> Official Legal Document
        </div>
        <h1 className="hero-title">Privacy Policy for Udta Chacha</h1>
        <p className="hero-subtitle">
          Your privacy is important to us. This Privacy Policy describes how{" "}
          <strong>Anaya Software</strong> collects, uses, and protects
          information when you download, install, and play the{" "}
          <strong>Udta Chacha</strong> mobile arcade game.
        </p>

        <div className="meta-grid">
          <div className="meta-item">
            <span className="meta-label">Application</span>
            <span className="meta-value">Udta Chacha</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Package Name</span>
            <span className="meta-value">com.anayasoftware.udtachacha</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Developer</span>
            <span className="meta-value">Anaya Software</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Last Updated</span>
            <span className="meta-value">December 5, 2026</span>
          </div>
        </div>
      </section>

      {/* Main Privacy Policy Content */}
      <main className="policy-card">
        {/* Section 1 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">1</span> Introduction &amp; Overview
          </h2>
          <p className="policy-text">
            Welcome to <strong>Udta Chacha</strong>, a casual arcade game
            developed and published by <strong>Anaya Software</strong>{" "}
            (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). This Privacy
            Policy applies to the Udta Chacha mobile application available on
            the Google Play Store (Package ID:{" "}
            <code>com.anayasoftware.udtachacha</code>).
          </p>
          <p className="policy-text">
            By installing or playing Udta Chacha, you agree to the collection
            and use of information in accordance with this policy. If you do not
            agree with any part of this policy, please discontinue use of the
            application.
          </p>
        </section>

        {/* Section 2 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">2</span> Information We Collect
          </h2>
          <p className="policy-text">
            We design our games so you can play immediately without creating an
            account or sharing personal identity details directly with us:
          </p>
          <ul className="policy-list">
            <li>
              <strong>No Personal Account Required:</strong> You do not need to
              register, sign in with social media, or provide your real name,
              email address, or phone number to play Udta Chacha.
            </li>
            <li>
              <strong>Local Game Progress Data:</strong> Your high scores,
              unlocked character suits, in-game virtual currency (Kela), music,
              sound effects, and haptic vibration preferences are saved locally
              on your device. This save data stays on your device and is not
              uploaded to Anaya Software servers.
            </li>
            <li>
              <strong>Device &amp; Technical Diagnostics:</strong> Integrated
              advertising and platform SDKs may automatically process
              non-personally identifiable technical data such as Advertising ID
              (GAID), device model, operating system version, app interactions,
              ad performance metrics, crash diagnostics, and approximate IP-based
              location for ad delivery and fraud prevention.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">3</span> Advertising &amp; Third-Party SDKs
          </h2>
          <p className="policy-text">
            Udta Chacha is supported by advertising so we can offer the game free
            to play. We integrate trusted third-party advertising services:
          </p>

          <div className="badge-row">
            <div className="service-pill">
              <span className="dot"></span> Google AdMob
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google UMP Consent SDK
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google Play Services
            </div>
          </div>

          <div className="highlight-box">
            <h4>Google AdMob (Google LLC)</h4>
            <p>
              We display banner, interstitial, and optional rewarded video ads
              served by Google AdMob. AdMob may collect and process device
              identifiers (such as the Google Advertising ID - GAID), IP
              addresses, and ad interaction signals in encrypted form (HTTPS/TLS)
              to deliver contextual or personalized ads and prevent invalid
              traffic.
            </p>
          </div>

          <p className="policy-text">
            For full details on how Google uses information from partner apps,
            please review the{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy &amp; Terms Policy
            </a>
            .
          </p>
        </section>

        {/* Section 4 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">4</span> Managing Your Ad Choices &amp; Consent
          </h2>
          <p className="policy-text">
            You have full control over ad personalization on your Android
            device:
          </p>
          <ul className="policy-list">
            <li>
              Where required by regional law (such as the EEA, UK, or
              Switzerland), Udta Chacha uses Google&apos;s User Messaging
              Platform (UMP) to request your consent preferences before loading
              personalized ads.
            </li>
            <li>
              On any Android device, open{" "}
              <strong>Settings &gt; Google &gt; Ads</strong> to reset or{" "}
              <strong>&quot;Delete advertising ID&quot;</strong> or opt out of
              Ads Personalization.
            </li>
            <li>
              Even if you opt out of personalized ads, non-personalized or
              contextual ads may still be displayed.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">5</span> Children&apos;s Privacy (COPPA Compliance)
          </h2>
          <p className="policy-text">
            Udta Chacha is intended for a general audience. We do not knowingly
            collect personal information from children under 13 years of age (or
            the applicable minimum age in your jurisdiction, such as 16 in the
            EEA).
          </p>
          <p className="policy-text">
            If you are a parent or guardian and believe your child has shared
            personal data with us, please contact us immediately and we will
            promptly address the request.
          </p>
        </section>

        {/* Section 6 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">6</span> Data Security &amp; Retention
          </h2>
          <p className="policy-text">
            All third-party ad requests made by Google Mobile Ads SDK are
            encrypted in transit via HTTPS/TLS. Game save data stored locally on
            your device remains under your control and is automatically removed if
            you clear app storage or uninstall Udta Chacha.
          </p>
        </section>

        {/* Section 7 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">7</span> User Rights (GDPR &amp; CCPA)
          </h2>
          <p className="policy-text">
            Depending on your jurisdiction, you may have rights under data
            protection laws such as the GDPR or CCPA:
          </p>
          <ul className="policy-list">
            <li>
              <strong>Right to Know:</strong> Request details about categories
              of data processed by third-party SDKs.
            </li>
            <li>
              <strong>Right to Delete:</strong> Delete all local game data at
              any time by clearing app storage or uninstalling the game, and
              reset/delete your Google Advertising ID in Android Settings.
            </li>
            <li>
              <strong>Non-Discrimination:</strong> We never discriminate against
              users for exercising their privacy rights.
            </li>
          </ul>
        </section>

        {/* Section 8 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">8</span> Changes to This Privacy Policy
          </h2>
          <p className="policy-text">
            We may update this Privacy Policy periodically to reflect app
            updates or legal requirements. Any changes take effect immediately
            upon posting on this page.
          </p>
        </section>

        {/* Section 9 */}
        <section className="policy-section">
          <h2 className="policy-heading">
            <span className="heading-num">9</span> Contact Us
          </h2>
          <p className="policy-text">
            If you have any questions, concerns, or requests regarding this
            Privacy Policy or Udta Chacha, please reach out to us at:
          </p>

          <div className="contact-box">
            <h4>Anaya Software Developer Support</h4>
            <p>
              For questions related to Udta Chacha, privacy practices, or data
              inquiries:
            </p>
            <a
              href="mailto:support@anayasoftware.in?subject=Udta%20Chacha%20Privacy%20Inquiry"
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
          <Link href="/udta-chacha" className="footer-link">
            Privacy Policy
          </Link>
          <span style={{ color: "var(--text-muted)" }}>•</span>
          <a
            href="https://play.google.com/store/apps/details?id=com.anayasoftware.udtachacha"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Google Play
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} Anaya Software. All rights reserved. Udta
          Chacha is published by Anaya Software.
        </p>
      </footer>
    </div>
  );
}
