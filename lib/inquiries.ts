import { z } from "zod"

export const whatsappUrl = "https://wa.me/201009215131"

export const offerings = {
  identity: ["تصميم هوية بصرية", "Brand identity"],
  logo: ["تصميم شعار", "Logo"],
  packaging: ["تصميم عبوات وتغليف", "Packaging"],
  profile: ["بروفايل شركة أو كتالوج", "Company profile or catalogue"],
  reports: ["تقرير سنوي", "Annual report"],
  social: ["تصميمات سوشيال ميديا", "Social media design"],
  print: ["تصميم مطبوعات", "Print design"],
  motion: ["موشن جرافيك", "Motion graphics"],
  web: ["تصميم موقع", "Web design"],
  other: ["خدمة أخرى", "Other"],
} as const

export function inquirySchema(en = false) {
  return z.object({
    name: z.string().trim().min(2, en ? "Enter your name." : "أدخل اسمك.").max(100).regex(/^[^\r\n]+$/),
    email: z.string().trim().email(en ? "Enter a valid email address." : "أدخل بريدًا إلكترونيًا صحيحًا.").max(254),
    phoneNumber: z.string().trim().max(32).refine(
      value => /^\+?[0-9٠-٩۰-۹ ().-]+$/.test(value) && /^[0-9٠-٩۰-۹]{8,15}$/.test(value.replace(/[+ ().-]/g, "")),
      en ? "Enter 8–15 digits." : "أدخل رقمًا من ٨ إلى ١٥ خانة."
    ),
    service: z.string().refine(value => Object.hasOwn(offerings, value), en ? "Choose a service." : "اختر الخدمة المطلوبة."),
    message: z.string().trim().min(10, en ? "Add at least 10 characters." : "اكتب ١٠ أحرف على الأقل.").max(4000),
  })
}
