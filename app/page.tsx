import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Research from "@/components/sections/Research";
import JournalPreview from "@/components/sections/JournalPreview";
import Contact from "@/components/sections/Contact";
import { getFeaturedProjects, getLatestJournal } from "@/lib/content";

export default function Home() {
  const featured = getFeaturedProjects();
  const latest = getLatestJournal(3);

  return (
    <main id="main">
      <Hero />
      <About />
      <Education />
      <Experience />
      <FeaturedProjects projects={featured} />
      <Research />
      <JournalPreview entries={latest} />
      <Contact />
    </main>
  );
}