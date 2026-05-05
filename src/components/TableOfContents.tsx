"use client";

import { useEffect, useState, useCallback } from "react";
import type { TocItem } from "@/lib/content";

interface TableOfContentsProps {
  items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Observe headings for active section highlighting
  useEffect(() => {
    const headingElements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (headingElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section that is currently most prominent at the top
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        // Root margin: top is -100px to account for header, 
        // bottom is -80% to ensure we only activate when heading is in top 20%
        rootMargin: "-100px 0px -80% 0px",
        threshold: 0,
      }
    );

    headingElements.forEach((el) => observer.observe(el));

    return () => {
      headingElements.forEach((el) => observer.unobserve(el));
    };
  }, [items]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveId(id);
        setIsMobileOpen(false);
      }
    },
    []
  );

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const tocContent = (
    <nav aria-label="Mục lục">
      <h2
        className="text-xs font-bold tracking-[0.15em] uppercase text-[var(--color-muted)] mb-4 pb-2 border-b border-[var(--color-border-light)]"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        Mục lục
      </h2>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className={`toc-link ${item.level === 3 ? "toc-link-h3" : ""} ${
                activeId === item.id ? "active" : ""
              }`}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Desktop: Sticky Sidebar */}
      <aside className="toc-sidebar hidden lg:block w-72 shrink-0 sticky top-24 self-start max-h-[calc(100vh-8rem)] overflow-y-auto pr-4 pb-8">
        {tocContent}
      </aside>

      {/* Mobile: FAB + Drawer */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[var(--color-deep-red)] text-white shadow-lg flex items-center justify-center hover:bg-[var(--color-deep-red-hover)] transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Mở mục lục"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      </button>

      {/* Scroll to Top FAB */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 right-6 z-30 w-12 h-12 rounded-full bg-[var(--color-parchment)] border border-[var(--color-border-light)] text-[var(--color-charcoal)] shadow-lg flex items-center justify-center hover:bg-[var(--color-warm-cream)] transition-all duration-300 hover:scale-105 active:scale-95 animate-fade-in-up"
          aria-label="Cuộn lên đầu trang"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 15.75l7.5-7.5 7.5 7.5"
            />
          </svg>
        </button>
      )}

      {/* Overlay */}
      <div
        className={`toc-overlay ${isMobileOpen ? "active" : ""}`}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Drawer */}
      <div className={`toc-drawer ${isMobileOpen ? "active" : ""}`}>
        <div className="p-6">
          {/* Close button */}
          <div className="flex items-center justify-between mb-6">
            <span
              className="text-sm font-bold tracking-wider uppercase text-[var(--color-soft-black)]"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Mục lục
            </span>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[var(--color-warm-cream)] transition-colors"
              aria-label="Đóng mục lục"
            >
              <svg
                className="w-4 h-4 text-[var(--color-charcoal)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* TOC items */}
          <ul className="space-y-0.5">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`toc-link ${
                    item.level === 3 ? "toc-link-h3" : ""
                  } ${activeId === item.id ? "active" : ""}`}
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
