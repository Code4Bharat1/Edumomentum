import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found | Edu-Momentum", robots: { index: false } };

const links = [
  { href: "/", title: "Home", text: "STEM programmes, IT solutions and training." },
  { href: "/about", title: "About us", text: "Who we are and what we build." },
  { href: "/contact", title: "Contact", text: "Write to us or message us on WhatsApp." },
];

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-72px)] max-w-5xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        This page doesn’t exist.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600">
        The link may be old or mistyped. These pages will get you back on track.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="card group transition hover:-translate-y-0.5 hover:border-blue-300">
            <span className="flex items-center justify-between text-lg font-semibold text-slate-900">
              {l.title}
              <ArrowRight className="h-5 w-5 text-blue-600 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block text-sm text-slate-600">{l.text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
