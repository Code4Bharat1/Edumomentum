"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Edu-Momentum home">
          <Image src="/l.png" width={180} height={56} alt="Edu-Momentum LLP" className="h-14 w-auto" priority />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-blue-600 after:transition-transform after:duration-300 ${
                  active ? "text-blue-600 after:scale-x-100" : "text-slate-700 after:scale-x-0 hover:text-blue-600 hover:after:scale-x-100"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link href="/contact" className="btn-primary px-5 py-2.5 text-[15px]">
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] bg-white px-4 pt-6 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block border-b border-slate-100 py-4 text-xl font-semibold ${
                pathname === link.href ? "text-blue-600" : "text-slate-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary mt-6 w-full">
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
