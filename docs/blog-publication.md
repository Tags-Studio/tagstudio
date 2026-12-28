# Review-before-publish workflow

Every article already public on 2026-12-28 remains public under the same slug.
The 118 then-future drafts remain unchanged in `lib/blogData.ts`. Their dates alone no longer publish pages. Existing redirects also remain unchanged.

## Approve one article

1. Review the article for user intent, factual claims and sources, original expertise,
   image/client permission, correct internal links, and overlap with existing pages.
2. Keep the original slug and date unless editorial review specifically justifies changing them.
3. Add only that slug to `reviewedPostSlugs` in `lib/blog-publication.mjs` on a draft PR.
   A reviewed article becomes public on or after its existing scheduled date.
   Do not change the list of grandfathered public slugs.
4. Some future slugs already redirect to existing service pages. Review these redirects
   separately before approving those articles rather than silently overriding them.
5. Run the checks and inspect the preview before approval:
   - `node scripts/check-blog-publication.mjs` (policy and route wiring)
   - After build and local server: `node scripts/check-blog-publication.mjs http://127.0.0.1:3000`
     (sitemap, index, public details and canonicals, draft routes, and related article links).
   - `node scripts/check-inquiries.mjs http://127.0.0.1:3000` (existing site-wide checks).

No content is deleted or rewritten by this publication gate. It is not a confidentiality or
access-control mechanism: the repository's existing content remains as stored in source.
