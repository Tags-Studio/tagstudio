import type { Metadata } from "next"
import Link from "next/link"

import { MockupImage, ReportLightbox, type Mockup } from "./ReportLightbox"
type ReportProject = { id: string; title: string; organization: string; year?: string; kind: string; summary: string; hero: Mockup; details: Mockup[] }

const imageRoot = "/images/annual-reports/"
const ayyan: ReportProject = {
  id: "ayyan-2022", title: "التقرير السنوي لأيان للاستثمار", organization: "أيان للاستثمار", year: "2022", kind: "تقرير سنوي • 54 صفحة • 21 × 27 سم",
  summary: "عرض لتصميم الغلاف، الفصول الداخلية، وتنسيق الرسوم البيانية والجداول في تقرير مجلس الإدارة لعام 2022.",
  hero: { src: imageRoot + "ayyan-2022-hero-official.webp", alt: "موك أب غلاف التقرير السنوي لأيان للاستثمار 2022 مع صفحات متقابلة من التقرير", label: "الغلاف والصفحات الداخلية" },
  details: [
    { src: imageRoot + "ayyan-2022-spread.webp", alt: "عرض تصميم فصل داخلي وجداول بيانات من تقرير أيان", label: "نظام الصفحات والجداول" },
    { src: imageRoot + "ayyan-2022-cover-detail.webp", alt: "لقطة مقرّبة لتفاصيل الغلاف والخط والنمط البصري لأيان", label: "تفاصيل الغلاف" },
    { src: imageRoot + "ayyan-2022-chart-detail-official.webp", alt: "لقطة مقرّبة للرسوم البيانية وتدرج العناوين داخل التقرير", label: "الإنفوجرافيك وتنسيق البيانات" },
    { src: imageRoot + "ayyan-2022-intro-spread.webp", alt: "الصفحات الافتتاحية لتقرير أيان بتدرجات التركواز والكحلي", label: "تصميم الصفحات الافتتاحية" },
    { src: imageRoot + "ayyan-2022-section-detail.webp", alt: "تكبير تصميم عنوان الفصل من تقرير أيان والنمط البصري", label: "تفاصيل بداية الفصل" },
    { src: imageRoot + "ayyan-2022-pie-detail.webp", alt: "تكبير رسم دائري لتوزيع البيانات في التقرير", label: "تفاصيل الرسم الدائري" },
  ],
}
const related: ReportProject[] = [
  { id: "aljabr", title: "نموذج تصميم التقرير السنوي", organization: "مؤسسة الجبر الخيرية", kind: "نموذج تصميم وإخراج", summary: "تصميم الغلاف والنظام البصري للصفحات الداخلية وتنسيق عرض الرؤية والرسالة والأثر.",
    hero: { src: imageRoot + "aljabr-mockup.webp", alt: "موك أب تصميم غلاف تقرير مؤسسة الجبر الخيرية وصفحات داخلية", label: "عرض التقرير" },
    details: [{ src: imageRoot + "aljabr-detail.webp", alt: "تفاصيل الأيقونات والتايبوجرافي والتقسيمات في تصميم التقرير", label: "تفاصيل النظام البصري" },
      { src: imageRoot + "aljabr-financial-spread.webp", alt: "صفحتان من التقرير تعرضان الأرقام والجداول بتصميم موحد", label: "إخراج الصفحات المالية" },
      { src: imageRoot + "aljabr-impact-detail.webp", alt: "تكبير تصميم الأرقام والعناوين والأيقونات لعرض المشاريع والمساعدات", label: "تفاصيل عرض الأرقام" },
      { src: imageRoot + "aljabr-icon-system-detail.webp", alt: "تكبير إيقونات وتنسيق عناصر قياس الأثر", label: "تفاصيل الأيقونات وقياس الأثر" },
    ] },
  { id: "faisaliah-2023", title: "أخبار الفيصلية", organization: "جمعية البر بالأحساء • مركز بر الفيصلية", year: "2023", kind: "إصدار مؤسسي", summary: "إخراج غلاف الإصدار الأفقي وتصميم صفحات الرؤية والقيم وجداول المشاريع.",
    hero: { src: imageRoot + "faisaliah-2023-mockup.webp", alt: "موك أب غلاف أخبار الفيصلية 2023 وصفحات داخلية أفقية", label: "عرض الإصدار" },
    details: [{ src: imageRoot + "faisaliah-2023-detail.webp", alt: "لقطة مقرّبة لتصميم الرؤية والقيم والأيقونات في أخبار الفيصلية", label: "تفاصيل الصفحات" },
      { src: imageRoot + "faisaliah-2023-section-spread.webp", alt: "صفحات متقابلة من أخبار الفيصلية تظهر الجدول وفاصل الأنشطة", label: "نظام الفصول والجداول" },
      { src: imageRoot + "faisaliah-2023-cover-detail.webp", alt: "تكبير الخط العربي والعنوان وعناصر الغلاف", label: "تفاصيل تايبوجرافي الغلاف" },
      { src: imageRoot + "faisaliah-2023-table-detail.webp", alt: "تكبير تصميم جدول المشاريع والألوان والخطوط", label: "تفاصيل إخراج الجدول" },
    ] },
]

export const metadata: Metadata = {
  title: "معرض تصميم التقارير السنوية",
  description: "تصميم تقارير سنوية وإصدارات مؤسسية، من الغلاف والفصول الداخلية إلى الرسوم البيانية والجداول، مع نماذج من أعمال تاج ستوديو.",
  alternates: { canonical: "https://www.wearetagstudio.com/work/annual-reports" },
  robots: { index: process.env.VERCEL_ENV === "production", follow: true },
  openGraph: {
    title: "معرض تصميم التقارير السنوية | تاج ستوديو",
    description: "نماذج تصميم وإخراج التقارير السنوية والإصدارات المؤسسية، من الأغلفة إلى تفاصيل الرسوم البيانية والجداول.",
    url: "https://www.wearetagstudio.com/work/annual-reports",
    siteName: "تاج ستوديو - Tag Studio",
    locale: "ar_EG",
    type: "website",
    images: [{ url: imageRoot + "ayyan-2022-hero-official.webp", width: 1600, height: 1067, alt: ayyan.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "معرض تصميم التقارير السنوية | تاج ستوديو",
    description: "استكشف نماذج تصميم التقارير السنوية والإصدارات المؤسسية.",
    images: [imageRoot + "ayyan-2022-hero-official.webp"],
  },
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function AnnualReportGallery() {
  return (
    <article className="bg-background text-foreground">
      <header className="mx-auto max-w-7xl px-5 pb-9 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <nav aria-label="مسار التنقل" className="breadcrumb-nav mb-8 flex flex-wrap items-center"><Link href="/">الرئيسية</Link><span className="breadcrumb-sep">/</span><Link href="/work">أعمالنا</Link><span className="breadcrumb-sep">/</span><span className="breadcrumb-current" aria-current="page">التقارير السنوية</span></nav>
        <p className="text-sm font-bold text-primary">TAG STUDIO / EDITORIAL DESIGN</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">معرض تصميم <span className="text-primary">التقارير السنوية</span></h1>
        <p className="mt-5 max-w-2xl text-base leading-9 text-muted-foreground sm:text-lg">من الغلاف إلى آخر رقم. استكشف نماذج التصميم والإخراج البصري للتقارير السنوية والإصدارات المؤسسية.</p>
        <div className="mt-6 flex flex-wrap gap-4"><a href="#featured-report" className={`apple-button inline-flex min-h-11 items-center px-6 py-3 font-bold ${focus}`}>استعرض النماذج</a><Link href="/services/annual-reports-design" className={`inline-flex min-h-11 items-center rounded-full border border-border px-5 py-3 text-sm font-semibold ${focus}`}>تفاصيل الخدمة</Link></div>
      </header>
      <section id="featured-report" aria-labelledby="featured-heading" className="scroll-mt-28 mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border bg-card p-4 sm:p-7 lg:p-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-bold text-primary">المشروع المميز / 01</p><h2 id="featured-heading" className="mt-2 text-2xl font-extrabold sm:text-4xl">{ayyan.title}</h2><p className="mt-2 text-sm font-semibold text-muted-foreground">{ayyan.kind}</p></div>
            <span className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold">{ayyan.year}</span>
          </div>
          <ReportLightbox images={[ayyan.hero, ...ayyan.details]}><MockupImage item={ayyan.hero} hero sizes="(max-width: 768px) 94vw, 1100px" />
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">{ayyan.summary}</p>
          <div className="mt-6 grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{ayyan.details.map(item => <MockupImage key={item.src} item={item} sizes="(max-width: 1024px) 44vw, 360px" />)}</div></ReportLightbox>
        </div>
      </section>
      <section aria-labelledby="additional-heading" className="border-y border-border bg-secondary/15">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8"><p className="text-sm font-bold text-primary">Portfolio / 02–03</p><h2 id="additional-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">نماذج أخرى من التقارير والإصدارات</h2>
          <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-2">{related.map(report => <article key={report.id} className="min-w-0 rounded-3xl border border-border bg-card p-4 sm:p-6"><ReportLightbox images={[report.hero, ...report.details]}><MockupImage item={report.hero} sizes="(max-width: 1024px) 92vw, 520px"/><div className="mb-5 mt-5"><p className="text-xs font-bold text-primary">{report.organization}</p><h3 className="mt-2 text-xl font-extrabold sm:text-2xl">{report.title}</h3><p className="mt-2 text-sm font-semibold text-muted-foreground">{report.kind}{report.year ? ` • ${report.year}` : ""}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{report.summary}</p></div><div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">{report.details.map(item => <MockupImage key={item.src} item={item} sizes="(max-width: 1024px) 44vw, 260px" />)}</div></ReportLightbox></article>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="rounded-3xl border border-border bg-card p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8"><div><p className="font-bold text-primary">لديك تقرير سنوي قادم؟</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">خلّينا نرتب نطاق تقريرك قبل التصميم.</h2><p className="mt-4 max-w-2xl leading-8 text-muted-foreground">شاركنا نوع التقرير، عدد الصفحات واللغات والهوية وموعد النشر.</p></div><Link href="/#contact-form" className={`apple-button mt-6 inline-flex min-h-11 items-center px-7 py-3 font-bold lg:mt-0 ${focus}`}>اطلب عرض سعر</Link></div></section>
    </article>
  )
}
