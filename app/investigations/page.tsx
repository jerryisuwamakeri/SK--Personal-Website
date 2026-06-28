import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { investigations, focusAreas, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Investigations",
  description:
    "Investigative work driven by field research, primary sources, and a commitment to documenting what institutions often ignore.",
};

export default function InvestigationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investigations & Reports"
        title="The Work"
        intro="From illegal mining networks to prison corruption and conflict reporting — investigations rooted in field data, lived experience, and civic courage."
        image="/images/hero-new-1.jpg"
      />

      {/* Cards */}
      <section className="wrap py-24 md:py-28">
        <div className="grid gap-7 lg:grid-cols-2">
          {investigations.map((inv, i) => (
            <Reveal key={inv.slug} delay={(i % 2) * 100}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10">
                <div className="absolute inset-0">
                  <Image
                    src={`/images/hero-new-${(i % 4) + 1}.jpg`}
                    alt=""
                    fill
                    sizes="(max-width:1024px) 90vw, 640px"
                    className="object-cover opacity-20 transition-all duration-700 group-hover:scale-110 group-hover:opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/90 to-night/60" />
                </div>
                <div className="relative flex min-h-[22rem] flex-col p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ember">
                      {inv.category}
                    </span>
                    <span className="display text-3xl text-white/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-wide text-silver transition-colors group-hover:text-white">
                    {inv.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-silver/65">
                    {inv.summary}
                  </p>
                  {inv.impact && (
                    <div className="mt-6 rounded-2xl border border-white/10 bg-night/60 px-5 py-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ember">
                        Impact
                      </p>
                      <p className="mt-1.5 text-sm text-silver/80">
                        {inv.impact}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Focus areas */}
      <section className="border-t border-night-line bg-night-deep">
        <div className="wrap py-24 md:py-28">
          <Reveal>
            <p className="kicker justify-center text-center">Areas of Focus</p>
            <h2 className="display mt-4 text-center text-5xl text-silver sm:text-6xl">
              Where the reporting goes deep
            </h2>
            <div className="rule" />
          </Reveal>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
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
        </div>
      </section>

      {/* CTA */}
      <section className="vignette wrap py-24 text-center md:py-28">
        <Reveal>
          <h2 className="display text-5xl text-silver sm:text-7xl">
            Continued accountability work
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-silver/65">
            New investigations are published through Middle Belt Times — an
            independent civic newsroom covering security, governance, and human
            rights across Nigeria&apos;s volatile center.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={site.middleBeltTimesUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-solid"
            >
              Visit Middle Belt Times
            </a>
            <Link href="/contact" className="pill-ghost">
              Request an Interview
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
