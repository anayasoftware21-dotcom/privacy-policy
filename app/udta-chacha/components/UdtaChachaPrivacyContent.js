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
            <span className="meta-value">December 27, 2026</span>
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
            You can play with optional gameplay analytics turned off. You can
            change your choice from Privacy &amp; data on the home screen.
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
              unlocked character suits and worlds, in-game virtual currency
              (Kela/Bananas), music, sound effects, haptic vibration preferences,
              and local Ad-Free unlock status are saved locally on your device.
              This save data stays on your device and is not uploaded to Anaya
              Software servers.
            </li>
            <li>
              <strong>Gallery Photos &amp; Custom Hero (Local Storage Only):</strong>{" "}
              In the optional <em>Fly as yourself</em> Photo Studio feature, any
              photo you select from your gallery stays strictly in{" "}
              <strong>local storage on your device</strong>. We do{" "}
              <strong>not</strong> upload, transmit, share, or store your photos
              or custom hero names on any Anaya Software server or cloud
              storage. When you choose auto cutout, Google Play Services ML Kit
              (downloaded on demand on first use) processes face detection and
              background removal directly on your device.
            </li>
            <li>
              <strong>Firebase Analytics (Optional — Better Gaming Experience):</strong>{" "}
              We use Google Analytics for Firebase solely to improve your gaming
              experience—understanding game difficulty, performance, feature
              usage, and returning players. It starts turned <strong>Off</strong>{" "}
              and only collects data if you choose <strong>Allow</strong> (you
              can change it anytime from{" "}
              <strong>Home &gt; Privacy &amp; data</strong>). When enabled, it
              receives an app instance ID, device/app details, session activity,
              play duration, scores, retries, world selections, virtual banana
              rewards, mission completions, rewarded/native ad interactions,
              Remove Ads purchase/restore events (without payment details), and
              Photo Studio opens/saves. Your gallery photos, file paths, and
              custom hero names are never sent to Firebase Analytics.
            </li>
            <li>
              <strong>In-App Purchases (Google Play Billing):</strong> Udta
              Chacha offers an optional one-time &quot;Remove Ads&quot;
              in-app purchase processed exclusively through{" "}
              <strong>Google Play Billing</strong>. Google Play collects and
              processes your payment method, billing details, and purchase
              history under Google&apos;s own Privacy Policy. Anaya Software
              never receives, accesses, or stores your credit/debit card, UPI,
              or bank information. The app only reads your local Google Play
              entitlement status and purchase token on-device to verify,
              acknowledge, and restore your Ad-Free upgrade.
            </li>
            <li>
              <strong>Firebase Crashlytics (Stability &amp; Bug Fixes):</strong>{" "}
              We use Firebase Crashlytics solely to detect crashes, errors, and
              stability issues so we can fix bugs and deliver a smoother gaming
              experience. Crash reports include technical stack traces, app
              state, and basic device/OS information sent over encrypted
              HTTPS/TLS. Crashlytics operates independently of the optional
              Analytics toggle.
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
            Udta Chacha is free to play and uses trusted third-party services
            for ads, optional in-app purchase processing, gameplay improvement,
            stability, on-device photo cutout, and downloadable world artwork:
          </p>

          <div className="badge-row">
            <div className="service-pill">
              <span className="dot"></span> Firebase Analytics
            </div>
            <div className="service-pill">
              <span className="dot"></span> Firebase Crashlytics
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google AdMob
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google UMP Consent SDK
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google Play Billing
            </div>
            <div className="service-pill">
              <span className="dot"></span> Google Play Services ML Kit
            </div>
            <div className="service-pill">
              <span className="dot"></span> Cloudflare R2
            </div>
          </div>

          <div className="highlight-box">
            <h4>Google AdMob (Google LLC)</h4>
            <p>
              We display banner, interstitial, native, and optional rewarded
              video ads (such as optional revive or bonus banana rewards) served
              by Google AdMob. AdMob may collect and process device identifiers
              (such as the Google Advertising ID - GAID), IP addresses, and ad
              interaction signals in encrypted form (HTTPS/TLS) to deliver
              contextual or personalized ads and prevent invalid traffic. If you
              purchase the optional one-time &quot;Remove Ads&quot; upgrade, all
              in-game ads are permanently disabled and AdMob requests stop.
            </p>
          </div>

          <div className="highlight-box" style={{ marginTop: "14px" }}>
            <h4>Google Play Billing (Google LLC)</h4>
            <p>
              The optional one-time &quot;Remove Ads&quot; upgrade is handled
              entirely through Google Play&apos;s billing system. Purchase
              verification, acknowledgment, and purchase restoration across
              reinstalls use Google Play Billing directly on your device without
              sharing payment credentials with Anaya Software.
            </p>
          </div>

          <div className="highlight-box" style={{ marginTop: "14px" }}>
            <h4>Firebase Analytics &amp; Crashlytics (Google LLC)</h4>
            <p>
              Firebase Analytics (optional, off by default) and Crashlytics are
              used strictly to improve gameplay balance, fix crashes, and make
              Udta Chacha run smoothly on Android devices. They never receive
              your gallery photos or custom hero names.
            </p>
          </div>

          <div className="highlight-box" style={{ marginTop: "14px" }}>
            <h4>On-Demand World Artwork (Cloudflare R2)</h4>
            <p>
              One default world is bundled offline. Additional HD world
              backgrounds are downloaded on demand over HTTPS from{" "}
              <code>worlds.anayasoftware.in</code> (hosted on Cloudflare R2) and
              cached locally on your device so you can replay them offline. No
              account data or gallery images are sent when downloading worlds.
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
              personalized ads, and allows updating choices via{" "}
              <strong>Settings &gt; Ad privacy choices</strong> when required.
            </li>
            <li>
              On any Android device, open{" "}
              <strong>Settings &gt; Google &gt; Ads</strong> to reset or{" "}
              <strong>&quot;Delete advertising ID&quot;</strong> or opt out of
              Ads Personalization.
            </li>
            <li>
              Even if you opt out of personalized ads, non-personalized or
              contextual ads may still be displayed unless you unlock the
              optional <strong>Remove Ads</strong> upgrade.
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
            Network requests made by Firebase Analytics, Firebase Crashlytics,
            Google Mobile Ads SDK, Google Play Billing, and Cloudflare R2 world
            downloads are encrypted in transit via HTTPS/TLS. Your gallery
            photos, custom hero images, cached world artwork, and game save data
            are stored strictly in local storage on your device and are
            automatically deleted if you clear app storage or uninstall Udta
            Chacha. If you bought &quot;Remove Ads&quot;, your purchase
            entitlement remains associated with your Google Play account and can
            be restored automatically or via <strong>Restore purchase</strong>.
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
              <strong>Right to Opt Out of Analytics:</strong> You can turn
              Firebase Analytics on or off at any time from{" "}
              <strong>Home &gt; Privacy &amp; data</strong> inside the game.
            </li>
            <li>
              <strong>Right to Delete:</strong> Delete all local game data,
              cached worlds, and custom hero photos at any time by clearing app
              storage or uninstalling the game, and reset/delete your Google
              Advertising ID in Android Settings.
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
