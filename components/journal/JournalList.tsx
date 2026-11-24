"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import JournalRow from "./JournalRow";
import type { JournalMeta } from "@/lib/content";

export default function JournalList({ entries }: { entries: JournalMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(entries.map((e) => e.category)))],
    [entries]
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter(
      (e) =>
        (category === "All" || e.category === category) &&
        (!q || `${e.title} ${e.excerpt} ${e.category}`.toLowerCase().includes(q))
    );
  }, [entries, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notes by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/25 text-ink-soft hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="relative block sm:w-64">
          <span className="sr-only">Search notes</span>
          <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes"
            className="w-full rounded-full border border-ink/25 bg-transparent py-2 pr-4 pl-9 text-sm outline-none focus:border-terracotta"
          />
        </label>
      </div>

      <div className="mt-10 border-b border-ink/15" aria-live="polite">
        {shown.length === 0 ? (
          <p className="border-t border-ink/15 py-10 text-ink-soft">No notes match that.</p>
        ) : (
          shown.map((e) => <JournalRow key={e.slug} entry={e} />)
        )}
      </div>
    </div>
  );
}