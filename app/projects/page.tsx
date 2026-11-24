import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've been building: experiments, college projects, and things I was curious about.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <main id="main" className="py-20">
      <Container>
        <Reveal>
          <SectionHeading
            note="the whole collection"
            title="Things I've been building"
            intro="Pick a category, or just wander."
          />
        </Reveal>
        <div className="mt-12">
          <ProjectsGallery projects={projects} />
        </div>
      </Container>
    </main>
  );
}