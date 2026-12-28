// Keep free text, phone numbers, search strings and WhatsApp message URLs out of events.
type LeadEvent = "whatsapp_click" | "phone_click" | "email_click" | "quote_click" | "quote_start" | "quote_error" | "generate_lead"

export function leadEvent(name: LeadEvent, method: "whatsapp" | "form" | "phone" | "email", service?: string) {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "preview") return
  const w = window as Window & { gtag?: (...args: unknown[]) => void }
  try {
    // Quote values and the clicked address/number/URL must never enter GA4.
    const safeService = service && /^[a-z][a-z-]{0,79}$/.test(service) ? service : undefined
    const path = location.pathname
    const safePath = /@|%40|\d{8,}/i.test(path) ? "/" : path
    let referrerOrigin = ""
    try {
      const referrer = new URL(document.referrer)
      if (referrer.protocol === "https:" || referrer.protocol === "http:") referrerOrigin = referrer.origin
    } catch { /* Empty or malformed referrer. */ }
    w.gtag?.("event", name, {
      method,
      page_path: safePath,
      page_location: location.origin + safePath,
      page_referrer: referrerOrigin,
      language: document.documentElement.lang,
      ...(safeService ? { service_name: safeService } : {}),
    })
  } catch {
    // Analytics must never interfere with a submission or link.
  }
}
