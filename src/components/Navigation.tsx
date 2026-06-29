"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/content";

const navLinks = [
  { href: "/", label: "Research" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className="font-display text-2xl font-light tracking-tight text-white md:text-3xl"
        >
          {siteConfig.name}
          <span className="text-butter-300">.</span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-body text-xs uppercase tracking-[0.25em] transition-colors ${
                pathname === link.href
                  ? "text-butter-300"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="border border-white/30 px-5 py-2 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:border-butter-300 hover:bg-butter-300/10"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 top-0 bg-ink/95 backdrop-blur-md md:hidden">
          <div className="flex h-full flex-col items-center justify-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl font-light text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 border border-white/30 px-8 py-3 font-body text-sm uppercase tracking-[0.2em] text-white"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
