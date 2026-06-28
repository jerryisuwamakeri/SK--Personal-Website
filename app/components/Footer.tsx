import { socials, site } from "@/lib/content";
import { socialIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-night-line bg-night-deep">
      <div className="wrap flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <p className="text-xs text-silver-dim">
          © {year} {site.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {socials.map((s) => {
            const Icon = socialIcon(s.short);
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-silver/60 transition-all hover:border-white/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
