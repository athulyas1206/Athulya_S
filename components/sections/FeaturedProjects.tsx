import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import type { ProjectMeta } from "@/lib/content";

export default function FeaturedProjects({ projects }: { projects: ProjectMeta[] }) {
  return (
    <section id="projects" className="border-t border-ink/10 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            note="a few favourites"
            title="Things I've been building"
            intro="Some experiments, some college projects, some things I was curious enough to try—and a few that taught me more than I expected."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className={i === 0 ? "md:col-span-2" : ""}>
              <ProjectCard project={p} variant={i === 0 ? "wide" : "default"} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/projects" variant="outline">
            View All Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}