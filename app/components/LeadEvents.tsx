"use client"

import { useEffect } from "react"
import { leadEvent } from "@/lib/lead-events"

export default function LeadEvents() {
  useEffect(() => {
    function capture(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null
      if (!anchor) return
      const service = location.pathname.match(/^\/services\/([a-z-]+)$/)?.[1]
      if (anchor.hostname === "wa.me") leadEvent("whatsapp_click", "whatsapp", service)
      else if (anchor.protocol === "tel:") leadEvent("phone_click", "phone", service)
      else if (anchor.protocol === "mailto:") leadEvent("email_click", "email", service)
      else if (anchor.hash === "#contact-form") leadEvent("quote_click", "form", service)
    }
    document.addEventListener("click", capture, true)
    return () => document.removeEventListener("click", capture, true)
  }, [])
  return null
}
