import { ArrowUpRight, Download, MapPin, ChevronDown } from "lucide-react";

import { FiGithub, FiLinkedin } from "react-icons/fi";

import DeveloperCard from "@/components/DeveloperCard";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative flex min-h-[calc(100svh-5rem)]
        items-center
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-7xl
          items-center gap-12
          px-6 py-24 lg:px-8
          lg:grid-cols-[1.2fr_1fr]
        "
      >
        {/* Hero Content */}
        <div className="max-w-3xl space-y-6 motion-safe:animate-fade-up">
          {/* Availability */}
          <div className="inline-flex items-center gap-2 font-mono text-sm text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />

            <span>Open to international opportunities</span>
          </div>

          {/* Introduction */}
          <p className="font-mono text-lg text-muted">Hello, world! I'm</p>

          {/* Name */}
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Rodrigo Sacco
            <span className="text-accent">.</span>
          </h1>

          {/* Professional Title */}
          <h2 className="text-2xl font-medium text-accent sm:text-3xl">
            Software &amp; ServiceNow Developer
          </h2>

          {/* Description */}
          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            With over 4 years of experience in enterprise platforms, intelligent
            automation, integrations and applied AI.
            <br />
            Passionate about building solutions and exploring new technologies.
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} aria-hidden="true" />

            <span>Based in Brazil · Open to relocation</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              className="
                inline-flex items-center gap-2
                rounded-md bg-accent px-6 py-3
                font-medium text-background
                motion-safe:transition-all
                duration-200
                hover:bg-accent/80
                motion-safe:hover:-translate-y-1
              "
            >
              Explore my work
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <a
              href="/documents/RodrigoSacco.pdf"
              download
              className="
                inline-flex items-center gap-2
                rounded-md border border-border
                px-6 py-3 font-medium
                text-foreground
                motion-safe:transition-colors
                duration-200
                hover:border-accent hover:text-accent
              "
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-2">
            <a
              href="https://github.com/digrous"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="
                text-muted hover:text-accent
                motion-safe:transition-all
                motion-safe:hover:-translate-y-1
              "
            >
              <FiGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/rodrigohmsacco/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="
                text-muted hover:text-accent
                motion-safe:transition-all
                motion-safe:hover:-translate-y-1
              "
            >
              <FiLinkedin size={24} />
            </a>
          </div>
        </div>

        {/* Developer Card */}
        <DeveloperCard />
        
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="
          absolute bottom-6 left-1/2
          hidden -translate-x-1/2
          flex-col items-center gap-2
          text-xs text-muted
          hover:text-accent
          sm:flex
        "
      >
        Scroll to explore
        <ChevronDown
          size={20}
          className="text-accent motion-safe:animate-bounce"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
