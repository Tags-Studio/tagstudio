// One rule for both the rendered article and its table of contents.
// Markdown "##" is a section (h2), "###" or deeper is a sub-section (h3).
// Short plain lines that read like labels ("لماذا ...", "الخطوة ...:") become h3,
// so ordinary sentences never turn into top-level headings.
const labelStarts = ["السر", "الخطوة", "لماذا", "ما هي", "أخطاء", "أولاً", "ثانياً", "ثالثاً", "رابعاً", "خامساً"]

export type HeadingLevel = 0 | 2 | 3

export function cleanHeadingText(line: string): string {
  return line.trim().replace(/^#+\s*/, "").replace(/:$/, "").trim()
}

export function headingLevel(rawLine: string, articleTitle?: string): HeadingLevel {
  const line = rawLine.trim()
  if (!line) return 0
  if (line.startsWith("#")) {
    const hashes = line.match(/^#+/)?.[0].length ?? 0
    // The page already renders the title as the only h1; skip a repeat of it.
    if (articleTitle && cleanHeadingText(line) === articleTitle.trim()) return 0
    return hashes <= 2 ? 2 : 3
  }
  if (/^[١٢٣٤٥٦٧٨٩\d]+\./.test(line)) return 0
  const looksLikeLabel =
    line.length < 70 &&
    !/[.!؟?]\s*\S/.test(line) &&
    (line.endsWith(":") || labelStarts.some(start => line.startsWith(start)))
  return looksLikeLabel ? 3 : 0
}

export function isSkippedTitleRepeat(rawLine: string, articleTitle?: string): boolean {
  const line = rawLine.trim()
  return line.startsWith("#") && !!articleTitle && cleanHeadingText(line) === articleTitle.trim()
}
