import Link from "next/link";

const supportItems = [
  "Account registration and login issues",
  "Subscription and billing inquiries",
  "Guidance on using our tools and features",
  "Reporting technical errors or bugs",
  "Answering general questions",
];

const beforeContactingItems = [
  "Reviewing our FAQ section",
  "Checking available documentation or guides",
  "Restarting or refreshing the tool",
];

const bugReportItems = [
  "A clear description of the problem",
  "Steps to reproduce the issue",
  "A screenshot or screen recording (if possible)",
];

const listStyle = {
  listStyle: "disc",
  paddingLeft: "1.25rem",
  margin: 0,
  display: "grid",
  gap: "0.8rem",
};

function SupportList({ items }) {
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
  title: "Support - Digital Services Directory",
  description:
    "Get support for account access, subscriptions, billing, bugs, and general questions about our services.",
};

export default function SupportPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <section className="page__header page__headerMain">
          <h1 className="heading-2">Welcome to Support</h1>
          <p className="text-muted page__headerText">
            We are committed to providing you with the best possible experience. Our support team
            is here to assist you with any questions, issues, or feedback related to our tools and
            services.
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
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              How We Can Help
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              Our support team can assist you with:
            </p>
            <SupportList items={supportItems} />
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Contact Support
            </h2>
            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Email</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  <a href="mailto:abubakkarpraew@gmail.com">abubakkarpraew@gmail.com</a>
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Phone</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  <a href="tel:+923094222287">+92-309-4222287</a>
                </p>
              </div>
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
              Support Hours
            </h2>
            <div style={{ display: "grid", gap: "1rem" }}>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Days</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  Monday to Saturday
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Response Time</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  Within 24–48 hours
                </p>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Before Contacting Us
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              To get faster solutions, we recommend:
            </p>
            <SupportList items={beforeContactingItems} />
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
              Report a Bug
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              If you encounter a technical issue, please provide the following details to help us
              resolve it quickly:
            </p>
            <SupportList items={bugReportItems} />
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
              Feedback and Suggestions
            </h2>
            <p className="text-muted" style={{ margin: "0 0 1rem" }}>
              We value your input and continuously work to improve our services.
            </p>
            <p className="text-muted" style={{ margin: 0 }}>
              Feel free to share your ideas, suggestions, or feature requests with us.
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
              Need direct help?
            </h2>
            <p className="text-muted" style={{ margin: 0, maxWidth: "720px" }}>
              Reach out by email or phone and share as much detail as possible so we can respond
              faster and guide you to the right solution.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <a href="mailto:abubakkarpraew@gmail.com" className="button button--primary">
                Send email
              </a>
              <Link href="/contact" className="button button--secondary">
                Contact page
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
