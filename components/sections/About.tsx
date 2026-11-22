import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

const isPlaceholder = (text: string) => text.startsWith("TODO");

export default function About() {
  const { about } = site;

  return (
    <section id="about" className="border-t border-ink/10 py-24">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        {/* Left: heading, sticks while you read on desktop */}
        <Reveal>
          <div className="md:sticky md:top-28">
            <p className="font-hand text-2xl text-terracotta">{about.note}</p>
            <h2 className="mt-1 font-serif text-4xl leading-tight font-semibold sm:text-5xl">
              {about.heading}
            </h2>
          </div>
        </Reveal>

        {/* Right: short conversational blocks */}
        <div className="space-y-10">
          {about.blocks.map((block, i) => (
            <Reveal key={block.label} delay={i * 0.08}>
              <h3 className="text-xs font-medium tracking-widest text-ink-soft uppercase">
                {block.label}
              </h3>
              <p
                className={`mt-2 font-serif text-xl leading-relaxed sm:text-2xl ${
                  isPlaceholder(block.text)
                    ? "rounded border border-dashed border-terracotta/50 p-3 text-ink-soft"
                    : ""
                }`}
              >
                {block.text}
              </p>
            </Reveal>
          ))}

          <Reveal>
            <ul className="flex flex-wrap gap-2 pt-2">
              {about.details.map((d) => (
                <li
                  key={d}
                  className={`rounded-full px-4 py-1.5 font-hand text-xl ${
                    isPlaceholder(d)
                      ? "border border-dashed border-terracotta/50 text-ink-soft"
                      : "bg-highlight/60"
                  }`}
                >
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}