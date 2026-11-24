import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import JournalRow from "@/components/journal/JournalRow";
import type { JournalMeta } from "@/lib/content";

export default function JournalPreview({ entries }: { entries: JournalMeta[] }) {
  return (
    <section id="journal" className="border-t border-ink/10 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            note="things I've been learning lately"
            title="Notes from the Journey"
            intro="A place for ideas, experiments, things that finally clicked, things that didn't work, and what I'm exploring next."
          />
        </Reveal>

        <div className="mt-12 border-b border-ink/15">
          {entries.map((e, i) => (
            <Reveal key={e.slug} delay={i * 0.06}>
              <JournalRow entry={e} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Button href="/journal">Read All Notes</Button>
        </div>
      </Container>
    </section>
  );
}