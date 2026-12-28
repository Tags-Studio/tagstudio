// Run after npm run build and npm start. Uses Node's built-in fetch. No submissions.
import assert from "node:assert/strict"

const site = "https://www.wearetagstudio.com"
const base = process.argv[2] || "http://127.0.0.1:3000"
const read = async path => {
  const res = await fetch(new URL(path, base), { redirect: "manual" })
  assert.equal(res.status, 200, path)
  return res.text()
}
const sitemap = await read("/sitemap.xml")
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]))
assert.ok(urls.length)
assert.equal(new Set(urls.map(x => x.href)).size, urls.length)
const incoming = new Set()
for (const url of urls) {
  assert.equal(url.origin, site)
  const path = url.pathname
  const html = (await read(path)).replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "")
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path)
  assert.doesNotMatch(html, /name="robots"[^>]*noindex|href="#"|picsum\.photos|تاج ستوديو \| تاج ستوديو/, path)
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
  assert.ok(canonical, path)
  assert.equal(new URL(canonical).href, url.href, path)
  assert.match(html, /href="\/#contact-form"/, path)
  assert.match(html, /href="https:\/\/wa\.me\/201009215131/, path)
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const dest = new URL(href, url)
    if (dest.hostname === "wa.me") assert.equal(dest.pathname, "/201009215131", path)
    if (dest.origin === site && dest.pathname !== path) incoming.add(dest.pathname)
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json)
  if (path === "/" || path.startsWith("/locations/")) {
    assert.match(html, /id="contact-form"/, path)
    for (const name of ["name", "phoneNumber", "service", "email", "message"]) {
      assert.ok(html.includes('name="' + name + '"'), path)
    }
  }
  if (path.startsWith("/locations/")) assert.doesNotMatch(html, /GeoCoordinates|PostalAddress/, path)
  if (path.startsWith("/blog/")) {
    assert.doesNotMatch(html, /SEO (Metadata )?Deliverables|بيانات السيو والبيانات الوصفية الملحقة|المخرجات التوثيقية واستراتيجية تحسين محركات البحث/, path)
    assert.match(html, /<main[^>]*>[\s\S]*href="\/services"[\s\S]*<\/main>/, path)
    assert.doesNotMatch(html, /\]\((https:\/\/wa.me|\/services\/)/, path)
  }
  if (path === "/services/dates-packaging-design") {
    assert.match(html, /id="service-portfolio"[\s\S]*الأمين للتمور/)
    assert.doesNotMatch(html, /thumbnail-signboard/)
  }
}
for (const url of urls) assert.ok(incoming.has(url.pathname), "No incoming link to " + url.pathname)
console.log("Passed metadata, links and inquiry checks for", urls.length, "sitemap URLs")
