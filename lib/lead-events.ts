// Keep free text, phone numbers, search strings and WhatsApp message URLs out of events.
type LeadEvent = "whatsapp_click" | "quote_click" | "quote_start" | "quote_error" | "generate_lead"

export function leadEvent(name: LeadEvent, method: "whatsapp" | "form", service?: string) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void }
  try {
    w.gtag?.("event", name, {
      method,
      page_path: location.pathname,
      language: document.documentElement.lang,
      ...(service ? { service_name: service } : {}),
    })
  } catch {
    // Analytics must never interfere with a submission or link.
  }
}
