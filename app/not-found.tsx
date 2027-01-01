import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Ahmed Adel",
  description: "The page you are looking for does not exist.",
};

// Unknown routes and missing project slugs land here instead of the default
// Next.js 404, so visitors keep a way back into the site.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm tracking-widest text-[#ff5a1f]">404</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
        This page does not exist
      </h1>
      <p className="mt-4 max-w-md text-white/60">
        The link may be broken, or the page may have been moved. Head back home
        or browse the projects instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-[#ff5a1f] px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-white/25 px-6 py-3 font-medium transition-colors hover:border-white/60"
        >
          View projects
        </Link>
      </div>
    </main>
  );
}
