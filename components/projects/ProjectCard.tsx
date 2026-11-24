import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Tag from "@/components/ui/Tag";
import type { ProjectMeta } from "@/lib/content";
import { todoStyle } from "@/lib/format";

export default function ProjectCard({
  project,
  variant = "default",
}: {
  project: ProjectMeta;
  variant?: "default" | "wide";
}) {
  const wide = variant === "wide";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <article
        className={`flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white/60 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-20px_rgba(34,32,28,0.45)] ${
          wide ? "lg:flex-row" : ""
        }`}
      >
        <div
          className={`relative aspect-[16/10] overflow-hidden bg-paper-dark ${
            wide ? "lg:aspect-auto lg:min-h-[320px] lg:w-3/5" : ""
          }`}
        >
          {project.cover ? (
            <Image
              src={project.cover}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes={wide ? "(min-width: 1024px) 600px, 90vw" : "(min-width: 768px) 450px, 90vw"}
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-hand text-2xl text-ink-soft">
              cover image goes here
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className={`font-hand text-xl text-terracotta ${todoStyle(project.category)}`}>
            {project.category}
          </p>
          <h3 className={`mt-1 font-serif text-2xl font-semibold ${todoStyle(project.title)}`}>
            {project.title}
          </h3>
          <p className={`mt-2 text-ink-soft ${todoStyle(project.summary)}`}>{project.summary}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-medium text-terracotta-deep">
            View project
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}