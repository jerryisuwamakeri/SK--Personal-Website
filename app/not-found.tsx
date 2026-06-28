import Link from "next/link";

export default function NotFound() {
  return (
    <section className="vignette flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="display text-[28vw] leading-none text-white/10 sm:text-[18vw]">
        404
      </p>
      <h1 className="display -mt-6 text-5xl text-silver sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-silver/60">
        The page you are looking for could not be found.
      </p>
      <Link href="/" className="pill-solid mt-9">
        Return Home
      </Link>
    </section>
  );
}
