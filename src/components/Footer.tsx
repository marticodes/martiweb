import Link from "next/link";
import { siteConfig } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blush-200 bg-blush-50">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-light text-ink">
              {siteConfig.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-ink-muted">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.25em] text-ink-light">
              Connect
            </p>
            <ul className="mt-4 space-y-2">
              {Object.entries(siteConfig.social).map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm capitalize text-ink-muted transition-colors hover:text-accent"
                  >
                    {key}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-body text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.25em] text-ink-light">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/"
                  className="font-body text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  Research
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="font-body text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-blush-200 pt-8 md:flex-row md:items-center">
          <p className="font-mono text-xs text-ink-light">
            © {year} {siteConfig.fullName}. Crafted with curiosity.
          </p>
          <p className="font-body text-xs italic text-ink-light">
            Research × Fashion × Human Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
