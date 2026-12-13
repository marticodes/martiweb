"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/content";
import { SocialLinks } from "@/components/SocialIcons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-blush-200/70 bg-blush-50/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="font-display text-3xl font-light tracking-tight text-ink md:text-4xl"
        >
          {siteConfig.name}
          <span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body text-sm uppercase tracking-[0.22em] transition-colors ${
                pathname === link.href
                  ? "text-accent"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <span className="h-6 w-px bg-ink/15" />
          <SocialLinks />
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-px w-7 bg-ink transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-7 bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-7 bg-ink transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 top-[73px] bg-blush-50 md:hidden">
          <div className="flex h-full flex-col items-center justify-center gap-8 pb-24">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl font-light text-ink"
              >
                {link.label}
              </Link>
            ))}
            <SocialLinks className="mt-4" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 border border-ink/20 px-8 py-3 font-body text-sm uppercase tracking-[0.2em] text-ink"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
