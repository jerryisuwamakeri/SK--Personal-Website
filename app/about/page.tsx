import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { timeline, recognitions, middleBeltTimes, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "A journey shaped by lived experience, civic courage, and an uncompromising commitment to accountability journalism.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="From Witness to Investigative Authority"
        title="The Story"
        intro="A journey shaped by lived experience and civic courage — an uncompromising commitment to accountability journalism rooted in field data and primary sources."
        image="/images/hero-new-3.jpg"
      />

      {/* Bio + portrait */}
      <section className="vignette">
        <div className="wrap grid items-center gap-14 py-24 md:grid-cols-[0.85fr_1.15fr] md:py-28">
          <Reveal>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10">
                <Image
                  src="/images/portrait.jpeg"
                  alt="Steven Kefas"
                  fill
                  sizes="(max-width:768px) 90vw, 380px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
              </div>
              <div className="glass absolute -bottom-5 -right-4 rounded-2xl px-5 py-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-silver/55">
                  Senior Analyst
                </p>
                <p className="display text-2xl text-ember">ORFA</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="kicker">
              <span className="h-px w-10 bg-ember" />
              Witness to Injustice
            </p>
            <h2 className="display mt-5 text-4xl text-silver sm:text-5xl lg:text-6xl">
              Journalist. Human rights defender. Founder of Middle Belt Times.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-silver/70 sm:text-lg">
              <p>
                Born and raised in Southern Kaduna, Nigeria — a region marked by
                cycles of violence, displacement, and systemic neglect. These
                formative experiences shaped an unwavering commitment to
                truth-telling.
              </p>
              <p>
                Today, Steven Kefas leads investigations into illegal mining,
                prison conditions, security sector failures, and governance
                challenges — holding institutions accountable through
                evidence-based reporting and sustained follow-up, despite ongoing
                risks.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vertical timeline — signature section */}
      <section className="border-t border-night-line bg-night-deep">
        <div className="wrap py-24 md:py-28">
          <Reveal>
            <p className="kicker justify-center text-center">The Journey</p>
            <h2 className="display mt-4 text-center text-5xl text-silver sm:text-6xl">
              From witness to authority
            </h2>
            <div className="rule" />
          </Reveal>

          <div className="relative mx-auto mt-20 max-w-5xl">
            {/* center line */}
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-ember/60 via-night-line to-transparent md:left-1/2 md:-translate-x-1/2" />

            {timeline.map((item, i) => {
              const right = i % 2 === 1;
              return (
                <Reveal key={item.title} delay={60}>
                  <div
                    className={`relative mb-12 flex md:mb-16 ${
                      right ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* node */}
                    <span className="absolute left-4 top-2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ember bg-night md:left-1/2">
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                    </span>

                    <div className="hidden w-1/2 md:block" />
                    <div
                      className={`w-full pl-12 md:w-1/2 md:pl-0 ${
                        right ? "md:pr-14 md:text-right" : "md:pl-14"
                      }`}
                    >
                      <div className="card p-6">
                        {item.year && (
                          <span className="display text-xl text-ember">
                            {item.year}
                          </span>
                        )}
                        <h3 className="mt-1 font-display text-2xl uppercase tracking-wide text-silver">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-silver/65">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="wrap py-24 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
          <Reveal>
            <p className="kicker">
              <span className="h-px w-10 bg-ember" />
              International Recognition
            </p>
            <h2 className="display mt-5 text-5xl text-silver sm:text-6xl">
              Cited by international observers.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-silver/70 sm:text-lg">
              The 162-day arbitrary detention drew international attention —
              underscoring the ongoing risks faced by journalists in Nigeria and
              reinforcing the importance of solidarity in defending press
              freedom.
            </p>
          </Reveal>

          <div className="space-y-3">
            {recognitions.map((r, i) => (
              <Reveal key={r} delay={i * 70}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5">
                  <span className="mt-0.5 font-display text-xl text-ember">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-silver/85">{r}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MBT */}
      <section className="border-t border-night-line bg-night-deep">
        <div className="wrap py-20 text-center md:py-24">
          <Reveal>
            <h2 className="display text-5xl text-silver sm:text-6xl">
              {middleBeltTimes.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-silver/70">
              {middleBeltTimes.lede}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/investigations" className="pill-solid">
                Explore Investigations
              </Link>
              <a
                href={site.middleBeltTimesUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-ghost"
              >
                Visit Middle Belt Times
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
