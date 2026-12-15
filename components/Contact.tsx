import { MapPin, ArrowUpRight } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-3xl space-y-8 px-6 text-center">

        <p className="font-mono text-sm text-accent">
          // 05. CONTACT
        </p>

        <h2
          id="contact-heading"
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Let's build something together
          <span className="text-accent">.</span>
        </h2>

        <div className="flex items-center justify-center gap-2">

          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />

            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>

          <p className="font-mono text-sm text-accent">
            Open to international opportunities
          </p>

        </div>

        <p className="text-lg leading-relaxed text-muted">
          I'm always interested in new opportunities,
          challenging projects and connecting with people
          who share a passion for technology.
          Feel free to reach out!
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">

          <a
            href="https://www.linkedin.com/in/rodrigohmsacco/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              rounded-lg bg-accent px-6 py-3
              font-medium text-background
              motion-safe:transition-colors
              hover:bg-accent/80
            "
          >
            <FiLinkedin size={20} />
            Let's connect
            <ArrowUpRight size={16} />
          </a>

          <a
            href="https://github.com/digrous"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              rounded-lg border border-border
              bg-surface px-6 py-3
              font-medium text-foreground
              motion-safe:transition-colors
              hover:border-accent/50
            "
          >
            <FiGithub size={20} />
            GitHub
          </a>

        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted">

          <MapPin size={16} aria-hidden="true" />

          <span>
            Based in Brazil · Open to relocation
          </span>

        </div>

      </div>
    </section>
  );
}