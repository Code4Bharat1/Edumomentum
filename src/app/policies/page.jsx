import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { policies } from "@/lib/site";

export const metadata = {
  title: "Policies | Edu-Momentum",
  description: "Edu-Momentum's terms, privacy, pricing, delivery, cancellation and refund policies.",
  alternates: { canonical: "/policies" },
};

export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="eyebrow">Policies</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Our policies</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {policies.map((p) => (
          <Link key={p.href} href={p.href} className="card group flex items-center justify-between transition hover:-translate-y-0.5 hover:border-blue-300">
            <span className="text-lg font-semibold text-slate-900">{p.label}</span>
            <ArrowRight className="h-5 w-5 text-blue-600 transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </section>
  );
}
