export default function PrivacyPage() {
  return (
    <>
      <section className="bg-brand-gradient">
        <div className="container py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
            Legal
          </p>
          <h1 className="mt-2 text-4xl font-semibold">Privacy Policy</h1>
          <p className="mt-3 text-white/80">Last updated: October 2025</p>
        </div>
      </section>
      <section className="container py-16">
        <div className="prose prose-slate mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2>Introduction</h2>
          <p>
            This Privacy Policy explains how we collect, use, and safeguard your
            information when you use the Haven app, devices, and our website. By
            using our services, you agree to the terms described here.
          </p>

          <h2>Information We Collect</h2>
          <ul>
            <li>Account data such as name and contact information</li>
            <li>Device and app usage data to improve reliability</li>
            <li>Location data during active alerts to coordinate response</li>
          </ul>

          <h2>How We Use Information</h2>
          <ul>
            <li>Provide and improve the Haven service</li>
            <li>Facilitate responses during safety events</li>
            <li>Communicate updates, security notices, and support</li>
          </ul>

          <h2>Lawful Basis</h2>
          <p>
            Where applicable, we process personal data on the basis of contract
            performance, legitimate interests (e.g., ensuring service
            reliability and safety), compliance with legal obligations, and—when
            required—your consent.
          </p>

          <h2>Cookies and Tracking</h2>
          <p>
            Our website may use cookies or similar technologies to remember
            preferences and understand usage. You can manage cookies through
            your browser settings. Essential cookies are required for core
            functionality.
          </p>

          <h2>Data Security</h2>
          <p>
            We use administrative, technical, and organizational safeguards to
            protect information. No method of transmission or storage is 100%
            secure; we work continuously to enhance protections.
          </p>

          <h2>International Transfers</h2>
          <p>
            If data is transferred across borders, we use appropriate safeguards
            (such as standard contractual clauses) as required by applicable
            laws.
          </p>

          <h2>Sharing and Disclosure</h2>
          <p>
            We may share necessary data with trusted response partners strictly
            for safety operations. We do not sell your personal information.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain information for as long as needed to provide services and
            as required by law.
          </p>

          <h2>Your Rights</h2>
          <p>
            You may request access, correction, or deletion of your data.
            Contact us at{" "}
            <a href="mailto:info@blissfulheaven.co.za">
              info@blissfulheaven.co.za
            </a>
            .
          </p>

          <h2>Children’s Privacy</h2>
          <p>
            Our services are not directed to children under the age of 13 (or as
            defined by local law). We do not knowingly collect personal
            information from children without appropriate consent where
            required.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Material
            changes will be communicated via our website or app. The “Last
            updated” date above reflects the latest revision.
          </p>

          <h2>Contact</h2>
          <p>
            Blissful Heaven
            <br />
            Email:{" "}
            <a href="mailto:info@blissfulheaven.co.za">
              info@blissfulheaven.co.za
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
