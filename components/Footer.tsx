import { ArrowUp } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <div className="flex flex-wrap items-center justify-between gap-6">

          <div className="space-y-2">

            <a
              href="#home"
              className="font-mono text-xl font-bold"
            >
              <span className="mr-2 text-accent">&gt;</span>
              digrous
              <span className="text-accent">_</span>
            </a>

            <p className="text-sm text-muted">
              Designed &amp; developed by Rodrigo Sacco.
            </p>

          </div>

          <div className="flex items-center gap-5">

            <a
              href="https://github.com/digrous"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent"
            >
              <FiGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/rodrigohmsacco/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent"
            >
              <FiLinkedin size={21} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="
                rounded-lg border border-border
                bg-surface p-3 text-accent
                hover:border-accent/50
              "
            >
              <ArrowUp size={18} />
            </a>

          </div>

        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">

          <p>
            © {currentYear} Rodrigo Sacco.
          </p>

          <p className="font-mono">
            Built with Next.js &amp; TypeScript.
          </p>

        </div>

      </div>

    </footer>
  );
}