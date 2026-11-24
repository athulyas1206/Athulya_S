export default function SectionHeading({
  note,
  title,
  intro,
}: {
  note: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-hand text-2xl text-terracotta">{note}</p>
      <h2 className="mt-1 font-serif text-4xl leading-tight font-semibold sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-ink-soft">{intro}</p>}
    </div>
  );
}