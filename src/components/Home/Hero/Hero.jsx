import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsapp } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-slate-900">
      <video autoPlay loop muted playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden">
        <source src="/3.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/20" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-[enter_0.8s_ease-out_both]">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Edu-Momentum LLP · Since 2011</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            STEM education, IT solutions and job-ready training.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
            We run STEM programmes and competitions for schools, build software for businesses, and train
            students for IT roles through Education.Code4Bharat.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp("Hello! I'm interested in learning more about your programs.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Message us on WhatsApp <ArrowRight className="h-5 w-5" />
            </a>
            <Link href="/about" className="btn border border-white/40 text-white hover:bg-white/10">
              About Edu-Momentum
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
