"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, socials, site } from "@/lib/content";
import { socialIcon } from "./Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="wrap flex items-center justify-between py-5">
        {/* Wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="display text-2xl tracking-[0.18em] text-silver transition-colors group-hover:text-white">
            S<span className="text-ember">/</span>K
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.3em] text-silver-dim sm:inline">
            Investigative Journalist
          </span>
        </Link>

        {/* Desktop floating pill */}
        <nav className="hidden items-center gap-1 rounded-full glass px-2 py-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all ${
                isActive(link.href)
                  ? "bg-silver text-night"
                  : "text-silver/70 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="hidden items-center gap-2 md:flex">
          {socials.map((s) => {
            const Icon = socialIcon(s.short);
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full glass text-silver/70 transition-all hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full glass md:hidden"
        >
          <span
            className={`block h-0.5 w-5 bg-silver transition-all ${
              open ? "translate-y-[8px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-silver transition-all ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-silver transition-all ${
              open ? "-translate-y-[8px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-night/95 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`display text-6xl transition-all duration-500 ${
                isActive(link.href) ? "text-white" : "text-silver/50"
              } hover:text-white`}
              style={{
                transitionDelay: open ? `${i * 70 + 100}ms` : "0ms",
                transform: open ? "translateY(0)" : "translateY(20px)",
                opacity: open ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 px-8 pb-12">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold uppercase tracking-widest text-silver/70"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="px-8 pb-10 text-xs uppercase tracking-[0.3em] text-silver-dim">
          {site.email}
        </p>
      </div>
    </header>
  );
}
