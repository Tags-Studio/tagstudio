// Publication approval is separate from the draft's planned date.
// This snapshot preserves every post already public on 2026-12-28.
export const grandfatheredPostSlugs = Object.freeze([
  "tasmim-al-matbuat-fan-al-waraqiyat-al-ihtirafiya",
  "intaj-al-video-wal-motion-graphic-fi-al-taswiq-al-hadith",
  "asrar-tasmim-social-media-yajdhib-al-umala",
  "kam-yukalif-tasmim-shear-ihtirafi",
  "ma-hia-al-huwiya-al-basariya",
  "asaar-tasmim-huwiya-basariya-2026",
  "taklfet-tasmim-mawqi-electroni-2026",
  "freelancer-am-studio-tasmim",
  "baqat-tasmim-huwiya-basariya",
  "khalf-al-kawalis-tasmim-huwiya",
  "afdal-amthilat-huwiyat-basariya-saudia",
  "afdal-sharikat-tasmim-huwiya-basariya-riyadh",
  "psychology-alwan-branding",
  "tasmim-shiaar-ihtirafi-millions",
  "kayf-takhtar-studio-tasmim",
  "anwa-malafat-tasmim-png-svg-pdf",
  "tasmim-mawqi-seo-google",
  "shiaar-faqat-bidun-huwiya",
  "kam-tastaghreq-tasmim-huwiya",
  "farq-shiaar-huwiya-alama-tijariya",
  "mata-tuhadith-huwiya-basariya",
  "ahamiyat-tajrubat-al-mustakhdim-ux",
  "itijahat-tasmim-graphic-2026",
  "kayfa-taktub-brief-tasmim",
  "farq-bayn-shear-huwiya-alama",
  "afdal-adawat-tasmim-majaniya",
  "kayfa-takhtar-musamim-munasib",
  "taswiq-bil-muhtawa-al-mari",
  "akhta-shaiya-tasmim-shiaraat",
  "dalil-tasmim-profile-sharika",
  "qiyas-najah-hamla-social-media",
  "tasamim-social-media-marakiz-tibbiya",
  "tasmim-howia-basaria-mataem-cafes",
  "tasmim-howia-basaria-ziraiya-moassasat",
  "tasamim-social-media-moassasat-taalimiya",
  "psychology-of-colors-in-medical-clinics",
  "language-centers-visual-identity-impact",
  "qudrat-tahsili-marketing-design",
  "quran-memorization-centers-branding",
  "asaar-tasmim-huwiya-basariya-saudi-misr-2026",
  "taklifat-tasmim-mawqi-iliktrouni-saudi-2026",
  "amaliyat-tasmim-huwiya-basariya-kamilah",
  "dirasat-halat-tasmim-huwiya-basariya-marakiz-tibbiya",
  "kaifa-takhtar-afdal-studio-tasmim",
  "psychology-alwan-al-alamat-al-tijariyah",
  "anwaa-malafat-al-tasmim-png-svg-pdf",
  "tathir-tasmim-mawqik-ala-seo",
  "tasmeem-shiar-faqat-bidoun-huwiya",
  "muddat-tasmim-huwiya-basariya",
  "mukharajat-mashrou-tasmim-huwiya",
  "mata-yajob-tahdith-huwiya-basariya",
  "alfarq-bain-shiar-huwiya-brand",
  "freelancer-vs-design-studio",
  "ad-design-sales-secrets",
  "psychology-geometric-shapes-logo-design",
  "ai-tech-color-gradients-branding",
  "golden-ratio-logo-design-guide",
  "personal-brand-identity-without-logo",
  "storytelling-visual-brand-identity",
  "tasmim-olab-tamoor-taghleef-saudi",
  "tasmim-taqreer-sanawi-jamia-khairiya",
  "tasmim-huwiya-basariya-markaz-lughat",
  "tasmim-postat-qudrat-tahsili-step",
  "tasmim-huwiya-dor-tahfeez-quran",
  "tasmim-matboaat-social-media-eyadat-tibbiya",
])

// After editorial review, add a new post's exact slug here in a pull request.
// Approved future posts publish on/after their planned date. Never add a slug
// that still has a legacy service redirect without resolving that separately.
/** @type {readonly string[]} */
export const reviewedPostSlugs = Object.freeze([])

const grandfathered = new Set(grandfatheredPostSlugs)
const reviewed = new Set(reviewedPostSlugs)

const utcToday = () => new Date().toISOString().slice(0, 10)

/** @typedef {{slug: string, date: string}} PublicationPost */

/**
 * Existing public URLs stay public; new drafts require explicit approval.
 * @param {PublicationPost} post
 * @param {string} [today]
 */
export function isPublishedBlogPost(post, today = utcToday()) {
  return grandfathered.has(post.slug) || (reviewed.has(post.slug) && post.date <= today)
}

/**
 * @template {PublicationPost} T
 * @param {readonly T[]} posts
 * @param {string} [today]
 * @returns {T[]}
 */
export function getPublishedPosts(posts, today = utcToday()) {
  return posts.filter((post) => isPublishedBlogPost(post, today))
}

/**
 * @template {PublicationPost} T
 * @param {readonly T[]} posts
 * @param {string} slug
 * @param {string} [today]
 * @returns {T | undefined}
 */
export function findPublishedPost(posts, slug, today = utcToday()) {
  return posts.find((post) => post.slug === slug && isPublishedBlogPost(post, today))
}
