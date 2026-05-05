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

      <main className="min-h-screen w-full relative pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            {/* Table of Contents Sidebar - Now starts from the top of the main area */}
            <TableOfContents items={toc} />

            {/* Main Content (Hero + Article) */}
            <div className="flex-1 min-w-0 w-full">
              <HeroSection title={title} readingTime={readingTime} />
              
              <article className="article-container max-w-3xl mx-auto lg:mx-0">
                <ArticleContent content={content} sources={sources} />
                <FootnoteSection sources={sources} />
              </article>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
