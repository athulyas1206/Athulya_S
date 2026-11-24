import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

function readFolder(folder: string) {
  const dir = path.join(process.cwd(), "content", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return { slug, data, content };
    });
}

/* ---------- Projects ---------- */

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  cover?: string;
  category: string;
  tags: string[];
  tech: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  order: number;
  screenshots: { src: string; alt: string }[];
  related: string[];
};

function toProjectMeta(slug: string, data: Record<string, any>): ProjectMeta {
  return {
    slug,
    title: data.title ?? slug,
    summary: data.summary ?? "",
    cover: data.cover || undefined,
    category: data.category ?? "Project",
    tags: data.tags ?? [],
    tech: data.tech ?? [],
    github: data.github || undefined,
    demo: data.demo || undefined,
    featured: Boolean(data.featured),
    order: Number(data.order ?? 99),
    screenshots: data.screenshots ?? [],
    related: data.related ?? [],
  };
}

export function getAllProjects(): ProjectMeta[] {
  return readFolder("projects")
    .map(({ slug, data }) => toProjectMeta(slug, data))
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjects()
    .filter((p) => p.featured)
    .slice(0, 3);
}

export function getProject(slug: string) {
  const entry = readFolder("projects").find((e) => e.slug === slug);
  if (!entry) return null;
  return { meta: toProjectMeta(entry.slug, entry.data), content: entry.content };
}

/* ---------- Journal ---------- */

export type JournalMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readingTime: string;
};

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

function toJournalMeta(
  slug: string,
  data: Record<string, any>,
  content: string
): JournalMeta {
  return {
    slug,
    title: data.title ?? slug,
    date: toDateString(data.date),
    category: data.category ?? "Notes",
    excerpt: data.excerpt ?? "",
    readingTime: readingTime(content).text,
  };
}

export function getAllJournal(): JournalMeta[] {
  return readFolder("journal")
    .map(({ slug, data, content }) => toJournalMeta(slug, data, content))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLatestJournal(count: number): JournalMeta[] {
  return getAllJournal().slice(0, count);
}

export function getJournalEntry(slug: string) {
  const entry = readFolder("journal").find((e) => e.slug === slug);
  if (!entry) return null;
  return {
    meta: toJournalMeta(entry.slug, entry.data, entry.content),
    content: entry.content,
  };
}