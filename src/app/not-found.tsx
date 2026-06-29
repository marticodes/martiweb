import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center editorial-gradient px-6">
      <div className="text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-light text-ink">
          Page not found
        </h1>
        <p className="mt-4 font-body text-ink-muted">
          This page seems to have walked off the runway.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block font-body text-xs uppercase tracking-[0.2em] text-accent transition-all hover:tracking-[0.3em]"
        >
          Back to home →
        </Link>
      </div>
    </section>
  );
}
