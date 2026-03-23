export const metadata = {
  title: "Contact - Digital Services Directory",
  description: "Get in touch for service inquiries, support, and business discussions.",
};

export default function ContactPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <header className="page__header page__headerMain">
          <h1 className="heading-2">Contact us</h1>
          <p className="text-muted page__headerText">
            If you need help with a service, want to ask about pricing, or would like to discuss a
            digital solution for your business, you can contact us directly through email or
            WhatsApp. Communication is kept simple and professional so you can reach the right
            place without filling out a long contact form.
          </p>
        </header>

        <section
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
              Direct contact
            </h2>
            <p className="text-muted" style={{ marginTop: 0, marginBottom: "1.5rem" }}>
              Reach out directly for service details, premium tool inquiries, subscription
              assistance, collaboration opportunities, or general support.
            </p>
            <div style={{ display: "grid", gap: "1.5rem" }}>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Email address</p>
                <a href="mailto:abubakkarpraew@gmail.com" className="text-muted">
                  abubakkarpraew@gmail.com
                </a>
              </div>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Contact number</p>
                <a
                  href="https://wa.me/923094222287"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted"
                >
                  +92-309-4222287
                </a>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
              Support information
            </h2>
            <div style={{ display: "grid", gap: "1.1rem" }}>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Availability</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  Monday to Saturday for client communication, service discussions, and order-related
                  guidance.
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>Response time</p>
                <p className="text-muted" style={{ margin: 0 }}>
                  Most messages are answered within 24 to 48 hours depending on the type of inquiry
                  and ongoing service workload.
                </p>
              </div>
              <div>
                <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>
                  Best topics to contact us about
                </p>
                <p className="text-muted" style={{ margin: 0 }}>
                  Social media marketing, premium tools, affordable subscriptions, web design,
                  analytics support, and general business service questions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
