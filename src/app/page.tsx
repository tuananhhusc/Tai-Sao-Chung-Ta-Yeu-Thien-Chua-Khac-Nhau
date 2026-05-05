import { getArticleData } from "@/lib/content";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import ArticleContent from "@/components/ArticleContent";
import FootnoteSection from "@/components/FootnoteSection";

export default function Home() {
  const { title, content, toc, sources, readingTime } = getArticleData();

  return (
    <>
      <Header />

      <main className="min-h-screen w-full relative">
        {/* Hero Section */}
        <HeroSection title={title} readingTime={readingTime} />

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 lg:justify-center items-stretch">
            {/* Table of Contents Sidebar */}
            <TableOfContents items={toc} />

            {/* Main Article */}
            <article className="article-container flex-1 min-w-0 w-full max-w-3xl mx-auto lg:mx-0">
              <ArticleContent content={content} sources={sources} />
              <FootnoteSection sources={sources} />
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
