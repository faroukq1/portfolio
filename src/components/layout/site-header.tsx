"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { navLinks, site } from "@/data/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu if the viewport grows past the breakpoint while open,
  // otherwise it stays mounted but hidden and traps focus.
  useEffect(() => {
    if (!menuOpen) return;

    const query = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (query.matches) setMenuOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, [menuOpen]);

  return (
    <header className="border-line sticky top-0 z-50 border-b bg-[rgba(251,249,246,0.92)] backdrop-blur-[10px]">
      <Container>
        <div className="flex items-center justify-between gap-4 py-3.5">
          <Link
            href="#top"
            className="text-ink font-serif text-xl tracking-[0.2px]"
          >
            {site.name}
          </Link>

          <nav className="hidden items-center gap-7 text-[15px] lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted hover:text-ink transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="bg-accent hover:bg-accent-hover inline-flex items-center rounded-full px-5.5 py-2.5 font-medium text-white shadow-[0_1px_2px_rgba(47,58,66,0.12)] transition-colors duration-200"
            >
              Get in touch
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="border-line-strong flex h-11.5 w-11.5 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border bg-white lg:hidden"
          >
            <span className="bg-ink block h-0.5 w-[18px] rounded-sm" />
            <span className="bg-ink block h-0.5 w-[18px] rounded-sm" />
            <span className="bg-ink block h-0.5 w-[18px] rounded-sm" />
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          className="border-line bg-cream animate-menu-drop flex origin-top flex-col gap-0.5 border-t px-5 pt-2.5 pb-5 text-base shadow-[0_14px_26px_-18px_rgba(47,58,66,0.45)] lg:hidden"
        >
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-ink animate-menu-item border-b border-[#f0eae1] px-1 py-3.5"
              style={{ animationDelay: `${0.04 + index * 0.05}s` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-accent animate-menu-item mt-3 flex items-center justify-center rounded-full px-5 py-3.5 font-medium text-white"
            style={{ animationDelay: "0.19s" }}
          >
            Get in touch
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
