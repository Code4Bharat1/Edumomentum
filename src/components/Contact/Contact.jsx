"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, Globe, Send, Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { EMAIL, PHONE, PHONE_HREF, whatsapp } from "@/lib/site";

const channels = [
  { icon: Phone, title: "Phone", content: PHONE, sub: "Mon–Fri, 9:00 AM – 6:00 PM", href: PHONE_HREF, tile: "bg-blue-600 text-white" },
  { icon: Mail, title: "Email", content: EMAIL, sub: "We reply within 24 hours", href: `mailto:${EMAIL}`, tile: "bg-amber-400 text-amber-950" },
  { icon: MapPin, title: "Office", content: "Off BKC, Mumbai", sub: "Maharashtra, India", href: "https://maps.app.goo.gl/DzBt4BdL9BH4MRga9", external: true, tile: "bg-emerald-500 text-white" },
  { icon: Globe, title: "Website", content: "nexcorealliance.com", sub: "Visit our main website", href: "https://www.nexcorealliance.com", external: true, tile: "bg-rose-500 text-white" },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/105730702/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61570113656994" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/nexcorealliancellp/" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/channel/UCYqpIltw48XxkMRLC-HCgag" },
];

const subjects = ["General inquiry", "Partnership", "Careers", "Technical support", "Other"];
const empty = { name: "", email: "", phone: "", subject: "", message: "" };
const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20";

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [opened, setOpened] = useState(false);
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // The browser's own validation runs before this, so every required field is filled here.
  const submit = (e) => {
    e.preventDefault();
    const text = [
      "New enquiry from the Edu-Momentum website",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "Not provided"}`,
      `Subject: ${form.subject}`,
      "",
      form.message,
    ].join("\n");
    window.open(whatsapp(text), "_blank", "noopener");
    setOpened(true);
    setForm(empty);
  };

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Get in touch</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Contact us</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Questions about a STEM programme, an IT project, training or a partnership? Write to us and we
            reply within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-4">
            {channels.map(({ icon: Icon, title, content, sub, href, external, tile }) => (
              <a
                key={title}
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="card flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:border-blue-300 sm:p-6"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tile}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-slate-500">{title}</span>
                  <span className="block font-semibold text-slate-900 break-all">{content}</span>
                  <span className="block text-sm text-slate-500">{sub}</span>
                </span>
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:text-blue-600"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="card space-y-5">
            <h2 className="text-2xl font-semibold text-slate-900">Send us a message</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Full name *</span>
                <input name="name" required autoComplete="name" value={form.name} onChange={set} className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email *</span>
                <input type="email" name="email" required autoComplete="email" value={form.email} onChange={set} className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Phone</span>
                <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={set} className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Subject *</span>
                <select name="subject" required value={form.subject} onChange={set} className={field}>
                  <option value="">Choose a subject</option>
                  {subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Message *</span>
              <textarea name="message" rows={6} required value={form.message} onChange={set} className={`${field} resize-y`} placeholder="Tell us about your project or question" />
            </label>
            <button type="submit" className="btn-primary w-full">
              Continue in WhatsApp <Send className="h-5 w-5" />
            </button>
            <p className="text-center text-sm text-slate-500" aria-live="polite">
              {opened
                ? "WhatsApp opened in a new tab. Press send there to deliver your message."
                : "Your message opens in WhatsApp, ready to send."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
