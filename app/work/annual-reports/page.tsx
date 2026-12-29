import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

type ReportImage = {
  src: string
  alt: string
  width: number
  height: number
}

type ReportProject = {
  id: string
  title: string
  organization: string
  year?: string
  summary: string
  cover: ReportImage
  spreads: ReportImage[]
}

// Populate only with approved portfolio images and verified project details.
// Keep this draft out of the sitemap and noindexed until real work is approved.
const reports: ReportProject[] = []

export const metadata: Metadata = {
  title: "معرض تصميم التقارير السنوية",
  description: "معرض أعمال تصميم التقارير السنوية للجمعيات والمؤسسات، من الأغلفة والصفحات الداخلية إلى الإنفوجرافيك وإخراج البيانات.",
  alternates: { canonical: "https://www.wearetagstudio.com/work/annual-reports" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "معرض تصميم التقارير السنوية | تاج ستوديو",
    description: "نماذج من منهجية عرض وتصميم التقارير السنوية.",
    url: "https://www.wearetagstudio.com/work/annual-reports",
    type: "website",
    siteName: "تاج ستوديو",
    locale: "ar_EG",
  },
}

const actionFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"

function Placeholder({ kind }: { kind: "cover" | "spread" | "data" }) {
  const label = kind === "cover" ? "مكان الغلاف" : kind === "spread" ? "مكان الصفحات الداخلية" : "مكان الإنفوجرافيك"
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 border border-dashed border-border bg-secondary/40 px-4 py-5">
      <div aria-hidden="true" className={kind === "cover" ? "h-24 w-16 rounded-sm border-2 border-primary/40 bg-background p-2 shadow-sm sm:h-28 sm:w-20" : "grid h-20 w-32 grid-cols-2 gap-px rounded-sm border-2 border-primary/35 bg-primary/20 shadow-sm sm:h-24 sm:w-40"}>
        {kind === "cover" ? (
          <>
            <div className="h-2 w-3/4 rounded bg-primary/50" />
            <div className="mt-2 h-1.5 w-1/2 rounded bg-primary/20" />
            <div className="mt-4 h-8 w-full rounded bg-primary/10" />
          </>
        ) : (
          <>
            <div className="flex flex-col gap-2 bg-background p-2">
              <div className="h-2 w-4/5 rounded bg-primary/30" />
              <div className="h-1 w-full rounded bg-border" />
              <div className="h-1 w-4/5 rounded bg-border" />
            </div>
            <div className="flex items-end justify-center gap-1 bg-background p-2">
              <span className="h-1/3 w-1/4 rounded-t bg-primary/25" />
              <span className="h-2/3 w-1/4 rounded-t bg-primary/50" />
              <span className="h-1/2 w-1/4 rounded-t bg-primary/35" />
            </div>
          </>
        )}
      </div>
      <span className="text-center text-sm font-semibold text-muted-foreground">{label}</span>
    </div>
  )
}

function ImagePanel({ image, kind }: { image?: ReportImage; kind: "cover" | "spread" | "data" }) {
  return (
    <figure className={kind === "cover" ? "overflow-hidden rounded-2xl border border-border bg-card aspect-[3/4]" : "overflow-hidden rounded-2xl border border-border bg-card aspect-[16/10]"}>
      {image ? (
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 480px"
          className="h-full w-full object-contain p-3" />
      ) : <Placeholder kind={kind} />}
    </figure>
  )
}

function ReportCard({ report, number }: { report?: ReportProject; number: number }) {
  const serial = String(number).padStart(2, "0")
  return (
    <article className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <div className="grid min-w-0 gap-3 border-b border-border bg-secondary/20 p-4 sm:gap-5 sm:p-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="mx-auto w-full min-w-0 max-w-[360px] self-center md:max-w-none">
          <ImagePanel image={report?.cover} kind="cover" />
        </div>
        <div className="grid min-w-0 content-center gap-3 sm:gap-5">
          {report ? (
            report.spreads.map((spread) => <ImagePanel key={spread.src} image={spread} kind="spread" />)
          ) : (
            <>
              <ImagePanel kind="spread" />
              <ImagePanel kind="data" />
            </>
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
        <div className="min-w-0">
          <p className="text-xs font-bold text-primary">{report ? report.organization : "مساحة عرض تجريبية"}</p>
          <h3 className="mt-2 break-words text-xl font-extrabold leading-8 sm:text-2xl">
            {report ? report.title : "نموذج تقرير " + serial}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
            {report ? report.summary : "غلاف + صفحتان داخليتان أو إنفوجرافيك. تُستبدل هذه المساحة بصور التقرير المعتمدة."}
          </p>
        </div>
        {report?.year ? (
          <span className="shrink-0 self-start rounded-full border px-3 py-1 text-xs font-bold">{report.year}</span>
        ) : !report ? (
          <span className="shrink-0 self-start rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">بانتظار النموذج</span>
        ) : null}
      </div>
    </article>
  )
}

export default function AnnualReportsPortfolio() {
  const hasReports = reports.length > 0
  return (
    <article className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
        <nav aria-label="مسار التنقل" className="breadcrumb-nav mb-8 flex flex-wrap items-center">
          <Link href="/">الرئيسية</Link>
          <span className="breadcrumb-sep">/</span>
          <Link href="/work">أعمالنا</Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current" aria-current="page">التقارير السنوية</span>
        </nav>
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div className="min-w-0">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold text-primary">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
              التقارير السنوية • Annual Reports
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.25] sm:text-5xl lg:text-6xl">
              من الغلاف إلى آخر رقم.
              <span className="mt-2 block text-primary">معرض التقارير السنوية</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-9 text-muted-foreground sm:text-lg">
              تصميم وإخراج التقارير السنوية للجمعيات والمؤسسات. نستعرض الغلاف، نظام الصفحات الداخلية، وعرض البيانات والإنجازات بلغة بصرية واضحة.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#reports-gallery" className={"apple-button inline-flex min-h-11 items-center justify-center px-6 py-3 font-bold " + actionFocus}>
                استعرض المعرض
              </a>
              <Link href="/services/annual-reports-design" className={"inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 py-3 text-sm font-bold hover:border-primary hover:text-primary " + actionFocus}>
                تفاصيل خدمة التقارير السنوية
              </Link>
            </div>
          </div>

          {hasReports ? (
            <div className="min-w-0">
              <ImagePanel image={reports[0]?.cover} kind="cover" />
            </div>
          ) : (
            <div className="relative isolate min-w-0 overflow-hidden rounded-[2rem] bg-[#101b36] p-6 text-white shadow-xl sm:p-9">
              <div aria-hidden="true" className="absolute -left-12 -top-20 h-56 w-56 rounded-full bg-[#1b78cf]/30 blur-3xl" />
              <p className="relative text-right text-xs font-bold tracking-widest text-white/75" dir="ltr">TAG / EDITORIAL DESIGN</p>
              <div aria-hidden="true" dir="ltr" className="relative mx-auto mt-7 grid max-w-[420px] items-end grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-3 sm:gap-5">
                <div className="aspect-[3/4] rounded-sm bg-gradient-to-br from-[#1358b9] via-[#127aa6] to-[#1ea9aa] p-3 shadow-xl sm:p-5">
                  <div className="h-2 w-2/3 rounded bg-white/75" />
                  <div className="mt-3 h-1.5 w-1/2 rounded bg-white/65" />
                  <div className="mt-9 aspect-square w-full rounded-full border border-white/50" />
                  <div className="mt-4 h-1 w-1/3 rounded bg-white/70" />
                </div>
                <div className="mb-1 grid aspect-[4/3] grid-cols-2 overflow-hidden rounded-sm bg-white/30 shadow-xl">
                  <div className="bg-[#f7fafb] p-2 sm:p-4">
                    <div className="h-2 w-3/4 rounded bg-[#1c496d]" />
                    <div className="mt-3 h-1 w-full bg-[#c9d3dc]" />
                    <div className="mt-2 h-1 w-3/4 bg-[#c9d3dc]" />
                  </div>
                  <div className="flex items-end justify-center gap-1 border-l border-[#c9d3dc] bg-white p-2 sm:gap-2 sm:p-4">
                    <div className="h-2/5 w-1/4 rounded-t bg-[#1e9ab6]" />
                    <div className="h-3/5 w-1/4 rounded-t bg-[#1764ad]" />
                    <div className="h-4/5 w-1/4 rounded-t bg-[#1e9ab6]" />
                  </div>
                </div>
              </div>
              <p className="relative mt-7 text-center text-sm font-semibold text-white/85">تصوّر تخطيطي لعرض التقرير • ليس مشروعًا فعليًا</p>
            </div>
          )}
        </div>
      </section>

      <section id="reports-gallery" aria-labelledby="reports-gallery-heading" className="scroll-mt-28 border-y border-border bg-secondary/15">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold text-primary">Portfolio / 01</p>
              <h2 id="reports-gallery-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">نماذج التقارير السنوية</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                {hasReports ? "تصفّح الأغلفة والصفحات الداخلية من مشروعات التقارير المعتمدة." : "المعرض قيد التجهيز. المساحات التالية مخصصة للنماذج الحقيقية، ولا تمثل أعمالًا منجزة."}
              </p>
            </div>
            <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground">{hasReports ? reports.length + " نماذج" : "٣ مساحات عرض"}</span>
          </div>
          <div className="grid min-w-0 gap-7 lg:gap-10">
            {hasReports
              ? reports.map((report, i) => <ReportCard key={report.id} report={report} number={i + 1} />)
              : [1, 2, 3].map((number) => <ReportCard key={number} number={number} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid min-w-0 items-center gap-8 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-12">
          <div>
            <p className="font-bold text-primary">لديك تقرير سنوي قادم؟</p>
            <h2 className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">خلّينا نرتب نطاق تقريرك قبل التصميم.</h2>
            <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">
              شاركنا نوع التقرير، عدد الصفحات واللغات، الهوية البصرية وموعد النشر، ونحدد معك المخرجات المناسبة للطباعة والعرض الرقمي.
            </p>
          </div>
          <Link href="/#contact-form" className={"apple-button inline-flex min-h-11 w-fit items-center px-7 py-3 font-bold " + actionFocus}>
            اطلب عرض سعر
          </Link>
        </div>
      </section>
    </article>
  )
}
