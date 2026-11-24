"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { ProjectMeta } from "@/lib/content";

export default function ProjectsGallery({ projects }: { projects: ProjectMeta[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const shown = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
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

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}