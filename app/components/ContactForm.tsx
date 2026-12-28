"use client"

import { useRef, useState } from "react"
import { Check } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { z } from "zod"
import { submitContactForm } from "@/actions/contact"
import { inquirySchema, offerings, whatsappUrl } from "@/lib/inquiries"
import { leadEvent } from "@/lib/lead-events"
import { useLanguage } from "@/context/LanguageContext"

type FormValues = z.infer<ReturnType<typeof inquirySchema>>

export default function ContactForm() {
  const { language, dir, t } = useLanguage()
  const en = language === "en"
  const [status, setStatus] = useState<"idle" | "success" | "error" | "rate-limited">("idle")
  const started = useRef(false)
  const honeypot = useRef<HTMLInputElement>(null)
  const { register, reset, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(inquirySchema(en)),
  })

  async function send(values: FormValues) {
    setStatus("idle")
    let failureStatus: "error" | "rate-limited" = "error"
    try {
      const data = new FormData()
      for (const [key, value] of Object.entries(values)) data.append(key, value)
      data.set("inquiry_reference_code", honeypot.current?.value ?? "")
      const result = await submitContactForm(data)
      if (result.success) {
        leadEvent("generate_lead", "form", values.service)
        setStatus("success")
        reset()
        if (honeypot.current) honeypot.current.value = ""
        started.current = false
        return
      }
      if ("code" in result && result.code === "rate_limited") failureStatus = "rate-limited"
    } catch {
      // Retain the brief on transport failure.
    }
    // If an autofill tool unexpectedly populated the hidden input, permit a clean retry.
    if (honeypot.current) honeypot.current.value = ""
    setStatus(failureStatus)
    leadEvent("quote_error", "form", values.service)
  }

  const fieldClass = "mt-2 block w-full rounded-xl border border-slate-400 bg-background px-3 py-3 text-base font-normal text-foreground"
  function field(name: keyof FormValues) {
    return {
      ...register(name),
      id: name,
      required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
      className: fieldClass,
    }
  }
  function error(name: keyof FormValues) {
    return errors[name] && <span role="alert" className="block mt-1 text-sm text-red-700 dark:text-red-300" id={name + "-error"}>{errors[name]?.message}</span>
  }
  return (
    <section id="contact-form" lang={language} dir={dir} className="mx-auto max-w-5xl px-5 py-10 lg:py-16">
      <div className="grid items-start gap-7 rounded-3xl border bg-card p-5 sm:p-9 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold leading-snug">{en ? "Request a project quote" : "اطلب عرض سعر لمشروعك"}</h2>
          <p className="mt-4 leading-8 text-muted-foreground">
            {en ? "Tell us what you need, where it will be used and your target date. We’ll confirm scope, timing and cost with you."
              : "اذكر ما تحتاجه، وأين ستستخدم التصميم، وموعد التسليم المطلوب. نراجع التفاصيل معك لتحديد المخرجات والمدة والتكلفة."}
          </p>
          <a className="mt-4 inline-block font-bold text-primary underline underline-offset-4" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {en ? "Prefer WhatsApp? Start a chat" : "تفضّل واتساب؟ ابدأ محادثة"}
          </a>
        </div>
        <form noValidate className="grid gap-4 text-sm font-semibold"
          onChange={() => {
            setStatus("idle")
            if (!started.current) {
              started.current = true
              leadEvent("quote_start", "form")
            }
          }}
          onSubmit={handleSubmit(send, () => setStatus("idle"))}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>{t.contact.nameLabel}<input {...field("name")} autoComplete="name" maxLength={100} />{error("name")}</label>
            <label>{t.contact.phoneLabel}<input {...field("phoneNumber")} autoComplete="tel" type="tel" dir="ltr" maxLength={32} />{error("phoneNumber")}</label>
          </div>
          <label>{t.contact.emailLabel}<input {...field("email")} type="email" autoComplete="email" dir="ltr" maxLength={254} />{error("email")}</label>
          <label>{t.contact.serviceLabel}
            <select {...field("service")} defaultValue="">
              <option value="">{t.contact.servicePlaceholder}</option>
              {Object.entries(offerings).map(([key, labels]) => <option key={key} value={key}>{labels[en ? 1 : 0]}</option>)}
            </select>{error("service")}
          </label>
          <label>{t.contact.messageLabel}
            <textarea {...field("message")} rows={4} maxLength={4000} placeholder={en ? "Project, market, deliverables and deadline" : "النشاط والسوق والمخرجات والموعد المطلوب"} />
            {error("message")}
          </label>
          <div hidden aria-hidden="true">
            <label>{en ? "Leave blank" : "اتركه فارغًا"}
              <input ref={honeypot} name="inquiry_reference_code" type="text" autoComplete="off" tabIndex={-1} defaultValue="" />
            </label>
          </div>
          <button type="submit" className="apple-button py-3 disabled:opacity-60" disabled={isSubmitting}>
            {isSubmitting ? (en ? "Sending…" : "جارٍ الإرسال…") : (en ? "Send quote request" : "إرسال طلب عرض السعر")}
          </button>
          <p className="text-center text-xs leading-6 text-muted-foreground">
            {en ? "By submitting you agree to our " : "بإرسال الطلب، أنت توافق على "}
            <a href="/privacy-policy" className="underline">{en ? "privacy policy (Arabic)" : "سياسة الخصوصية"}</a>
          </p>
          <div role="status" aria-live="polite" aria-atomic="true">
            {status === "success" && (
              <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" aria-hidden="true">
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <p className="min-w-0 flex-1 self-center leading-6">
                  {en ? "Request received. We’ll contact you to confirm the details." : "استلمنا طلبك وسنتواصل معك لتأكيد التفاصيل."}
                </p>
              </div>
            )}
            {status === "rate-limited" && <p className="text-red-700 dark:text-red-300">
              {en ? "Too many attempts. Try again in a minute or " : "تمت محاولات إرسال كثيرة. حاول بعد دقيقة أو "}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline">{en ? "contact us on WhatsApp" : "تواصل عبر واتساب"}</a>.
            </p>}
            {status === "error" && <p className="text-red-700 dark:text-red-300">
              {en ? "Couldn’t send. Try again or " : "تعذّر الإرسال. حاول مرة أخرى أو "}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline">{en ? "contact us on WhatsApp" : "تواصل عبر واتساب"}</a>.
            </p>}
          </div>
        </form>
      </div>
    </section>
  )
}
