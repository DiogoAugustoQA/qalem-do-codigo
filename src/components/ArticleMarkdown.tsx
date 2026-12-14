import React from "react";

function renderInline(text: string): React.ReactNode[] {
  // Parse markdown links [label](url), bare URLs, **bold**, and *italic*
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s]+|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={idx}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold break-words"
          style={{ color: "var(--accent-cyan)" }}
        >
          {mdLink[1]}
        </a>
      );
    }

    if (/^https?:\/\/[^\s]+$/.test(part)) {
      const cleanUrl = part.replace(/[.,;)]+$/, "");
      const trailing = part.slice(cleanUrl.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline break-all"
            style={{ color: "var(--accent-cyan)" }}
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold" style={{ color: "var(--text-primary)" }}>
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {renderInline(part.slice(1, -1))}
        </em>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function ArticleMarkdown({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.8]" style={{ color: "var(--text-secondary)" }}>
      {blocks.map((rawBlock, idx) => {
        const block = rawBlock.trim();
        if (!block) return null;

        // Heading ###
        if (block.startsWith("### ")) {
          return (
            <h2
              key={idx}
              className="text-xl sm:text-2xl font-extrabold pt-4 leading-snug"
              style={{ color: "var(--text-primary)" }}
            >
              {renderInline(block.slice(4))}
            </h2>
          );
        }

        // Blockquote >
        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={idx}
              className="rounded-2xl p-5 border-l-4 text-base italic"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--accent-emerald)",
                color: "var(--text-primary)",
              }}
            >
              {renderInline(block.replace(/^>\s?/gm, ""))}
            </blockquote>
          );
        }

        // Bullet list (- )
        const lines = block.split("\n").map((l) => l.trim());
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-2.5">
              {lines.map((line, li) => (
                <li key={li} className="pl-1">
                  {renderInline(line.slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        // Numbered list (1. )
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={idx} className="list-decimal pl-6 space-y-2.5">
              {lines.map((line, li) => (
                <li key={li} className="pl-1">
                  {renderInline(line.replace(/^\d+\.\s+/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        // Default paragraph
        return <p key={idx}>{renderInline(block)}</p>;
      })}
    </div>
  );
}
