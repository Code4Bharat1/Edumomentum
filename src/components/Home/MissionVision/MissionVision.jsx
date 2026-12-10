import Image from "next/image";
import { Eye, Target, Check } from "lucide-react";

const blocks = [
  {
    icon: Eye,
    title: "Our vision",
    text: "To be a global leader in STEM education, IT solutions and professional training: an ecosystem where learning, innovation and technology create opportunities for people and businesses alike.",
    points: [
      "Practical STEM programmes for educators and students.",
      "IT solutions that move businesses forward.",
      "Jobs, and the skills professionals need to keep them.",
    ],
    card: "bg-sky-50",
    tile: "bg-sky-500 text-white",
    check: "text-sky-600",
  },
  {
    icon: Target,
    title: "Our mission",
    text: "Sustainable growth through education and technology, whether by organising global STEM competitions, delivering IT solutions or running job-oriented training.",
    points: [
      "Reach 10 million teachers in STEM education by 2030.",
      "Provide world-class IT solutions to businesses across the globe.",
      "Train and place thousands of students in IT roles through Education.Code4Bharat.",
    ],
    card: "bg-emerald-50",
    tile: "bg-emerald-500 text-white",
    check: "text-emerald-600",
  },
];

export default function MissionVision() {
  return (
    <section id="mission-vision" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="eyebrow">Mission and vision</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              <span className="text-blue-600">10 million teachers</span> in STEM education by 2030.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              That’s the goal behind everything we run, from school competitions to IT training and placement.
            </p>
          </div>
          <Image
            src="/missionofourcompany.png"
            alt="A person climbing steps towards a target"
            width={500}
            height={500}
            sizes="(min-width: 1024px) 360px, 70vw"
            className="mx-auto w-full max-w-xs lg:max-w-sm"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {blocks.map(({ icon: Icon, title, text, points, card, tile, check }) => (
            <div key={title} className={`rounded-2xl p-6 sm:p-8 ${card}`}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tile}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{text}</p>
              <ul className="mt-6 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-slate-800">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${check}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
