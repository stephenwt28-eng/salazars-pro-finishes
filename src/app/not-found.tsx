import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-24 text-center md:py-36">
        <p className="font-display text-2xl text-steel">404</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-steel">
          The page you&rsquo;re looking for doesn&rsquo;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-white px-6 py-3 font-medium text-navy hover:bg-mist"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
