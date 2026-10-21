type Props = {
  title: string;
  intro: string;
};

export default function PageHero({ title, intro }: Props) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h1 className="font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-steel">{intro}</p>
      </div>
    </section>
  );
}
