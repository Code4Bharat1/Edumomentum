import Link from "next/link";
import { ArrowRight, Building2, Lightbulb, Rocket, Award, Globe2 } from "lucide-react";

const brands = [
  { name: "ISRC", cls: "bg-amber-100 text-amber-800" },
  { name: "Code4Bharat", cls: "bg-emerald-100 text-emerald-800" },
  { name: "Education.Code4Bharat", cls: "bg-rose-100 text-rose-800" },
];

const values = [
  { icon: Rocket, title: "Innovation", text: "New programmes and tools, built around what schools and businesses actually need.", tile: "bg-blue-100 text-blue-700", line: "border-blue-500" },
  { icon: Award, title: "Excellence", text: "Careful work on every course, competition and project we deliver.", tile: "bg-amber-100 text-amber-700", line: "border-amber-400" },
  { icon: Globe2, title: "Impact", text: "Measured by the teachers trained, students placed and businesses served.", tile: "bg-emerald-100 text-emerald-700", line: "border-emerald-500" },
];

export default function About({ headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Who we are</p>
          <Heading className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            About Edu-Momentum
          </Heading>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            We work where education and technology meet: STEM programmes for schools, IT solutions for
            businesses, and professional training that leads to jobs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-blue-50 p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Building2 className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">Nex Core Alliance LLP</h3>
            <p className="mt-3 leading-relaxed text-slate-700">
              Nex Core Alliance LLP drives change in STEM education, IT solutions and professional
              development, and holds every project to the same standard.
            </p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-amber-950">
              <Lightbulb className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">Our brands</h3>
            <p className="mt-3 leading-relaxed text-slate-700">
              Education and technology are the twin pillars of progress. We build on both through three brands:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {brands.map((b) => (
                <li key={b.name} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${b.cls}`}>{b.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">Our core values</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text, tile, line }) => (
              <div key={title} className={`border-t-4 pt-6 ${line}`}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tile}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h4 className="mt-4 text-lg font-semibold text-slate-900">{title}</h4>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Planning a <span className="text-amber-300">STEM programme</span> or an{" "}
              <span className="text-sky-300">IT project</span>?
            </h3>
            <p className="mt-3 max-w-xl text-slate-300">Tell us what you need and we’ll reply within 24 hours.</p>
          </div>
          <Link href="/contact" className="btn bg-amber-400 text-slate-900 hover:bg-amber-300">
            Contact us <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
