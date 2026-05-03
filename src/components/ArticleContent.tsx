"use client";

import React from "react";

interface ArticleContentProps {
  content: string;
  sources?: string[];
}

/**
 * Slugify Vietnamese text to create heading IDs
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 80);
}

/**
 * Parse and render the content with proper HTML elements
 */
let globalSources: string[] = [];

export default function ArticleContent({ content, sources }: ArticleContentProps) {
  if (sources) {
    globalSources = sources;
  }
  const lines = content.split("\n");

  // Track if we're inside a table
  let inTable = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];
  let isFirstParagraph = true;

  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    // Skip empty lines
    if (line === "") {
      i++;
      continue;
    }

    // Check for heading patterns with {#id} suffix from content processing
    const h2Match = line.match(/^## (.+?)(?:\s*\{#(.+?)\})?$/);
    if (h2Match) {
      // If we were in a table, flush it
      if (inTable) {
        elements.push(renderTable(tableHeaders, tableRows, elements.length));
        inTable = false;
        tableHeaders = [];
        tableRows = [];
      }
      const text = h2Match[1];
      const id = h2Match[2] || slugify(text);
      elements.push(
        <h2 key={`h2-${i}`} id={id}>
          {text}
        </h2>
      );
      isFirstParagraph = true;
      i++;
      continue;
    }

    const h3Match = line.match(/^### (.+?)(?:\s*\{#(.+?)\})?$/);
    if (h3Match) {
      if (inTable) {
        elements.push(renderTable(tableHeaders, tableRows, elements.length));
        inTable = false;
        tableHeaders = [];
        tableRows = [];
      }
      const text = h3Match[1];
      const id = h3Match[2] || slugify(text);
      elements.push(
        <h3 key={`h3-${i}`} id={id}>
          {text}
        </h3>
      );
      isFirstParagraph = true;
      i++;
      continue;
    }

    // Check if this line could be a table header
    // Table detection: look for a sequence of short lines that form columns
    if (isTableHeaderCandidate(line, lines, i)) {
      if (inTable) {
        elements.push(renderTable(tableHeaders, tableRows, elements.length));
        tableRows = [];
      }
      // Collect table data
      const tableData = collectTableData(lines, i);
      if (tableData) {
        inTable = false;
        tableHeaders = tableData.headers;
        tableRows = tableData.rows;
        elements.push(
          renderTable(tableHeaders, tableRows, elements.length)
        );
        tableHeaders = [];
        tableRows = [];
        i = tableData.endIndex;
        continue;
      }
    }

    // Regular paragraph with footnote processing
    if (line.length > 0) {
      if (inTable) {
        elements.push(renderTable(tableHeaders, tableRows, elements.length));
        inTable = false;
        tableHeaders = [];
        tableRows = [];
      }

      // Check if this is just a footnote number on its own line
      if (/^\d+$/.test(line)) {
        i++;
        continue;
      }

      const paragraphContent = processInlineContent(line);
      const isDropCap = isFirstParagraph;
      isFirstParagraph = false;

      elements.push(
        <p key={`p-${i}`} className={isDropCap ? "drop-cap" : ""}>
          {paragraphContent}
        </p>
      );
    }

    i++;
  }

  // Flush remaining table
  if (inTable) {
    elements.push(renderTable(tableHeaders, tableRows, elements.length));
  }

  return (
    <div className="article-body prose prose-lg prose-catholic max-w-none">
      {elements}
    </div>
  );
}

/**
 * Check if the current line might be the start of a table
 */
function isTableHeaderCandidate(
  line: string,
  lines: string[],
  index: number
): boolean {
  // Known table headers from our content
  const tableKeywords = [
    "Quan Điểm / Khía Cạnh",
    "Yếu Tố Tính Cách",
    "Hệ Thống Phân Loại",
  ];

  return tableKeywords.some((keyword) => line.includes(keyword));
}

/**
 * Collect table data from consecutive lines
 */
function collectTableData(
  lines: string[],
  startIndex: number
): { headers: string[]; rows: string[][]; endIndex: number } | null {
  const line = lines[startIndex].trim();

  // Table 1: SBNR comparison table (4 columns)
  if (line.includes("Quan Điểm / Khía Cạnh")) {
    return collectMultiLineTable(lines, startIndex, 4);
  }

  // Table 2: Big Five personality traits (4 columns)
  if (line.includes("Yếu Tố Tính Cách")) {
    return collectMultiLineTable(lines, startIndex, 4);
  }

  // Table 3: MBTI/Enneagram table (4 columns)
  if (line.includes("Hệ Thống Phân Loại")) {
    return collectMultiLineTable(lines, startIndex, 4);
  }

  return null;
}

/**
 * Collect a multi-line table where each column value is on its own line
 */
function collectMultiLineTable(
  lines: string[],
  startIndex: number,
  numCols: number
): { headers: string[]; rows: string[][]; endIndex: number } {
  const headers: string[] = [];
  const rows: string[][] = [];

  let i = startIndex;

  // Collect headers
  for (let col = 0; col < numCols && i < lines.length; col++) {
    const val = lines[i].trim();
    if (val !== "") {
      headers.push(val);
      i++;
    } else {
      i++;
      col--;
    }
  }

  // Collect rows - each row has numCols values
  let currentRow: string[] = [];
  while (i < lines.length) {
    const val = lines[i].trim();

    // Skip empty lines within table collection
    if (val === "") {
      // Empty line might separate rows or just be formatting
      if (currentRow.length > 0 && currentRow.length < numCols) {
        // Not yet a complete row, just skip the empty line
        i++;
        continue;
      }
      if (currentRow.length === 0) {
        i++;
        continue;
      }
    }

    // Check for next section (heading pattern)
    if (/^\d+\.\s/.test(val) || /^\d+\.\d+\.\s/.test(val)) {
      break;
    }

    // Check if this line starts a new known table
    if (
      val.includes("Quan Điểm / Khía Cạnh") ||
      val.includes("Yếu Tố Tính Cách") ||
      val.includes("Hệ Thống Phân Loại")
    ) {
      if (i !== startIndex) break;
    }

    // Check if it's a paragraph-length text (not a table cell)
    // Table cells in our data are relatively short or specific
    if (
      val.length > 0 &&
      !val.startsWith("Tuy nhiên") &&
      !val.startsWith("Như nhà") &&
      !val.startsWith("Từ các")
    ) {
      currentRow.push(val);

      if (currentRow.length === numCols) {
        rows.push([...currentRow]);
        currentRow = [];
      }
    } else {
      // This looks like a regular paragraph, stop table collection
      break;
    }

    i++;
  }

  // If we have an incomplete row, try to add it anyway
  if (currentRow.length > 0) {
    while (currentRow.length < numCols) {
      currentRow.push("");
    }
    rows.push(currentRow);
  }

  return { headers, rows, endIndex: i };
}

/**
 * Render a table element
 */
function renderTable(
  headers: string[],
  rows: string[][],
  key: number
): React.ReactNode {
  if (headers.length === 0) return null;

  return (
    <div key={`table-${key}`} className="overflow-x-auto w-full max-w-full my-8">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr>
            {headers.map((h, idx) => (
              <th key={idx}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, cellIdx) => (
                <td key={cellIdx}>{processInlineContent(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Process inline content: footnote references, bold, italic, etc.
 */
function processInlineContent(text: string): React.ReactNode {
  // Process footnote-style numbers at the end of sentences
  // Pattern: text followed by number(s) like "...something.1" or "...something.14"
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let partKey = 0;

  // Match footnote patterns: digits at end or after periods
  const footnoteRegex = /(\d{1,2})(?=\s|$|[.,;])/g;

  // Simple approach: split by potential footnote markers
  // Look for standalone numbers that are likely footnote refs (1-55 range)
  const segments = remaining.split(
    /(?<=\.|,|;|:|。|」|）|\))\s*(\d{1,2})(?=\s|$|\.|,)/
  );

  if (segments.length <= 1) {
    // No footnote references found, process other inline elements
    return processInlineFormatting(text);
  }

  // Rejoin with footnote refs
  for (let j = 0; j < segments.length; j++) {
    const seg = segments[j];
    if (/^\d{1,2}$/.test(seg) && parseInt(seg) >= 1 && parseInt(seg) <= 55) {
      const sourceText = globalSources[parseInt(seg) - 1] || "";
      parts.push(
        <sup
          key={`fn-${partKey++}`}
          className="footnote-ref group relative cursor-pointer select-none"
          title={sourceText}
        >
          [{seg}]
          {sourceText && (
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 bg-[var(--color-soft-black)] text-white text-xs font-normal rounded shadow-xl w-64 z-50 text-center leading-normal break-words normal-case">
              {sourceText}
            </span>
          )}
        </sup>
      );
    } else if (seg) {
      parts.push(
        <React.Fragment key={`txt-${partKey++}`}>
          {processInlineFormatting(seg)}
        </React.Fragment>
      );
    }
  }

  return <>{parts}</>;
}

/**
 * Process bold, italic, and quoted text
 */
function processInlineFormatting(text: string): React.ReactNode {
  // Handle text in quotes as emphasized
  const parts: React.ReactNode[] = [];
  let current = text;
  let key = 0;

  // Process "quoted text" patterns
  const quoteRegex = /\"([^\"]+)\"/g;
  let match;
  let lastIndex = 0;

  while ((match = quoteRegex.exec(current)) !== null) {
    if (match.index > lastIndex) {
      parts.push(current.substring(lastIndex, match.index));
    }
    parts.push(
      <em key={`em-${key++}`} className="text-[var(--color-soft-black)]">
        &ldquo;{match[1]}&rdquo;
      </em>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex === 0) {
    return text;
  }

  if (lastIndex < current.length) {
    parts.push(current.substring(lastIndex));
  }

  return <>{parts}</>;
}
