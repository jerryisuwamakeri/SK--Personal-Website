import Image from "next/image";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  image = "/images/hero-new-2.jpg",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-night-deep pb-16 pt-40">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_25%] opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/40" />
      </div>
      <div className="wrap relative z-10">
        <p className="kicker">
          <span className="h-px w-10 bg-ember" />
          {eyebrow}
        </p>
        <h1 className="display mt-5 max-w-4xl text-6xl text-silver sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver/70 sm:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
