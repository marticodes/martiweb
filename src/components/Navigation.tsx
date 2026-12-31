"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/SocialIcons";
import { siteConfig } from "@/data/content";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#publications", label: "Papers" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Dims the page; tapping it closes the menu. Kept outside the header,
          whose backdrop blur would trap a fixed element inside the bar. */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={close}
          className="fixed inset-0 z-40 bg-ink/40 md:hidden"
        />
      )}

      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-blush-200/70 ${
          menuOpen ? "bg-blush-50 md:bg-blush-50/85" : "bg-blush-50/85"
        } backdrop-blur-md`}
      >
        <nav className="mx-auto flex max-w-[85rem] items-center justify-between px-6 py-3 md:px-10">
          <Link
            href="/"
            onClick={close}
            className="font-display text-3xl font-semibold tracking-tight text-ink"
          >
            {siteConfig.name}
            <span className="text-accent">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-accent" : "text-ink-muted hover:text-ink"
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
            className="-mr-2 flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
          >
            <span
              className={`block h-0.5 w-6 rounded-full bg-ink transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full bg-ink transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </nav>

        {menuOpen && (
          <div
            id="phone-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto rounded-b-[2rem] bg-blush-50 px-4 pb-6 pt-2 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`block rounded-2xl px-4 py-3 font-display text-2xl font-semibold tracking-tight ${
                  pathname === link.href ? "bg-blush-200 text-accent" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center justify-between px-4">
              <SocialLinks />
              <a
                href={`mailto:${siteConfig.email}`}
                className="rounded-full bg-accent px-6 py-2.5 font-body text-sm font-semibold text-white"
              >
                Email me
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
