const informationItems = {
  personal: ["Name", "Email address", "Contact details"],
  usage: ["Pages visited", "Tools used", "Time spent on the platform", "Device/browser type"],
  uses: [
    "Provide and improve our services",
    "Respond to inquiries or support requests",
    "Send important updates (only if you contact us)",
    "Enhance user experience and website performance",
  ],
  protections: ["Secure hosting and servers", "Data protection measures", "Limited access control"],
  thirdParty: ["Analytics services (to understand website traffic)", "Social media integrations"],
  rights: [
    "Request access to your data",
    "Request corrections",
    "Request deletion of your information",
    "Opt-out of any future communication",
  ],
  cookies: [
    "Improve website performance",
    "Analyze visitor behavior",
    "Remember user preferences",
  ],
  apply: [],
};

const listStyle = {
  listStyle: "disc",
  paddingLeft: "1.25rem",
  margin: 0,
  display: "grid",
  gap: "0.8rem",
};

export const metadata = {
  title: "Privacy Policy - Digital Services Directory",
  description:
    "Read the Privacy Policy for how this platform collects, uses, and protects visitor information.",
};

function PolicyList({ items }) {
  return (
    <ul style={listStyle}>
      {items.map((item) => (
        <li key={item} className="text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <section className="page__header page__headerMain">
          <h1 className="heading-2">Privacy Policy</h1>
          <p className="text-muted page__headerText">
            Your privacy is very important to us. This Privacy Policy explains how we collect, use,
            and protect your information when you use our website and services.
          </p>
          <p className="text-muted page__headerText" style={{ marginTop: "1rem" }}>
            By using our platform, you agree to this policy.
          </p>
        </section>

        <section className="card" style={{ padding: "2rem" }}>
          <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
            Information We Collect
          </h2>
          <div style={{ display: "grid", gap: "1.75rem" }}>
            <div>
              <h3 style={{ margin: "0 0 0.85rem" }}>1. Personal Information</h3>
              <p className="text-muted" style={{ margin: "0 0 1rem" }}>
                We may collect basic information only when you voluntarily provide it, such as:
              </p>
              <PolicyList items={informationItems.personal} />
            </div>

            <div>
              <h3 style={{ margin: "0 0 0.85rem" }}>2. Usage Data</h3>
              <p className="text-muted" style={{ margin: "0 0 1rem" }}>
                We may automatically collect limited non-personal data such as:
              </p>
              <PolicyList items={informationItems.usage} />
            </div>

            <div
              className="card"
              style={{
                padding: "1.5rem",
                background: "rgba(99, 102, 241, 0.06)",
                borderColor: "rgba(99, 102, 241, 0.16)",
                boxShadow: "none",
              }}
            >
              <p style={{ margin: "0 0 0.65rem", fontWeight: 700 }}>Note</p>
              <p className="text-muted" style={{ margin: 0 }}>
                We do not require any account registration, login credentials, or subscription
                details on our website.
              </p>
            </div>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              How We Use Your Information
            </h2>
            <PolicyList items={informationItems.uses} />
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Data Protection
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We take security seriously and use:
            </p>
            <PolicyList items={informationItems.protections} />
            <p className="text-muted" style={{ margin: "1rem 0 0" }}>
              However, no online system is 100% secure, so we encourage safe browsing practices.
            </p>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Third-Party Services
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We may use trusted third-party tools such as:
            </p>
            <PolicyList items={informationItems.thirdParty} />
            <p className="text-muted" style={{ margin: "1rem 0 0" }}>
              These third-party services have their own privacy policies.
            </p>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Your Rights
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              You have the right to:
            </p>
            <PolicyList items={informationItems.rights} />
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Cookies
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We may use cookies to:
            </p>
            <PolicyList items={informationItems.cookies} />
            <p className="text-muted" style={{ margin: "1rem 0 0" }}>
              You can disable cookies anytime through your browser settings.
            </p>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Updates to This Policy
            </h2>
            <p className="text-muted" style={{ margin: 0 }}>
              We may update this Privacy Policy from time to time. Please review this page
              periodically for changes.
            </p>
          </div>
        </section>

        <section>
          <div
            className="card"
            style={{
              padding: "2.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <h2 className="heading-2" style={{ margin: 0 }}>
              Contact Us
            </h2>
            <p className="text-muted" style={{ margin: 0, maxWidth: "720px" }}>
              If you have questions about this policy or would like to request access, correction,
              or deletion of your information, please contact us at:
            </p>
            <p style={{ margin: 0, fontWeight: 700 }}>
              <a href="mailto:abubakkarpraew@gmail.com">abubakkarpraew@gmail.com</a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
