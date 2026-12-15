import {
  GitCommitHorizontal,
  GitBranch,
} from "lucide-react";

import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";

export default function Experience() {

  const sortedExperiences = [...experiences].sort((a, b) => {

    if (a.current !== b.current) {
      return Number(b.current) - Number(a.current);
    }

    return (b.startDate ?? "").localeCompare(
      a.startDate ?? ""
    );

  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border py-24 lg:py-32"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 space-y-3">

          <p className="font-mono text-sm text-accent">
            // 02. EXPERIENCE
          </p>

          <h2
            id="experience-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >

            My professional journey
            <span className="text-accent">.</span>

          </h2>

          <p className="max-w-2xl text-muted">
            Building experience, solving problems and
            continuously evolving as a developer.
          </p>

        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-border pl-8 sm:pl-12">

          {sortedExperiences.map((experience) => (

            <div
              key={experience.id}
              className="relative pb-12"
            >

              <div
                className={`
                  absolute -left-[45px] top-0
                  flex h-6 w-6 items-center justify-center
                  rounded-full bg-background
                  sm:-left-[61px]
                  ${
                    experience.current
                      ? "text-accent"
                      : "text-muted"
                  }
                `}
              >

                <GitCommitHorizontal
                  size={24}
                  aria-hidden="true"
                />

              </div>

              <ExperienceCard experience={experience} />

            </div>

          ))}

        </div>

        {/* Timeline Ending */}
        <div className="flex items-center gap-3 text-muted">

          <GitBranch size={20} className="text-accent" />

          <span className="font-mono text-sm">
            The journey continues...
          </span>

        </div>

      </div>
    </section>
  );
}