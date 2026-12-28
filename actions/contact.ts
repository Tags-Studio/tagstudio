"use server"

import { inquirySchema, offerings } from "@/lib/inquiries"
import { Resend } from "resend"
import { headers } from "next/headers"
import { createHmac, randomBytes } from "node:crypto"
import { isIP } from "node:net"

const formSchema = inquirySchema()
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
function escapeHtml(value: string) { return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;") }

// Best-effort limits for this warm Node instance only. Cold starts, other
// instances and regions have separate counters; use Vercel WAF for an edge rule.
const windowMs = 60_000
const maxBuckets = 4096
const instanceSalt = randomBytes(32)
type Bucket = { count: number; expiresAt: number }
const buckets = new Map<string, Bucket>()

function privateKey(kind: string, value: string) {
  return createHmac("sha256", instanceSalt).update(kind + ":" + value).digest("hex")
}

function takeInquirySlot(email: string, ip?: string, now = Date.now()) {
  const limits = [{ key: privateKey("email", email.toLowerCase()), max: 5 }]
  if (ip) limits.push({ key: privateKey("ip", ip), max: 20 })
  const active = (key: string) => {
    const bucket = buckets.get(key)
    return bucket && bucket.expiresAt > now ? bucket : undefined
  }
  // Reserve synchronously before the provider call so concurrent submissions
  // in this instance cannot pass the limit together.
  if (limits.some(({ key, max }) => (active(key)?.count ?? 0) >= max)) return false
  for (const { key } of limits) {
    const bucket = active(key)
    if (bucket) {
      bucket.count++
      continue
    }
    buckets.delete(key)
    if (buckets.size >= maxBuckets) {
      for (const [oldKey, oldBucket] of buckets) {
        if (oldBucket.expiresAt <= now) buckets.delete(oldKey)
      }
      // Never deny all new visitors simply because the cache filled up.
      if (buckets.size >= maxBuckets) {
        const oldest = buckets.keys().next().value
        if (oldest !== undefined) buckets.delete(oldest)
      }
    }
    buckets.set(key, { count: 1, expiresAt: now + windowMs })
  }
  return true
}

async function vercelClientIp() {
  // Only trust the platform header on the Vercel deployment, not forwarded IPs
  // sent by arbitrary clients in other hosting/local environments.
  if (process.env.VERCEL !== "1") return undefined
  try {
    const requestHeaders = await headers()
    const ip = requestHeaders.get("x-vercel-forwarded-for")?.trim()
    return ip && isIP(ip) ? ip : undefined
  } catch {
    // Missing request metadata shouldn't block a legitimate lead.
    return undefined
  }
}

export async function submitContactForm(formData: FormData) {
  if (!formData || typeof formData.get !== "function" || typeof formData.getAll !== "function") {
    return { success: false, message: "راجع البيانات المطلوبة وحاول مرة أخرى." }
  }
  // Hidden from human visitors. Old clients without this field remain valid;
  // server-side throttles still apply. Never fake a success for filtered input.
  if (formData.getAll("inquiry_reference_code").some(value => typeof value !== "string" || value.trim() !== "")) {
    return { success: false, message: "تعذر إرسال الطلب حاليًا. تواصل معنا مباشرة عبر واتساب." }
  }
  const data = { name: formData.get("name"), email: formData.get("email"), phoneNumber: formData.get("phoneNumber"), service: formData.get("service"), message: formData.get("message") }
  const parsed = formSchema.safeParse(data)
  if (!parsed.success) return { success: false, errors: parsed.error.flatten().fieldErrors, message: "راجع البيانات المطلوبة وحاول مرة أخرى." }
  if (!resend) return { success: false, message: "خدمة البريد غير مفعلة حاليًا. تواصل معنا مباشرة عبر واتساب." }
  if (!takeInquirySlot(parsed.data.email, await vercelClientIp())) {
    return { success: false, code: "rate_limited" as const, message: "تمت محاولات إرسال كثيرة؛ حاول بعد دقيقة أو تواصل عبر واتساب." }
  }
  const service = offerings[parsed.data.service as keyof typeof offerings][0]
  const safe = { name: escapeHtml(parsed.data.name), email: escapeHtml(parsed.data.email), phoneNumber: escapeHtml(parsed.data.phoneNumber), service: escapeHtml(service), message: escapeHtml(parsed.data.message).replaceAll("\n", "<br />") }
  const primaryEmail = process.env.CONTACT_TO_EMAIL || "pro.designer615@gmail.com"
  const configuredCc = process.env.CONTACT_CC_EMAIL?.trim()
  const parsedCc = formSchema.shape.email.safeParse(configuredCc || "")
  const ccEmail = parsedCc.success && parsedCc.data.toLowerCase() !== primaryEmail.trim().toLowerCase()
    ? parsedCc.data
    : undefined
  if (configuredCc && !parsedCc.success) console.warn("Ignoring invalid CONTACT_CC_EMAIL configuration")
  try {
    const result = await resend.emails.send({ from: process.env.CONTACT_FROM_EMAIL || "Tag Studio Website <onboarding@resend.dev>", to: primaryEmail, ...(ccEmail ? { cc: ccEmail } : {}), replyTo: parsed.data.email, subject: `طلب مشروع جديد: ${service} — ${parsed.data.name}`, html: `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8"><h2>طلب مشروع جديد من موقع تاج ستوديو</h2><p><strong>الاسم:</strong> ${safe.name}</p><p><strong>البريد:</strong> ${safe.email}</p><p><strong>الهاتف:</strong> ${safe.phoneNumber}</p><p><strong>الخدمة:</strong> ${safe.service}</p><p><strong>تفاصيل المشروع:</strong><br />${safe.message}</p></div>` })
    if (result.error || !result.data?.id) throw new Error("Provider did not accept inquiry")
    return { success: true, message: "تم استلام طلبك بنجاح، وسنتواصل معك لاستكمال التفاصيل." }
  } catch { console.error("Contact form email failed"); return { success: false, message: "تعذر إرسال الطلب حاليًا. تواصل معنا مباشرة عبر واتساب." } }
}
