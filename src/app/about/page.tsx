import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Meet the Founder"
        intro="20 Years of Experience. One Standard of Excellence."
      />

      <section className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <Image
            src="/images/other/salazar.jpeg"
            alt={`Portrait of ${site.owner}`}
            width={1151}
            height={1600}
            className="h-48 w-36 flex-none object-cover"
          />
          <div>
            <h2 className="font-display text-3xl">Jorge Arturo Salazar</h2>
            <p className="mt-1 text-steel">Founder of Salazar&rsquo;s Pro Finishes</p>
          </div>
        </div>

        <div className="mt-10 space-y-4 text-lg">
          <p>
            With 20 years of experience in the kitchen finishing industry, I
            have dedicated my career to mastering the craftsmanship,
            techniques, and processes that make a lasting difference in
            every project.
          </p>
          <p>
            I spent 14 years working with an established company, where I
            developed extensive hands-on experience and a deep
            understanding of the entire kitchen refinishing process. That
            experience helped shape the professional standards and work
            ethic behind Salazar&rsquo;s Pro Finishes.
          </p>
          <p>
            I founded this company with a clear philosophy: quality must be
            present from day one, not just in the final result.
          </p>
          <p>
            From the initial preparation and surface treatment to the
            application of finishes and final inspection, every stage of
            the process deserves the highest level of attention and
            commitment.
          </p>
          <p>
            At Salazar&rsquo;s Pro Finishes, we don&rsquo;t believe in
            shortcuts. We believe in doing things right, maintaining
            consistent quality standards, and treating every kitchen with
            the care and professionalism it deserves.
          </p>
          <p>
            For me, every project carries my name, my experience, and my
            reputation.
          </p>
          <p>
            Our commitment is simple: deliver professional craftsmanship
            and maintain the highest standards of quality throughout the
            entire process.
          </p>
        </div>

        <p className="mt-8 font-display text-2xl text-navy">
          Experience You Can Trust. Quality You Can See.
        </p>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-3xl px-6 py-12 text-center md:py-16">
          <h2 className="font-display text-2xl">See the process</h2>
          <video
            src="/images/other/salazar-timelapse.mp4"
            aria-label={`Time-lapse of ${site.owner} finishing a kitchen`}
            className="pointer-events-none mx-auto mt-6 h-[420px] select-none bg-ink object-cover"
            style={{ aspectRatio: "320 / 568" }}
            tabIndex={-1}
            disablePictureInPicture
            autoPlay
            muted
            loop
            playsInline
          />
          <p className="mt-2 text-sm text-steel">A finish project, start to finish.</p>
        </div>
      </section>
    </>
  );
}
