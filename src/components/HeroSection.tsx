interface HeroSectionProps {
  title: string;
  readingTime: number;
}

export default function HeroSection({ title, readingTime }: HeroSectionProps) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle radial gradient */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)",
          }}
        />
        {/* Corner ornament - top right */}
        <svg
          className="absolute top-20 right-8 w-24 h-24 text-[var(--color-liturgical-gold)] opacity-10"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <path
            d="M50 5 L50 95 M5 50 L95 50"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </svg>
        {/* Corner ornament - bottom left */}
        <svg
          className="absolute bottom-8 left-8 w-20 h-20 text-[var(--color-deep-red)] opacity-[0.06]"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M50 10 L50 90 M10 50 L90 50"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Category Label */}
        <div className="animate-fade-in-up mb-6">
          <span
            className="inline-block px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full border border-[var(--color-liturgical-gold)] text-[var(--color-liturgical-gold-dark)]"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Báo cáo Nghiên cứu Toàn diện
          </span>
        </div>

        {/* Main Title */}
        <h1
          className="animate-fade-in-up-delay-1 text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[var(--color-soft-black)] mb-6"
          style={{
            fontFamily: "var(--font-serif)",
            lineHeight: "1.3",
          }}
        >
          {title}
        </h1>

        {/* Gold Divider */}
        <hr className="gold-divider animate-fade-in-up-delay-2" />

        {/* Subtitle / Meta */}
        <div
          className="animate-fade-in-up-delay-2 mt-6 space-y-3"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-2xl mx-auto leading-relaxed">
            Cơ sở Thần học, Tâm lý học và Xã hội học về Tính Độc bản trong Trải
            nghiệm Tôn giáo Cá nhân và Phương thức Yêu mến Thiên Chúa
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--color-muted)] pt-2">
            <div className="flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5"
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
              <span>Nghiên cứu Liên ngành</span>
            </div>
            <span className="text-[var(--color-border-light)]">·</span>
            <div className="flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>~{readingTime} phút đọc</span>
            </div>
            <span className="text-[var(--color-border-light)]">·</span>
            <div className="flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                />
              </svg>
              <span>2026</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 animate-bounce">
          <svg
            className="w-5 h-5 mx-auto text-[var(--color-liturgical-gold)] opacity-60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
