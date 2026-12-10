import Image from "next/image";
import { ArrowRight, Target, Wallet, Cpu, Megaphone, BarChart3 } from "lucide-react";
import { whatsapp } from "@/lib/site";

const reasons = [
  { icon: Target, title: "Strategy built for you", text: "Plans shaped around your goals, with results you can measure.", tile: "bg-blue-600 text-white", card: "bg-blue-50 sm:col-span-2" },
  { icon: Wallet, title: "Cost-effective delivery", text: "Solutions sized to your budget and designed to return what you spend.", tile: "bg-amber-400 text-amber-950", card: "bg-white" },
  { icon: Cpu, title: "Digital transformation", text: "Hands-on expertise in technology, marketing and growth.", tile: "bg-emerald-500 text-white", card: "bg-white" },
  { icon: Megaphone, title: "More visibility online", text: "Reach the customers you want and keep them engaged.", tile: "bg-rose-500 text-white", card: "bg-white" },
  { icon: BarChart3, title: "Clear reporting", text: "Transparent performance tracking and regular updates.", tile: "bg-sky-500 text-white", card: "bg-white" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Why partner with us</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            IT solutions tailored to your business.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Alongside our education work, we help businesses plan, build and grow with technology.
          </p>
          <a
            href={whatsapp("Hello, I am interested in your business solutions.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            Discuss your project <ArrowRight className="h-5 w-5" />
          </a>
          <Image
            src="/images/rb_2148901520.png"
            alt="People talking through questions together"
            width={2000}
            height={2000}
            sizes="(min-width: 1024px) 400px, 80vw"
            className="mt-10 w-full max-w-sm"
          />
        </div>

        <ol className="grid content-start gap-4 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text, tile, card }) => (
            <li key={title} className={`rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:p-8 ${card}`}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tile}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
