import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import MDXContent from "@/components/mdx/MDXContent";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectSidebar from "@/components/projects/ProjectSidebar";
import Screenshots from "@/components/projects/Screenshots";
import { getAllProjects, getProject } from "@/lib/content";
import { todoStyle } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const { title, summary, cover } = project.meta;
  return {
    title,
    description: summary,
    openGraph: { title, description: summary, images: cover ? [cover] : undefined },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { meta, content } = project;
  const related = getAllProjects().filter((p) => meta.related.includes(p.slug));

  return (
    <main id="main" className="py-16">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-terracotta-deep"
        >
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className={`font-hand text-2xl text-terracotta ${todoStyle(meta.category)}`}>
            {meta.category}
          </p>
          <h1 className={`mt-1 font-serif text-4xl leading-tight font-semibold sm:text-6xl ${todoStyle(meta.title)}`}>
            {meta.title}
          </h1>
          <p className={`mt-4 text-xl text-ink-soft ${todoStyle(meta.summary)}`}>{meta.summary}</p>
        </header>

        {meta.cover && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-paper-dark">
            <Image
              src={meta.cover}
              alt={`Cover image for ${meta.title}`}
              fill
              priority
              sizes="(min-width: 1152px) 1100px, 95vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
          <article className="max-w-3xl">
            <MDXContent source={content} />
          </article>
          <ProjectSidebar project={meta} />
        </div>

        <Screenshots items={meta.screenshots} />

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-24 border-t border-ink/10 pt-12">
            <h2 id="related" className="font-serif text-3xl font-semibold">
              More things I&apos;ve built
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}