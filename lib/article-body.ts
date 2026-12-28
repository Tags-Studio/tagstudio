// Preserve original editorial appendices in the data file, outside public HTML and client props.
// Match only reviewed standalone headings. Ordinary discussion of SEO belongs in the article.
const editorialAppendices = new Set([
  "## حزمة تسليمات الـ SEO والمحتوى (SEO Deliverables)",
  "### بيانات السيو والبيانات الوصفية الملحقة:",
  "## البيانات الوصفية ومعايير محركات البحث (SEO Deliverables)",
  "## المخرجات التوثيقية واستراتيجية تحسين محركات البحث",
  "### تفاصيل وخطة السيو الشاملة للمقال (SEO Metadata Deliverables)",
  "## مخرجات تحسين محركات البحث ومعلومات الأرشفة الرقمية (SEO Deliverables)",
])

export function articleBody(content: string) {
  const lines = content.split(/\r?\n/)
  const end = lines.findIndex(line => editorialAppendices.has(line.trim()))
  if (end < 1) return content
  return lines.slice(0, end).join("\n").replace(/\s*\n---\s*$/, "").trimEnd()
}
