import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";
import { socialIcon } from "../components/Icons";
import { contactChannels, socials, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "For media, research, or institutional inquiries. Secure communication channels available for sensitive matters.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engagement & Contact"
        title="Get in touch"
        intro="For media, research, or institutional inquiries. Secure communication channels are available for sensitive matters."
        image="/images/hero-new-4.jpg"
      />

      {/* Giant email CTA */}
      <section className="vignette border-b border-night-line">
        <div className="wrap py-24 text-center md:py-28">
          <Reveal>
            <p className="kicker justify-center">Reach out directly</p>
            <a
              href={`mailto:${site.email}`}
              className="display mt-6 block break-words text-5xl text-silver transition-colors hover:text-white sm:text-7xl lg:text-8xl"
            >
              {site.email}
            </a>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {socials.map((s) => {
                const Icon = socialIcon(s.short);
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-ghost"
                  >
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Channels */}
      <section className="wrap py-24 md:py-28">
        <Reveal>
          <p className="kicker justify-center text-center">How I can help</p>
          <h2 className="display mt-4 text-center text-5xl text-silver sm:text-6xl">
            Inquiries &amp; collaboration
          </h2>
          <div className="rule" />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {contactChannels.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <div className="card group h-full p-8">
                <span className="display text-5xl text-white/10 transition-colors group-hover:text-ember/40">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-silver">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/60">
                  {c.text}
                </p>
                <a
                  href={`mailto:${c.email}`}
                  className="link-underline mt-6 inline-block text-sm font-semibold text-ember"
                >
                  {c.email}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Middle Belt Times card */}
        <Reveal delay={120}>
          <a
            href={site.middleBeltTimesUrl}
            target="_blank"
            rel="noreferrer"
            className="card group mt-6 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-silver">
                Visit Middle Belt Times
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-silver/60">
                For published investigations and ongoing reporting from the
                independent civic newsroom.
              </p>
            </div>
            <span className="link-underline whitespace-nowrap text-sm font-semibold text-ember">
              middlebelttimes.com →
            </span>
          </a>
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-14 max-w-xl text-center text-sm text-silver-dim">
            For sensitive matters, secure communication channels are available on
            request.
          </p>
        </Reveal>
      </section>
    </>
  );
}
