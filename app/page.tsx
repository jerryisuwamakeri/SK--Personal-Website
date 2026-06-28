import Link from "next/link";
import Image from "next/image";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Reveal from "./components/Reveal";
import {
  stats,
  focusAreas,
  investigations,
  middleBeltTimes,
  recognitions,
  site,
} from "@/lib/content";

export default function HomePage() {
  const featured = investigations.slice(0, 4);

  return (
    <>
      <Hero />

      <Marquee />

      {/* Intro / portrait split */}
      <section id="intro" className="vignette relative">
        <div className="wrap grid items-center gap-14 py-24 md:grid-cols-2 md:py-32">
          <Reveal>
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10">
                <Image
                  src="/images/hero-new-4.jpg"
                  alt="Steven Kefas"
                  fill
                  sizes="(max-width:768px) 90vw, 440px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
              </div>
              <div className="glass absolute -bottom-6 -right-4 rounded-2xl px-6 py-4">
                <p className="display text-4xl text-ember">162</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-silver/60">
                  Days detained
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="kicker">
              <span className="h-px w-10 bg-ember" />
              Evidence-Based Accountability
            </p>
            <h2 className="display mt-5 text-5xl text-silver sm:text-6xl lg:text-7xl">
              Exposing power when<br />institutions look away.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-silver/70 sm:text-lg">
              In-depth investigations into security, governance, and human rights
              across Nigeria&apos;s Middle Belt and beyond — driven by field
              research, primary sources, and a commitment to documenting what
              institutions often ignore.
            </p>
            <Link href="/about" className="pill-ghost mt-9">
              Read the full story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-night-line bg-night-deep">
        <div className="wrap grid divide-y divide-night-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="px-2 py-12 text-center sm:px-6">
                <p className="display text-4xl text-silver lg:text-5xl">
                  {s.value}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-silver/80">
                  {s.label}
                </p>
                <p className="mt-2 text-xs text-silver-dim">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Focus areas */}
      <section className="wrap py-24 md:py-32">
        <Reveal>
          <p className="kicker justify-center text-center">Areas of Focus</p>
          <h2 className="display mt-4 text-center text-5xl text-silver sm:text-6xl">
            Where the reporting goes deep
          </h2>
          <div className="rule" />
        </Reveal>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <div className="card group h-full p-7">
                <span className="display text-5xl text-white/10 transition-colors group-hover:text-ember/40">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-silver">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/60">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured investigations — hover-scale cards */}
      <section className="border-t border-night-line bg-night-deep">
        <div className="wrap py-24 md:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="kicker">
                  <span className="h-px w-10 bg-ember" />
                  Investigations &amp; Reports
                </p>
                <h2 className="display mt-4 text-5xl text-silver sm:text-6xl">
                  Selected work
                </h2>
              </div>
              <Link href="/investigations" className="pill-ghost">
                View all
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {featured.map((inv, i) => (
              <Reveal key={inv.slug} delay={(i % 2) * 100}>
                <article className="group relative overflow-hidden rounded-3xl border border-white/10">
                  <div className="absolute inset-0">
                    <Image
                      src={`/images/hero-new-${(i % 4) + 1}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width:768px) 90vw, 600px"
                      className="object-cover opacity-25 transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night via-night/85 to-night/60" />
                  </div>
                  <div className="relative flex min-h-[20rem] flex-col justify-end p-8">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ember">
                      {inv.category}
                    </span>
                    <h3 className="mt-3 font-display text-3xl uppercase leading-[0.95] tracking-wide text-silver transition-colors group-hover:text-white">
                      {inv.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver/60">
                      {inv.summary}
                    </p>
                    {inv.impact && (
                      <p className="mt-5 border-t border-white/10 pt-4 text-xs text-silver/50">
                        <span className="font-semibold text-ember">Impact — </span>
                        {inv.impact}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition marquee-style strip */}
      <section className="wrap py-20">
        <Reveal>
          <p className="kicker justify-center text-center">International Recognition</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {recognitions.map((r) => (
              <span
                key={r}
                className="text-center text-sm font-medium text-silver/45 transition-colors hover:text-silver"
              >
                {r}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Middle Belt Times feature */}
      <section className="wrap pb-24 md:pb-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-night-raised p-9 md:p-16">
            <div className="vignette absolute inset-0" />
            <div className="relative">
              <p className="kicker">
                <span className="h-px w-10 bg-ember" />
                Independent Civic Newsroom
              </p>
              <h2 className="display mt-5 text-5xl text-silver sm:text-6xl lg:text-7xl">
                {middleBeltTimes.title}
              </h2>
              <p className="mt-7 max-w-3xl text-base leading-relaxed text-silver/70 sm:text-lg">
                {middleBeltTimes.lede}
              </p>
              <a
                href={site.middleBeltTimesUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-solid mt-9"
              >
                Visit Middle Belt Times
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="border-t border-night-line vignette">
        <div className="wrap py-24 text-center md:py-28">
          <Reveal>
            <p className="kicker justify-center">Engagement &amp; Contact</p>
            <h2 className="display mt-4 text-5xl text-silver sm:text-7xl">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-silver/65">
              For media, research, or institutional inquiries. Secure
              communication channels available for sensitive matters.
            </p>
            <Link href="/contact" className="pill-solid mt-9">
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
