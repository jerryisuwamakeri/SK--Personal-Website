import { EyeIcon, ScaleIcon, ShieldIcon, MegaphoneIcon } from "./Icons";

const items = [
  { label: "Truth", Icon: EyeIcon },
  { label: "Accountability", Icon: ScaleIcon },
  { label: "Courage", Icon: ShieldIcon },
  { label: "Press Freedom", Icon: MegaphoneIcon },
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-night-line bg-night-deep py-6">
      <div className="flex w-max animate-marquee">
        {row.map(({ label, Icon }, i) => (
          <div key={i} className="flex items-center">
            <span className="display whitespace-nowrap px-8 text-3xl text-silver/30 sm:text-4xl">
              {label}
            </span>
            <Icon className="h-6 w-6 shrink-0 text-ember sm:h-7 sm:w-7" />
          </div>
        ))}
      </div>
    </div>
  );
}
