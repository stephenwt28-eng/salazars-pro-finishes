import Gallery, { type Photo } from "@/components/Gallery";
import PageHero from "@/components/PageHero";

type Props = {
  title: string;
  intro: string;
  photos: Photo[];
};

export default function ServicePage({ title, intro, photos }: Props) {
  return (
    <>
      <PageHero title={title} intro={intro} />
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <Gallery photos={photos} />
      </section>
    </>
  );
}
