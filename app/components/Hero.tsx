"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroImages, heroTaglines, site } from "@/lib/content";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [tagline, setTagline] = useState(0);

  useEffect(() => {
    const a = setInterval(
      () => setActive((v) => (v + 1) % heroImages.length),
      5500
    );
    const b = setInterval(
      () => setTagline((v) => (v + 1) % heroTaglines.length),
      3600
    );
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-night-deep pb-16 pt-32">
      {/* Full-bleed rotating background */}
      <div className="absolute inset-0">
        {heroImages.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-[center_25%] transition-opacity duration-[1500ms] ${
              i === active ? "animate-kenburns opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Cinematic darkening */}
        <div className="absolute inset-0 bg-night/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/80 to-transparent" />
      </div>

      <div className="wrap relative z-10">
        <p className="kicker">
          <span className="h-px w-10 bg-ember" />
          {site.role}
        </p>

        <h1 className="display mt-6 text-[19vw] text-silver sm:text-[15vw] lg:text-[11vw]">
          <span className="block">Steven</span>
          <span className="block text-white">
            Kefas<span className="text-ember">.</span>
          </span>
        </h1>

        {/* Rotating tagline */}
        <div className="relative mt-2 h-9 sm:h-11">
          {heroTaglines.map((t, i) => (
            <p
              key={t}
              className={`absolute font-display text-2xl uppercase tracking-wide text-ember transition-all duration-700 sm:text-3xl ${
                i === tagline
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              {t}
            </p>
          ))}
        </div>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-silver/75 sm:text-lg">
          Investigative journalist, human rights defender, and founder of Middle
          Belt Times — committed to evidence-based accountability journalism.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/investigations" className="pill-solid">
            View Investigations
          </Link>
          <Link href="/about" className="pill-ghost">
            The Story
          </Link>
        </div>
      </div>

      {/* Scroll chevron */}
      <a
        href="#intro"
        aria-label="Scroll down"
        className="absolute bottom-8 right-6 z-20 hidden h-12 w-12 items-center justify-center rounded-full glass text-silver transition-all hover:text-white sm:flex"
      >
        <svg
          className="h-5 w-5 animate-float"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
