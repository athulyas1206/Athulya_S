import Image from "next/image";

export default function Screenshots({ items }: { items: { src: string; alt: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="screenshots" className="mt-20">
      <h2 id="screenshots" className="font-serif text-3xl font-semibold">
        Screenshots
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((s) => (
          <div key={s.src} className="relative aspect-[16/10] overflow-hidden rounded-lg border border-ink/10 bg-paper-dark">
            <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 45vw, 90vw" className="object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}