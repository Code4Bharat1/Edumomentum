import Link from "next/link";
import { Facebook, Linkedin, Instagram, Youtube, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { EMAIL, PHONE, PHONE_HREF, policies, whatsapp } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61570113656994", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/105730702/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/nexcorealliancellp/", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/channel/UCYqpIltw48XxkMRLC-HCgag", label: "YouTube" },
];

const linkClass = "text-sm text-slate-600 transition-colors hover:text-blue-600";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-5">
          <Link href="/" className="inline-block">
            <img src="/l.png" alt="Edu-Momentum LLP" className="h-12 w-auto" />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-slate-600">
            STEM education, IT solutions and job-oriented training since 2011.
          </p>
          <div className="flex gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-slate-900">Quick links</h2>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-slate-900">Policies</h2>
          <ul className="space-y-3">
            {policies.map((p) => (
              <li key={p.href}><Link href={p.href} className={linkClass}>{p.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-slate-900">Contact</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>{EMAIL}</a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <a href={PHONE_HREF} className={linkClass}>{PHONE}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <a href="https://maps.app.goo.gl/DzBt4BdL9BH4MRga9" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Off BKC, Mumbai, India 400070
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© 2011–{new Date().getFullYear()} NexCoreAlliance. All rights reserved.</p>
          <p>
            Built by{" "}
            <a href="https://code4bharat.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:text-blue-700">
              Code4Bharat
            </a>
          </p>
        </div>
      </div>

      <a
        href={whatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-600"
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </a>
    </footer>
  );
}
