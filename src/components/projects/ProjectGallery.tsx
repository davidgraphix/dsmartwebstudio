"use client";

import { useState } from "react";
import { ORDERED_PROJECTS, availableFilters, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectShowcase } from "./ProjectShowcase";

type Filter = "All" | ProjectCategory;

/** The full portfolio with its category filter, in the studio's own order. */
export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible =
    filter === "All"
      ? ORDERED_PROJECTS
      : ORDERED_PROJECTS.filter((project) => project.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {availableFilters().map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={cn(
              "h-11 rounded-lg border px-4 text-[14px] font-semibold transition-colors duration-200",
              filter === option
                ? "border-navy bg-navy text-white"
                : "border-ink/20 text-ink/75 hover:border-navy hover:text-navy",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {`Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
      </p>

      <div className="mt-14 space-y-20 sm:space-y-24 lg:space-y-28">
        {visible.map((project, index) => (
          <ProjectShowcase
            // Keying on the filter forces a clean remount, so the stage
            // registry never holds an entry for a project that left the page.
            key={`${filter}-${project.slug}`}
            project={project}
            index={index}
            headingLevel="h2"
          />
        ))}
      </div>
    </>
  );
}
