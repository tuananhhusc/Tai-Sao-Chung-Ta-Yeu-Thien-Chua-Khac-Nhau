import fs from 'fs';
import path from 'path';

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleData {
  title: string;
  content: string;
  toc: TocItem[];
  sources: string[];
  readingTime: number;
}

/**
 * Generate a URL-friendly slug from Vietnamese text
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 80);
}

/**
 * Parse the content file and extract structured data
 */
export function getArticleData(): ArticleData {
  const contentPath = path.join(process.cwd(), 'content', 'khacnhau.md');
  const rawContent = fs.readFileSync(contentPath, 'utf-8');

  const lines = rawContent.split(/\r?\n/);

  // First line is the title
  const title = lines[0].trim();

  // Find where sources section begins
  const sourcesIndex = lines.findIndex(line => line.trim() === 'Nguồn trích dẫn');

  // Split content and sources
  const contentLines = sourcesIndex > 0 ? lines.slice(1, sourcesIndex) : lines.slice(1);
  const sourceLines = sourcesIndex > 0 ? lines.slice(sourcesIndex + 1) : [];

  // Parse sources
  const sources: string[] = sourceLines
    .map(line => line.trim())
    .filter(line => line.length > 0);

  // Parse content and extract TOC items
  const toc: TocItem[] = [];

  // Detect heading patterns:
  // Main sections: lines starting with a number followed by period (e.g., "2. Nền Tảng...")
  // Sub sections: lines starting with number.number pattern (e.g., "2.1. Bản Thể...")
  const mainHeadingRegex = /^(\d+)\.\s+(.+)$/;
  const subHeadingRegex = /^(\d+\.\d+)\.\s+(.+)$/;

  contentLines.forEach(line => {
    const trimmed = line.trim();

    const subMatch = trimmed.match(subHeadingRegex);
    if (subMatch) {
      const text = trimmed;
      const id = slugify(text);
      toc.push({ id, text, level: 3 });
      return;
    }

    const mainMatch = trimmed.match(mainHeadingRegex);
    if (mainMatch) {
      const text = trimmed;
      const id = slugify(text);
      toc.push({ id, text, level: 2 });
      return;
    }
  });

  // Process content: Convert numbered headings to markdown headings
  // and process footnote references
  const processedContent = contentLines
    .map(line => {
      const trimmed = line.trim();

      // Check for sub-heading first (more specific pattern)
      if (subHeadingRegex.test(trimmed)) {
        const id = slugify(trimmed);
        return `### ${trimmed} {#${id}}`;
      }

      // Check for main heading
      if (mainHeadingRegex.test(trimmed)) {
        const id = slugify(trimmed);
        return `## ${trimmed} {#${id}}`;
      }

      return line;
    })
    .join('\n');

  const wordCount = rawContent.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return {
    title,
    content: processedContent,
    toc,
    sources,
    readingTime,
  };
}
