import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center editorial-gradient px-6">
      <div className="text-center">
        <p className="font-body text-sm text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">
          Page not found
        </h1>
        <p className="mt-4 font-body text-ink-muted">
          This page does not exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block font-body text-sm text-accent transition-all hover:underline"
        >
          Back to home →
        </Link>
      </div>
    </section>
  );
}
