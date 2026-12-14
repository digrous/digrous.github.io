import { Code2 } from "lucide-react";

export default function DeveloperCard() {
  const developer = {
    name: "Rodrigo Sacco",
    role: "Software & ServiceNow Developer",
    experience: "4+ years",
    location: "Brazil",
    focus: ["ServiceNow Platform", "Applied AI", "Enterprise Integrations", "General Development"],
    openToRelocation: true,
  };

  const lines = JSON.stringify(developer, null, 2).split("\n");

  return (
    <figure
      className="
        min-w-0 overflow-hidden rounded-xl
        border border-border bg-surface
        shadow-2xl
        motion-safe:animate-fade-up
      "
    >
      {/* Editor Header */}
      <figcaption
        className="
          flex items-center justify-between
          border-b border-border px-4 py-3
        "
      >
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <span className="font-mono text-xs text-muted">developer.json</span>

        <Code2 size={18} className="text-muted" aria-hidden="true" />
      </figcaption>

      {/* Editor Content */}
      <div className="overflow-x-auto px-4 py-6">
        <pre className="font-mono text-xs leading-7 sm:text-sm">
          <code>
            {lines.map((line, index) => {
              const tokens = line.split(/("(?:\\.|[^"\\])*")/g);

              return (
                <span key={index} className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 select-none text-right text-muted/60"
                  >
                    {index + 1}
                  </span>

                  <span>
                    {tokens.map((token, tokenIndex) => {
                      const isString = token.startsWith('"');

                      const isKey =
                        isString &&
                        tokens[tokenIndex + 1]?.trimStart().startsWith(":");

                      return (
                        <span
                          key={tokenIndex}
                          className={
                            isKey
                              ? "text-[#7ee787]"
                              : isString
                                ? "text-[#a5d6ff]"
                                : "text-foreground"
                          }
                        >
                          {token}
                        </span>
                      );
                    })}
                  </span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Editor Footer */}
      <div
        className="
          flex items-center justify-between
          border-t border-border
          px-4 py-2 font-mono text-xs text-muted
        "
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#eab308]" />
          <span>JSON</span>
        </div>

        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>Spaces: 2</span>
        </div>
      </div>
    </figure>
  );
}
