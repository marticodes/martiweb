import type { Metadata } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/content";
import "./globals.css";

// Headings. To try another font, swap this import and call.
const displayFont = Gabarito({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

// Everything else.
const bodyFont = Figtree({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.fullName} — ${siteConfig.title}`,
  description: siteConfig.tagline,
  // Keep the GitHub Pages test site out of search results.
  ...(process.env.GITHUB_PAGES === "true" && { robots: { index: false } }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="min-h-screen">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
