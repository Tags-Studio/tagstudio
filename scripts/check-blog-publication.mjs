// Run: node scripts/check-blog-publication.mjs
// Optional after npm run build && npm start:
// node scripts/check-blog-publication.mjs http://127.0.0.1:3000
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  grandfatheredPostSlugs, reviewedPostSlugs, isPublishedBlogPost,
  getPublishedPosts, findPublishedPost,
} from "../lib/blog-publication.mjs"

const root = new URL("../", import.meta.url)
const read = (path) => readFileSync(new URL(path, root), "utf8")
const data = read("lib/blogData.ts")
// Read the existing typed data's metadata, not the article-body strings.
const records = data.split(/^\s*id:\s*["'`][^"'`]+["'`]\s*,/gm).slice(1)
const posts = records.map(record => {
  const slug = record.match(/^\s*slug:\s*["'`]([^"'`]+)["'`]\s*,/m)?.[1]
  const date = record.match(/^\s*date:\s*["'`](\d{4}-\d{2}-\d{2})["'`]\s*,/m)?.[1]
  assert.ok(slug && date, "Blog data record needs slug and date")
  return { slug, date }
})
assert.equal(posts.length, new Set(posts.map(p => p.slug)).size, "Duplicate post slug")
assert.equal(grandfatheredPostSlugs.length, 65, "Keep the public launch snapshot")
assert.equal(new Set(grandfatheredPostSlugs).size, 65)
assert.equal(new Set(reviewedPostSlugs).size, reviewedPostSlugs.length)
const allSlugs = new Set(posts.map(p => p.slug))
for (const slug of [...grandfatheredPostSlugs, ...reviewedPostSlugs]) {
  assert.ok(allSlugs.has(slug), "A public/approved slug is missing: " + slug)
}
const existing = new Set(grandfatheredPostSlugs)
const approved = new Set(reviewedPostSlugs)
for (const today of ["2026-12-28", "2026-12-31", "2028-02-15", new Date().toISOString().slice(0, 10)]) {
  const expected = posts.filter(p => existing.has(p.slug) || (approved.has(p.slug) && p.date <= today))
  assert.deepEqual(getPublishedPosts(posts, today), expected)
  for (const post of posts) {
    assert.equal(isPublishedBlogPost(post, today), expected.includes(post), post.slug)
    assert.equal(findPublishedPost(posts, post.slug, today), expected.includes(post) ? post : undefined)
  }
}
assert.equal(isPublishedBlogPost({ slug: "__unreviewed_backdated__", date: "2020-01-01" }, "2028-02-15"), false)
assert.equal(findPublishedPost(posts, "__unknown__", "2028-02-15"), undefined)

const routeChecks = [
  ["app/blog/page.tsx", /getPublishedPosts\(blogPosts\)/, 1],
  ["app/blog/[slug]/page.tsx", /findPublishedPost\(blogPosts, params\.slug\)/g, 2],
  ["app/blog/[slug]/page.tsx", /getPublishedPosts\(blogPosts\)/, 1],
  ["app/sitemap.ts", /getPublishedPosts\(blogPosts\)/, 1],
  ["app/services/[slug]/page.tsx", /getPublishedPosts\(blogPosts\)/, 1],
]
for (const [path, pattern, count] of routeChecks) {
  const code = read(path)
  const matches = [...code.matchAll(new RegExp(pattern.source, "g"))]
  assert.equal(matches.length, count, path)
  assert.doesNotMatch(code, /post\.date\s*<=\s*today|item\.date\s*<=\s*today/, path)
}

const today = new Date().toISOString().slice(0, 10)
const publicPosts = getPublishedPosts(posts, today)
const publishedSlugs = new Set(publicPosts.map(p => p.slug))
const held = posts.filter(p => !publishedSlugs.has(p.slug))
const redirects = new Map(
  [...read("middleware.ts").matchAll(/"([a-z0-9-]+)": "(\/(?:blog|services)\/[^"]+)"/g)].map((m) => [m[1], m[2]])
)
for (const slug of publishedSlugs) {
  assert.ok(!redirects.has(slug), "Review existing redirect before approving this article: " + slug)
}
const base = process.argv[2]
if (base) {
  const canonicalOrigin = "https://www.wearetagstudio.com"
  const fetchPath = (path) => fetch(new URL(path, base), { redirect: "manual" })
  const sitemap = await fetchPath("/sitemap.xml")
  assert.equal(sitemap.status, 200)
  const xml = await sitemap.text()
  const articleUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(m => new URL(m[1]))
    .filter(url => url.pathname.startsWith("/blog/"))
    .map(url => url.pathname.slice("/blog/".length))
  assert.deepEqual([...new Set(articleUrls)].sort(), [...publishedSlugs].sort(), "Sitemap publication mismatch")
  assert.equal(articleUrls.length, publishedSlugs.size)
  const index = await fetchPath("/blog")
  assert.equal(index.status, 200)
  const indexHtml = await index.text()
  const assertNoHeldLinks = (html, path) => {
    for (const m of html.matchAll(/href="\/blog\/([a-z0-9-]+)"/g)) {
      assert.ok(!held.some(p => p.slug === m[1]), "Link to unapproved article from " + path + ": " + m[1])
    }
  }
  assertNoHeldLinks(indexHtml, "/blog")
  for (const slug of publishedSlugs) {
    const response = await fetchPath("/blog/" + slug)
    assert.equal(response.status, 200, slug)
    const html = await response.text()
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(canonical, canonicalOrigin + "/blog/" + slug, slug)
  }
  for (const post of held) {
    const response = await fetchPath("/blog/" + post.slug)
    if (redirects.has(post.slug)) {
      assert.equal(response.status, 301, post.slug)
      assert.equal(new URL(response.headers.get("location"), base).pathname, redirects.get(post.slug), post.slug)
    } else {
      assert.equal(response.status, 404, post.slug)
    }
  }
  for (const path of ["/services/annual-reports-design", "/services/packaging-design", "/services/visual-identity"]) {
    const response = await fetchPath(path)
    assert.equal(response.status, 200, path)
    assertNoHeldLinks(await response.text(), path)
  }
  console.log("HTTP sitemap, index, detail, canonical and related-link checks passed")
}
console.log(`Publication guard: ${publicPosts.length} public, ${held.length} held; static route integration checks passed.`)
