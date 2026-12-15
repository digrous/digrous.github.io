import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";

export default function TechStack() {
  const technologies = [
    ...new Set([
      ...experiences.flatMap(
        (experience) => experience.technologies ?? []
      ),
      ...projects.flatMap(
        (project) => project.technologies
      ),
    ]),
  ].sort((a, b) => a.localeCompare(b));

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mb-12 space-y-3">

          <p className="font-mono text-sm text-accent">
            // 04. TECH STACK
          </p>

          <h2
            id="tech-stack-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Tools of the trade
            <span className="text-accent">.</span>
          </h2>

          <p className="max-w-2xl text-muted">
            Technologies, platforms and tools I've worked with
            throughout my professional and personal projects.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          {technologies.map((technology) => (
            <span
              key={technology}
              className="
                rounded-lg border border-border
                bg-surface px-5 py-3
                font-mono text-sm text-foreground
                motion-safe:transition-colors duration-200
                hover:border-accent/50 hover:text-accent
              "
            >
              {technology}
            </span>
          ))}

        </div>

      </div>
    </section>
  );
}