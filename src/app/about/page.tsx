import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        intro={`Meet ${site.owner}, owner of ${site.name}.`}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1fr_2fr] md:py-16">
        <div className="flex aspect-[3/4] items-center justify-center bg-mist text-navy">
          Photo coming soon
        </div>
        <div>
          <h2 className="font-display text-3xl">Bio</h2>
          {/* TODO: replace with the bio text from the client */}
          <p className="mt-4 text-lg">Bio coming soon.</p>
        </div>
      </section>
    </>
  );
}
