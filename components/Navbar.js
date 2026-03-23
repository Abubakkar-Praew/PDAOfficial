"use client";

import { useEffect, useState } from "react";
import { useCurrency } from "@/components/CurrencyProvider";
import Link from "next/link";
import SiteBrand from "@/components/SiteBrand";

const navLinks = [
  { label: "Tools", href: "/tools" },
  { label: "Categories", href: "/categories" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    if (stored) {
      setTheme(stored);
    } else if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("theme-dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__container">
        <SiteBrand onClick={closeMenu} priority />

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="navbar__actions">
          <select
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            aria-label="Select currency"
            className="navbar__select"
          >
            <option value="PKR">PKR</option>
            <option value="USD">USD</option>
          </select>

          <button
            type="button"
            className="button button--secondary"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </div>

      <div className={menuOpen ? "navbar__drawer navbar__drawer--open" : "navbar__drawer"} role="dialog" aria-modal="true">
        <div className="navbar__drawerContent">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <SiteBrand onClick={closeMenu} />
          </div>

          <div className="navbar__drawerLinks">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="navbar__drawerLink"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navbar__drawerControls">
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              aria-label="Select currency"
              className="navbar__select"
            >
              <option value="PKR">PKR</option>
              <option value="USD">USD</option>
            </select>
            <button
              type="button"
              className="button button--secondary"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
