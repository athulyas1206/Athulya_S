import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import { todoStyle } from "@/lib/format";

export default function Education() {
  return (
    <section id="education" className="border-t border-ink/10 py-24">
      <Container>
        <Reveal>
          <SectionHeading note="the journey so far" title="Where I learned" />
        </Reveal>

        <ol className="relative mt-16">
          {/* the dotted line: left on mobile, centered on desktop */}
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-4 border-l-2 border-dotted border-ink/30 md:left-1/2"
          />

          {education.map((item, i) => {
            const onLeft = i % 2 === 0;
            return (
              <li
                key={item.institution + i}
                className="relative pb-14 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute top-2 left-4 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-terracotta bg-paper md:left-1/2"
                />
                <Reveal className={onLeft ? "md:col-start-1" : "md:col-start-2"}>
                  <p className={`font-hand text-xl text-terracotta ${todoStyle(item.years)}`}>
                    {item.years}
                  </p>
                  <h3 className={`mt-1 font-serif text-2xl font-semibold ${todoStyle(item.institution)}`}>
                    {item.institution}
                  </h3>
                  <p className={`mt-1 text-sm font-medium tracking-wide text-ink-soft ${todoStyle(item.qualification)}`}>
                    {item.qualification}
                  </p>
                  <p className={`mt-3 text-ink-soft ${todoStyle(item.description)}`}>
                    {item.description}
                  </p>

                  {item.achievements && item.achievements.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft marker:text-terracotta">
                      {item.achievements.map((a) => (
                        <li key={a} className={todoStyle(a)}>{a}</li>
                      ))}
                    </ul>
                  )}

                  {item.photo && (
                    <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-lg bg-paper-dark">
                      <Image
                        src={item.photo.src}
                        alt={item.photo.alt}
                        fill
                        sizes="(min-width: 768px) 400px, 90vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}