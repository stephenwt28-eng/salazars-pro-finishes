import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import photos from "@/data/photos.json";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

const services = [
  { title: "Kitchen Finishes", href: "/kitchens", photo: photos.kitchens[0] },
  { title: "Outdoors", href: "/outdoors", photo: photos.fences[0] },
  { title: "Furniture", href: "/furniture", photo: photos.furniture[0] },
];

// One photo from each category, shown behind the hero text
const heroSlides = [photos.kitchens[0], photos.fences[3], photos.furniture[5]];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <HeroSlider photos={heroSlides} />
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-36">
          <h1 className="max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            {site.tagline}
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={site.phoneHref}
              className="bg-white px-6 py-3 font-medium text-navy hover:bg-mist"
            >
              Call {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-6 py-3 font-medium hover:bg-white/10"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${site.email}`}
              className="border border-white px-6 py-3 font-medium hover:bg-white/10"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl md:text-4xl">What we do</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group block overflow-hidden bg-mist"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Image
                  src={s.photo.src}
                  alt={s.photo.alt}
                  width={s.photo.width}
                  height={s.photo.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              </div>
              <span className="block p-5 font-display text-xl">{s.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl md:text-4xl">What customers say</h2>
          <div
            className={`mt-8 grid gap-6 ${
              reviews.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"
            }`}
          >
            {reviews.map((r, i) => {
              const paragraphs = r.quote.split("\n\n");
              return (
                <figure
                  key={i}
                  className={`bg-mist p-6 ${reviews.length === 1 ? "md:max-w-2xl" : ""}`}
                >
                  <blockquote className="space-y-4 font-display text-xl text-navy">
                    {paragraphs.map((p, pi) => (
                      <p key={pi}>
                        {pi === 0 && "“"}
                        {p}
                        {pi === paragraphs.length - 1 && "”"}
                      </p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-4 text-steel">
                    {r.author}
                    {r.project ? ` — ${r.project}` : ""}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Meet the owner</h2>
            <p className="mt-4 max-w-2xl text-lg">
              {site.owner} brings 20 years of finishing experience to every
              kitchen, deck, and piece of furniture that comes through the
              shop &mdash; every project carries his name, so it carries his
              standards too.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block bg-navy px-6 py-3 text-white hover:bg-navy-deep"
            >
              About Me
            </Link>
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden md:ml-auto md:mr-0">
            <Image
              src="/images/other/salazar-at-work.jpeg"
              alt={`${site.owner} at work`}
              width={1200}
              height={1600}
              sizes="(min-width: 768px) 33vw, 80vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
