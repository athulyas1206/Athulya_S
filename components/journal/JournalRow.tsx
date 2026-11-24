import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { JournalMeta } from "@/lib/content";
import { formatDate, todoStyle } from "@/lib/format";

export default function JournalRow({ entry }: { entry: JournalMeta }) {
  return (
    <Link
      href={`/journal/${entry.slug}`}
      className="group grid gap-3 border-t border-ink/15 py-8 focus-visible:outline-2 focus-visible:outline-terracotta md:grid-cols-[11rem_1fr_7rem] md:gap-8"
    >
      <div>
        <p className="text-sm text-ink-soft">{formatDate(entry.date)}</p>
        <p className={`mt-1 font-hand text-xl text-terracotta ${todoStyle(entry.category)}`}>
          {entry.category}
        </p>
      </div>
      <div>
        <h3 className={`font-serif text-2xl font-semibold transition-colors group-hover:text-terracotta-deep ${todoStyle(entry.title)}`}>
          {entry.title}
        </h3>
        <p className={`mt-2 text-ink-soft ${todoStyle(entry.excerpt)}`}>{entry.excerpt}</p>
      </div>
      <p className="flex items-center gap-2 text-sm text-ink-soft md:justify-end">
        {entry.readingTime}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </p>
    </Link>
  );
}