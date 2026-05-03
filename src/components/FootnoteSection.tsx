import React from "react";

interface FootnoteSectionProps {
  sources: string[];
}

export default function FootnoteSection({ sources }: FootnoteSectionProps) {
  if (sources.length === 0) return null;

  // Parse each source line to extract title and URL
  const parsedSources = sources.map((source) => {
    // Pattern: "Title, truy cập vào ..., URL"
    const urlMatch = source.match(/(https?:\/\/[^\s,]+)/);
    const url = urlMatch ? urlMatch[1] : null;

    // Get the title part (before "truy cập")
    const titleMatch = source.match(/^(.+?)(?:,?\s*truy cập)/);
    const title = titleMatch ? titleMatch[1].trim() : source;

    return { title, url, full: source };
  });

  return (
    <section className="mt-16 pt-12 border-t-2 border-[var(--color-liturgical-gold)]">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-8">
        <svg
          className="w-5 h-5 text-[var(--color-liturgical-gold)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.331 0 4.472.89 6.075 2.35M12 6.042A8.967 8.967 0 0118 3.75c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.331 0-4.472.89-6.075 2.35M12 6.042V20.35"
          />
        </svg>
        <h2
          className="text-lg font-bold text-[var(--color-soft-black)]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Nguồn Trích Dẫn
        </h2>
      </div>

      {/* Sources List */}
      <ol className="source-list list-none pl-0">
        {parsedSources.map((source, index) => (
          <li key={index}>
            <span className="text-[var(--color-charcoal)]">
              {source.title}
            </span>
            {source.url && (
              <>
                {" "}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {source.url}
                </a>
              </>
            )}
          </li>
        ))}
      </ol>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-[var(--color-border-light)] text-center">
        <div
          className="space-y-3"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <p className="text-xs text-[var(--color-muted)]">
            Báo cáo Nghiên cứu Toàn diện Nghiên cứu Thần học Liên ngành
          </p>
          <div className="flex items-center justify-center gap-2">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="w-4 h-4 text-[var(--color-deep-red)]"
            >
              <rect
                x="13"
                y="2"
                width="6"
                height="28"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="4"
                y="9"
                width="24"
                height="6"
                rx="1.5"
                fill="currentColor"
              />
            </svg>
            <span className="text-xs text-[var(--color-liturgical-gold-dark)] font-medium">
              Ad Maiorem Dei Gloriam
            </span>
          </div>
          <p className="text-[0.65rem] text-[var(--color-muted)] opacity-60">
            © 2026 Mọi quyền được bảo lưu
          </p>
        </div>
      </footer>
    </section>
  );
}
