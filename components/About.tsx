import { Code2, BrainCircuit, Workflow, ShieldCheck } from "lucide-react";

const interests = [
  {
    title: "Software Engineering",
    description: "Building scalable and maintainable applications.",
    icon: Code2,
  },
  {
    title: "Artificial Intelligence",
    description: "Exploring practical applications of AI.",
    icon: BrainCircuit,
  },
  {
    title: "Automation & Integration",
    description: "Connecting systems and simplifying processes.",
    icon: Workflow,
  },
  {
    title: "Cybersecurity",
    description: "Exploring security and access control.",
    icon: ShieldCheck,
  },
];

const stats = [
  {
    value: "4+",
    label: "Years of experience",
  },
  {
    value: "6",
    label: "Enterprise integrations",
  },
  {
    value: "∞",
    label: "Curiosity to learn",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 space-y-3">
          <p className="font-mono text-sm text-accent">// 01. ABOUT ME</p>

          <h2
            id="about-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Beyond the code
            <span className="text-accent">.</span>
          </h2>
        </div>

        {/* About Content */}
        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Biography */}
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I'm a Brazilian{" "}
              <strong className="font-medium text-foreground">
                Software &amp; ServiceNow Developer
              </strong>{" "}
              with over four years of professional experience, currently working
              at IBM while pursuing a degree in Software Engineering.
            </p>

            <p>
              Throughout my career, I've worked on enterprise applications,
              system integrations, workflow automation and AI-powered solutions.
            </p>

            <p>
              Beyond my professional experience, I'm passionate about exploring
              new technologies, building personal projects and challenging
              myself through continuous learning.
            </p>

            <p>
              I'm particularly interested in international opportunities that
              allow me to collaborate with diverse teams and experience
              different cultures.
            </p>
          </div>

          {/* Areas of Interest */}
          <div className="grid gap-4">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <div
                  key={interest.title}
                  className="
                    group flex items-start gap-4
                    rounded-lg border border-border
                    bg-surface p-5
                    motion-safe:transition-colors
                    duration-200
                    hover:border-accent/50
                  "
                >
                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-lg bg-accent/10 text-accent
                      motion-safe:transition-transform
                      motion-safe:group-hover:scale-110
                    "
                  >
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-medium text-foreground">
                      {interest.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted">
                      {interest.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Professional Stats */}
        <div className="mt-16 grid gap-8 border-t border-border pt-12 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2 text-center">
              <p className="font-mono text-4xl font-bold text-accent sm:text-5xl">
                {stat.value}
              </p>

              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
