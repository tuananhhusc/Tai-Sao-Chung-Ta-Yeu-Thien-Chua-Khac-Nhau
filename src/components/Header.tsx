"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [fontSize, setFontSize] = useState(1.075);
  const [theme, setTheme] = useState<"light" | "sepia" | "dark">("light");
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));
      setIsScrolled(scrollTop > 50);

      if (scrollTop > lastScrollY && scrollTop > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(scrollTop);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Update font size on the root element
  useEffect(() => {
    document.documentElement.style.setProperty("--article-font-size", `${fontSize}rem`);
  }, [fontSize]);

  // Update theme on root element
  useEffect(() => {
    if (theme === "light") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  // Update focus mode on root element
  useEffect(() => {
    if (isFocusMode) {
      document.documentElement.setAttribute("data-focus", "true");
    } else {
      document.documentElement.removeAttribute("data-focus");
    }
  }, [isFocusMode]);

  return (
    <>
      {/* Reading Progress Bar */}
      <div
        className="reading-progress"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Tiến trình đọc bài"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
          isFocusMode ? "hidden" : ""
        } ${
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        } ${
          isScrolled
            ? "bg-[var(--color-parchment)]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Site Title */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {/* Cross Icon */}
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-7 h-7 text-[var(--color-deep-red)] transition-transform duration-300 group-hover:scale-110"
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
                  <circle
                    cx="16"
                    cy="12"
                    r="3"
                    fill="var(--color-liturgical-gold)"
                  />
                </svg>
              </div>

              <div className="hidden sm:block">
                <span
                  className="text-sm font-semibold tracking-wide text-[var(--color-soft-black)]"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  NGHIÊN CỨU THẦN HỌC
                </span>
                <span className="block text-[0.65rem] text-[var(--color-muted)] tracking-widest uppercase">
                  Liên ngành Học thuật
                </span>
              </div>
            </a>

            {/* Reading Controls */}
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Font Sizers */}
              <div className="flex items-center gap-1 border-r border-[var(--color-border-light)] pr-4 sm:pr-6">
                <button
                  onClick={() => setFontSize((prev) => Math.max(0.875, prev - 0.05))}
                  className="p-1 text-xs font-semibold text-[var(--color-muted)] hover:text-[var(--color-deep-red)] transition-colors"
                  title="Giảm cỡ chữ"
                >
                  A-
                </button>
                <span className="text-[10px] text-[var(--color-border-light)] mx-0.5">|</span>
                <button
                  onClick={() => setFontSize((prev) => Math.min(1.35, prev + 0.05))}
                  className="p-1 text-base font-semibold text-[var(--color-muted)] hover:text-[var(--color-deep-red)] transition-colors"
                  title="Tăng cỡ chữ"
                >
                  A+
                </button>
              </div>

              {/* Theme Selector */}
              <div className="flex items-center gap-1.5 border-r border-[var(--color-border-light)] pr-4 sm:pr-6">
                <button
                  onClick={() => setTheme("light")}
                  className={`w-5 h-5 rounded-full border transition-all ${
                    theme === "light"
                      ? "border-[var(--color-deep-red)] scale-110"
                      : "border-[var(--color-border-light)]"
                  } bg-[#F9F9F6]`}
                  title="Chế độ Sáng"
                />
                <button
                  onClick={() => setTheme("sepia")}
                  className={`w-5 h-5 rounded-full border transition-all ${
                    theme === "sepia"
                      ? "border-[var(--color-deep-red)] scale-110"
                      : "border-[var(--color-border-light)]"
                  } bg-[#F4ECD8]`}
                  title="Chế độ Sepia"
                />
                <button
                  onClick={() => setTheme("dark")}
                  className={`w-5 h-5 rounded-full border transition-all ${
                    theme === "dark"
                      ? "border-[var(--color-deep-red)] scale-110"
                      : "border-[var(--color-border-light)]"
                  } bg-[#1C1C1E]`}
                  title="Chế độ Tối"
                />
              </div>

              {/* Focus Mode Button */}
              <button
                onClick={() => setIsFocusMode(true)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1 text-xs border border-[var(--color-liturgical-gold)] hover:bg-[var(--color-liturgical-gold-light)]/20 text-[var(--color-soft-black)] rounded-md transition-all font-medium"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h4.5m-4.5 0L15 9M20.25 20.25v-4.5m0 4.5h4.5m-4.5 0L15 15" />
                </svg>
                Tập trung
              </button>

              {/* Progress percentage */}
              <div
                className={`text-xs text-[var(--color-muted)] font-medium transition-opacity duration-500 ${
                  isScrolled ? "opacity-100" : "opacity-0"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span className="text-[var(--color-deep-red)] font-bold">
                  {Math.round(scrollProgress)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Exit focus mode floating button */}
      {isFocusMode && (
        <button
          onClick={() => setIsFocusMode(false)}
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-[var(--color-soft-black)] text-white text-xs font-semibold rounded-full shadow-lg hover:bg-[var(--color-deep-red)] transition-all animate-bounce"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Thoát chế độ tập trung
        </button>
      )}
    </>
  );
}

