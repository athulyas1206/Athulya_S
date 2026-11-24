import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import type { ProjectMeta } from "@/lib/content";

export default function ProjectSidebar({ project }: { project: ProjectMeta }) {
  return (
    <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
      {project.tech.length > 0 && (
        <div>
          <h2 className="text-xs font-medium tracking-widest text-ink-soft uppercase">Built with</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      )}

      {(project.github || project.demo) && (
        <div className="flex flex-col items-start gap-3">
          {project.github && <Button href={project.github}>View code on GitHub</Button>}
          {project.demo && (
            <Button href={project.demo} variant="outline">
              Live demo
            </Button>
          )}
        </div>
      )}
    </aside>
  );
}