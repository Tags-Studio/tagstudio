"use client"

import { useLanguage } from "@/context/LanguageContext"
import Image from "next/image"
import Link from "next/link"

const trustPoints = [
  {
    title: "خبرة في بناء الهويات",
    detail: "منذ 2012",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l2.2 4.45 4.91.72-3.56 3.46.84 4.89L12 14.2l-4.39 2.32.84-4.89-3.56-3.46 4.91-.72L12 3z"
        />
      </svg>
    ),
  },
  {
    title: "تنفيذ للمشروعات",
    detail: "في السعودية ومصر",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s7-4.35 7-11a7 7 0 10-14 0c0 6.65 7 11 7 11z"
        />
        <circle cx="12" cy="10" r="2.25" />
      </svg>
    ),
  },
  {
    title: "ملفات منظمة وجاهزة",
    detail: "للطباعة والتطبيق",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
]

export default function Hero() {
  const { language, dir } = useLanguage()
  const en = language === "en"
  const english = [["Design experience", "Since 2012"], ["Serving clients", "Saudi Arabia and Egypt"], ["Organized files", "For print and digital use"]]
  return (
    <section dir={dir} lang={language} className="relative isolate overflow-hidden border-b border-border/60 bg-background">
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        aria-hidden="true"
      >
        <div className="absolute left-[-8rem] top-[-7rem] h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[-10rem] top-[10rem] h-[26rem] w-[26rem] rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-9 px-5 py-9 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
        <div
          className="relative order-2 mx-auto w-full max-w-[590px] lg:order-2 lg:justify-self-end"
        >
          <div
            className="relative aspect-square"
            style={{
              filter: "drop-shadow(0 32px 96px rgba(15,23,42,0.25)) drop-shadow(0 16px 48px rgba(15,23,42,0.15))",
            }}
          >
            <Image
              src="/images/hero.avif"
              alt={en ? "Tag Studio identity on business cards" : "هوية تاج ستوديو على بطاقات العمل"}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
              className="object-cover"
            />
          </div>

          <div
            className="absolute -bottom-5 right-4 rounded-2xl border border-border/80 bg-background/95 px-5 py-4 shadow-xl backdrop-blur-md sm:right-8"
          >
            <p className="text-sm font-bold text-foreground">
              {en ? "From concept to print" : "من الفكرة إلى هوية قابلة للتطبيق"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {en ? "Strategy, design and handover" : "استراتيجية، تصميم، وتسليم منظم"}
            </p>
          </div>
        </div>

        <div className="order-1 max-w-2xl text-start lg:order-1 lg:justify-self-start">
          <p className="mb-6 text-sm font-bold tracking-wide text-primary sm:text-base">
            {en ? "Tag Studio · Saudi Arabia and Egypt" : "تاج ستوديو — هوية وتصميم للشركات"}
          </p>

          <h1 className="text-4xl font-black leading-[1.35] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block">{en ? "Brand identity" : "نصمم هويات بصرية"}</span>
            <span className="mt-2 block text-primary">{en ? "and packaging design" : "وعبوات منتجات"}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {en ? "From your logo and guidelines to packaging and print files. Tell us what you need and when you need it for a scoped quote."
              : "من الشعار ودليل الهوية إلى التغليف وملفات الطباعة للشركات في السعودية ومصر. حدّد المخرجات وموعد الإطلاق لنجهّز عرض سعر يناسب مشروعك."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact-form"
              className="apple-button px-5 py-3 text-center"
            >
              {en ? "Request a quote" : "اطلب عرض سعر"}
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3 font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              {en ? "See our work" : "شاهد أعمالنا"}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={en ? "h-4 w-4 rotate-180" : "h-4 w-4"}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 5l-7 7 7 7"
                />
              </svg>
            </Link>
          </div>

          <ul className="mt-11 grid gap-5 border-t border-border/70 pt-7 sm:grid-cols-3">
            {trustPoints.map((point, index) => (
              <li key={point.title} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-primary">
                  {point.icon}
                </span>
                <span>
                  <span className="block text-sm font-bold leading-6 text-foreground">
                    {en ? english[index][0] : point.title}
                  </span>
                  <span className="block text-xs leading-5 text-muted-foreground">
                    {en ? english[index][1] : point.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}