"use client";

import { useState } from "react";

import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/project";

type ProjectFilter = "all" | ProjectCategory;

const categoryLabels: Record<ProjectFilter, string> = {
  all: "All Projects",
  personal: "Personal",
  research: "Research",
  academic: "Academic",
  "open-source": "Open Source",
};

const categories: ProjectFilter[] = [
  "all",
  ...new Set(projects.map((project) => project.category)),
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectFilter>("all");

  const filteredProjects = projects
    .filter(
      (project) =>
        selectedCategory === "all" || project.category === selectedCategory,
    )
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 space-y-3">
          <p className="font-mono text-sm text-accent">// 03. PROJECTS</p>

          <h2
            id="projects-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Turning ideas into reality
            <span className="text-accent">.</span>
          </h2>

          <p className="max-w-2xl text-muted">
            A collection of personal projects, open-source contributions and
            technical experiments.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-6 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`
                rounded-lg border px-4 py-2
                font-mono text-sm cursor-pointer
                motion-safe:transition-colors duration-200
                ${
                  selectedCategory === category
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-surface text-muted hover:border-accent/50 hover:text-foreground"
                }
              `}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        {/* Project Counter */}
        <p aria-live="polite" className="mb-6 font-mono text-xs text-muted">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="rounded-xl border border-dashed border-border py-12 text-center">
            <p className="font-mono text-sm text-muted">No projects found.</p>
          </div>
        )}
      </div>
    </section>
  );
}
