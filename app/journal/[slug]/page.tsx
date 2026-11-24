import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import MDXContent from "@/components/mdx/MDXContent";
import JournalRow from "@/components/journal/JournalRow";
import { getAllJournal, getJournalEntry } from "@/lib/content";
import { formatDate, todoStyle } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllJournal().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) return {};
  const { title, excerpt } = entry.meta;
  return { title, description: excerpt, openGraph: { title, description: excerpt, type: "article" } };
}

export default async function JournalEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  const { meta, content } = entry;
  const others = getAllJournal().filter((e) => e.slug !== meta.slug);
  const sameCategory = others.filter((e) => e.category === meta.category);
  const related = (sameCategory.length > 0 ? sameCategory : others).slice(0, 2);

  return (
    <main id="main" className="py-16">
      <Container>
        <Link href="/journal" className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-terracotta-deep">
          <ArrowLeft size={16} /> Back to journal
        </Link>

        <article className="mx-auto mt-10 max-w-3xl">
          <header>
            <p className={`font-hand text-2xl text-terracotta ${todoStyle(meta.category)}`}>{meta.category}</p>
            <h1 className={`mt-1 font-serif text-4xl leading-tight font-semibold sm:text-5xl ${todoStyle(meta.title)}`}>
              {meta.title}
            </h1>
            <p className="mt-4 text-sm text-ink-soft">
              {formatDate(meta.date)} · {meta.readingTime}
            </p>
          </header>

          <div className="mt-10">
            <MDXContent source={content} />
          </div>

          <Link href="/journal" className="mt-14 inline-flex items-center gap-1 text-sm font-medium text-terracotta-deep hover:underline">
            <ArrowLeft size={16} /> Back to all notes
          </Link>
        </article>

        {related.length > 0 && (
          <section aria-labelledby="more" className="mx-auto mt-20 max-w-5xl">
            <h2 id="more" className="font-serif text-3xl font-semibold">
              Keep reading
            </h2>
            <div className="mt-6 border-b border-ink/15">
              {related.map((e) => (
                <JournalRow key={e.slug} entry={e} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}