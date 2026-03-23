import Link from "next/link";
import TestimonialCard from "@/components/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";

export const metadata = {
  title: "Reviews - Digital Services Directory",
  description:
    "Read professional feedback from real users who have explored digital services, subscriptions, and premium tools through this platform.",
};

const reviewStats = [
  { value: testimonials.length, label: "Client reviews", href: "#client-feedback" },
  { value: categories.length, label: "Service categories", href: "/categories" },
  { value: tools.length, label: "Total tools available", href: "/tools" },
];

export default function ReviewsPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ display: "grid", gap: "3rem" }}>
        <section className="page__header">
          <h1 className="heading-2">Reviews</h1>
          <p
            className="text-muted page__headerText"
            style={{ marginTop: "0.9rem", maxWidth: "780px" }}
          >
            This page presents professional feedback from business users who have used the
            platform to compare services, subscriptions, and premium digital solutions. Our goal
            is to highlight practical value, clear decision-making, and the real experience people
            have when selecting services for growth, delivery, and ongoing operations.
          </p>
        </section>

        <section>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 320px))",
              justifyContent: "center",
            }}
          >
            {reviewStats.map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="card"
                style={{ textAlign: "center", display: "block" }}
              >
                <div style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                  {stat.value}
                </div>
                <p className="text-muted" style={{ margin: 0 }}>
                  {stat.label}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="card" style={{ padding: "2rem", textAlign: "center" }}>
            <h2 className="heading-2" style={{ margin: "0 0 1rem" }}>
              Trusted feedback from real users
            </h2>
            <p className="text-muted" style={{ margin: "0 auto", maxWidth: "760px" }}>
              The reviews below reflect practical experience from professionals who care about
              reliability, value, speed, and business fit. Instead of vague praise, the focus is
              on how well a service supports real work, whether it saves time, and how confidently
              it can be recommended to others.
            </p>
          </div>
        </section>

        <section id="client-feedback">
          <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
            <h2 className="heading-2">Client feedback</h2>
            <p className="text-muted" style={{ margin: "0.75rem auto 0", maxWidth: "720px" }}>
              A professional selection of reviews from users who have relied on this platform to
              compare services, reduce research time, and make better business decisions.
            </p>
          </div>
          <div className="grid grid--3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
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
              Need help choosing the right service?
            </h2>
            <p className="text-muted" style={{ margin: 0, maxWidth: "760px" }}>
              Explore the directory or contact us if you want guidance on selecting services that
              fit your business goals, budget, and delivery priorities.
            </p>
            <div
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}
            >
              <Link href="/tools" className="button button--primary">
                Explore listings
              </Link>
              <Link href="/contact" className="button button--secondary">
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
