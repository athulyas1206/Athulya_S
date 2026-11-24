import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import JournalList from "@/components/journal/JournalList";
import { getAllJournal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Notes from the Journey",
  description: "Things I've been learning: ideas, experiments, and what finally clicked.",
};

export default function JournalPage() {
  const entries = getAllJournal();
  return (
    <main id="main" className="py-20">
      <Container>
        <Reveal>
          <SectionHeading
            note="all of it, in one place"
            title="Notes from the Journey"
            intro="Search, or filter by category."
          />
        </Reveal>
        <div className="mt-12">
          <JournalList entries={entries} />
        </div>
      </Container>
    </main>
  );
}