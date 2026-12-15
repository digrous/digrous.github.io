import { FolderCode, ExternalLink, Star } from "lucide-react";
import { FiGithub } from "react-icons/fi";

import type { Project, ProjectStatus } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

const statusConfig: Record<
  ProjectStatus,
  {
    label: string;
    color: string;
  }
> = {
  development: {
    label: "In development",
    color: "text-yellow-500",
  },
  completed: {
    label: "Completed",
    color: "text-blue-400",
  },
  production: {
    label: "Production",
    color: "text-accent",
  },
  prototype: {
    label: "Prototype",
    color: "text-purple-400",
  },
  archived: {
    label: "Archived",
    color: "text-muted",
  },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const status = statusConfig[project.status];

  return (
    <article
      className={`
    group flex h-full flex-col gap-5
    rounded-xl border bg-surface p-6
    motion-safe:transition-colors duration-300
    ${
      project.featured
        ? "border-accent/50 hover:border-accent"
        : "border-border hover:border-accent/50"
    }
  `}
    >
        
      {/* Header */}
      <div className="flex items-center justify-between">
        <FolderCode
          size={28}
          strokeWidth={1.5}
          className="text-accent"
          aria-hidden="true"
        />

        <div className="flex items-center gap-4">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-muted hover:text-accent"
            >
              <FiGithub size={20} />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
              className="text-muted hover:text-accent"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Category */}
      <p className="font-mono text-xs uppercase text-muted">
        {project.category.replace(/-/g, " ")}
      </p>

      {/* Project Information */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">{project.title}</h3>

        <div
          className={`flex items-center gap-2 font-mono text-xs ${status.color}`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />

          {status.label}
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {project.description}
        </p>
      </div>

      {/* Highlights */}
      {!!project.highlights?.length && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Key features</h4>

          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-muted"
              >
                <span className="text-accent" aria-hidden="true">
                  ›
                </span>

                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technologies */}
      <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="
              rounded-md border border-border
              bg-background px-2.5 py-1
              font-mono text-xs text-muted
            "
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
