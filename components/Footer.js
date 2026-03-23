import SiteBrand from "@/components/SiteBrand";
import Link from "next/link";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Tools", href: "/tools" },
      { label: "Categories", href: "/categories" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Support", href: "/support" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="section site-footer" style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
      <div className="container footer__grid">
        <div className="footer__intro">
          <SiteBrand className="footer__brand" />
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <p className="text-muted" style={{ margin: 0 }}>
              Contact:{" "}
              <a href="https://wa.me/923094222287" target="_blank" rel="noreferrer">
                92-309-4222287
              </a>
            </p>
            <p className="text-muted" style={{ margin: 0 }}>
              Email:{" "}
              <a href="mailto:Abubakkarpraew@gmail.com">Abubakkarpraew@gmail.com</a>
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", justifyContent: "center" }}>
            <a
              href="https://www.facebook.com/profile.php?id=61578454074818"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow on Facebook"
              className="button button--secondary"
              style={{ width: "46px", height: "46px", padding: 0, borderRadius: "999px" }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                style={{ width: "1.15rem", height: "1.15rem", fill: "currentColor" }}
              >
                <path d="M13.64 24v-10.94h3.68l.55-4.27h-4.23V6.07c0-1.24.34-2.08 2.12-2.08H18V.17C17.03.06 16.05 0 15.08 0c-2.89 0-4.87 1.76-4.87 5v2.79H6.94v4.27h3.27V24h3.43Z" />
              </svg>
            </a>
          </div>
        </div>

        {footerLinks.map((section) => (
          <div key={section.title}>
            <h3 className="heading-2" style={{ fontSize: "1.1rem", marginBottom: "0.9rem" }}>
              {section.title}
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.6rem" }}>
              {section.links.map((link) => (
                <li key={`${section.title}-${link.label}`}>
                  <Link href={link.href} className="text-muted">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ borderTop: "1px solid var(--border)", marginTop: "3rem", paddingTop: "2rem" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between" }}>
          <p className="text-muted" style={{ fontSize: "0.9rem" }}>© {new Date().getFullYear()}. Built for modern digital services.</p>
          <p className="text-muted" style={{ fontSize: "0.9rem" }}>
            Built with a focus on speed, accessibility, and beautiful design.
          </p>
        </div>
      </div>
    </footer>
  );
}
