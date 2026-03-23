const useOfServicesItems = [
  "Use our tools and services only for lawful purposes",
  "Comply with all applicable local, national, and international laws",
  "Avoid any activity that may harm, disrupt, or misuse our platform",
];

const userAccountItems = [
  "You are responsible for maintaining the confidentiality of your login credentials",
  "You agree to provide accurate and complete information",
  "You must notify us immediately of any unauthorized use of your account",
];

const acceptableUseItems = [
  "Use our services for spam, fraud, or illegal activities",
  "Violate the terms or policies of third-party platforms (e.g., social media)",
  "Attempt to gain unauthorized access to our systems",
  "Interfere with or disrupt the integrity or performance of our services",
  "Copy, reproduce, resell, or exploit our services without permission",
];

const limitationItems = [
  "Any loss of data or information",
  "Loss of revenue or profits",
  "Issues caused by third-party services",
  "Any misuse of our tools or services",
];

const listStyle = {
  listStyle: "disc",
  paddingLeft: "1.25rem",
  margin: 0,
  display: "grid",
  gap: "0.8rem",
};

function TermsList({ items }) {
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

export const metadata = {
  title: "Terms - Digital Services Directory",
  description:
    "Read the terms for using this website, platform, tools, and digital services.",
};

export default function TermsPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <section className="page__header page__headerMain">
          <h1 className="heading-2">Terms</h1>
          <p className="text-muted page__headerText">
            Welcome to our website. By accessing or using our website and services, you agree to
            be bound by these Terms and Conditions. If you do not agree with any part of these
            terms, please do not use our services.
          </p>
        </section>

        <section
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              1. Introduction
            </h2>
            <p className="text-muted" style={{ margin: 0 }}>
              By using this platform, you confirm that you understand and accept the rules,
              responsibilities, and limitations described on this page.
            </p>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              2. Use of Services
            </h2>
            <TermsList items={useOfServicesItems} />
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
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              3. User Accounts
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              If you create an account with us:
            </p>
            <TermsList items={userAccountItems} />
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              4. Subscriptions and Payments
            </h2>
            <ul style={listStyle}>
              <li className="text-muted">
                Certain features of our services may require a paid subscription.
              </li>
              <li className="text-muted">
                All payments must be made in advance unless stated otherwise.
              </li>
              <li className="text-muted">
                We reserve the right to modify subscription plans, pricing, or features at any
                time.
              </li>
            </ul>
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
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              5. Refund Policy
            </h2>
            <ul style={listStyle}>
              <li className="text-muted">All payments are generally non-refundable.</li>
              <li className="text-muted">
                Refunds may be issued at our sole discretion in exceptional circumstances.
              </li>
            </ul>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              6. Acceptable Use Policy
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              You agree NOT to:
            </p>
            <TermsList items={acceptableUseItems} />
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
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              7. Intellectual Property
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              All content, software, tools, and designs available on our website are the property
              of our company and are protected by applicable intellectual property laws.
            </p>
            <p className="text-muted" style={{ margin: 0 }}>
              You may not copy, modify, distribute, or reproduce any part of our services without
              prior written consent.
            </p>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              8. Service Availability
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We strive to provide reliable and uninterrupted services. However, we do not
              guarantee that:
            </p>
            <ul style={listStyle}>
              <li className="text-muted">
                The service will always be available without interruptions.
              </li>
              <li className="text-muted">
                The service will be free from errors or technical issues.
              </li>
            </ul>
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
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              9. Limitation of Liability
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              To the fullest extent permitted by law, we shall not be held liable for:
            </p>
            <TermsList items={limitationItems} />
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              10. Termination
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We reserve the right to suspend or terminate your account at any time without prior
              notice if:
            </p>
            <ul style={listStyle}>
              <li className="text-muted">You violate these Terms and Conditions.</li>
              <li className="text-muted">
                We detect suspicious, fraudulent, or harmful activity.
              </li>
            </ul>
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
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              11. Changes to Terms
            </h2>
            <p className="text-muted" style={{ margin: 0 }}>
              We may update or revise these Terms and Conditions at any time. Continued use of our
              website after changes are posted constitutes your acceptance of the updated terms.
            </p>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.45rem", margin: "0 0 1rem" }}>
              12. Contact Information
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              If you have any questions about these Terms and Conditions, please contact us:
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
