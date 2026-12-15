import { ChevronDown, MapPin } from "lucide-react";
import type { Experience } from "@/types/experience";
import { formatPeriod } from "@/lib/dates";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <div className="space-y-3">

      {/* Position Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">

        {experience.current && (
          <span className="font-mono text-xs text-accent">
            ● CURRENT POSITION
          </span>
        )}

        <span className="font-mono text-sm text-muted">
          {formatPeriod(
            experience.startDate,
            experience.endDate,
            experience.current
          )}
        </span>

      </div>

      {/* Main Card */}
      <article
        className="
          space-y-6 rounded-xl border border-border
          bg-surface p-6 sm:p-8
          motion-safe:transition-colors duration-300
          hover:border-accent/40
        "
      >

        {/* Position Information */}
        <div className="space-y-2">

          <h3 className="text-xl font-semibold sm:text-2xl">
            {experience.role}
          </h3>

          <p className="text-sm text-muted">

            <span className="font-medium text-accent">
              {experience.company}
            </span>

            {experience.team && ` · ${experience.team}`}

          </p>

          {experience.location && (
            <div className="flex items-center gap-2 text-sm text-muted">
              <MapPin size={14} aria-hidden="true" />

              {experience.location}
            </div>
          )}

        </div>

        {/* Description */}
        <p className="leading-relaxed text-muted">
          {experience.description}
        </p>

        {/* Responsibilities */}
        {!!experience.responsibilities?.length && (
          <div className="space-y-4 border-t border-border pt-6">

            <h4 className="text-lg font-medium">
              Key responsibilities
            </h4>

            {experience.responsibilities.map((responsibility) => (
              <details
                key={responsibility.category}
                className="
                  group rounded-lg border border-border
                  bg-background
                "
              >

                <summary
                  className="
                    flex cursor-pointer list-none
                    items-center justify-between gap-3
                    p-4 text-sm font-medium text-accent
                    [&::-webkit-details-marker]:hidden
                  "
                >

                  {responsibility.category}

                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="
                      shrink-0
                      motion-safe:transition-transform
                      group-open:rotate-180
                    "
                  />

                </summary>

                <ul className="space-y-2 border-t border-border p-4">

                  {responsibility.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >

                      <span
                        className="text-accent"
                        aria-hidden="true"
                      >
                        ›
                      </span>

                      <span>{item}</span>

                    </li>
                  ))}

                </ul>

              </details>
            ))}

          </div>
        )}

        {/* Achievements */}
        {!!experience.achievements?.length && (
          <div className="space-y-4 border-t border-border pt-6">

            <h4 className="text-lg font-medium">
              Key achievements
            </h4>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

              {experience.achievements.map((achievement) => (
                <div
                  key={achievement.label}
                  className="
                    space-y-2 rounded-lg border
                    border-border bg-background p-4
                  "
                >

                  <p className="font-mono text-2xl font-bold text-accent">
                    {achievement.value}
                  </p>

                  <p className="text-xs leading-relaxed text-muted">
                    {achievement.label}
                  </p>

                </div>
              ))}

            </div>
          </div>
        )}

        {/* Technologies */}
        {!!experience.technologies?.length && (
          <div className="flex flex-wrap gap-2">

            {experience.technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-md border border-accent/20
                  bg-accent/10 px-3 py-1
                  font-mono text-xs text-accent
                "
              >
                {technology}
              </span>
            ))}

          </div>
        )}

      </article>
    </div>
  );
}