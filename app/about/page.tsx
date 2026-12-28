import Link from "next/link"
import { locations } from "@/lib/locationsData"
import type { Metadata } from "next"
import AboutUs from "../components/AboutUs"

export const metadata: Metadata = {
  title: "من نحن | تصميم الهوية البصرية والشعارات",
  description: "تعرف على تاج ستوديو: وكالة تصميم متخصصة في ابتكار الهويات البصرية والشعارات والسوشيال ميديا والمطبوعات والموشن جرافيك للشركات في السعودية ومصر.",
  alternates: { canonical: "https://www.wearetagstudio.com/about" },
  openGraph: {
    images: [{ url: "/images/logo.png", width: 1200, height: 630, alt: "تاج ستوديو" }],
    title: "من نحن | تصميم الهوية البصرية والشعارات",
    description: "تعرف على تاج ستوديو: وكالة تصميم متخصصة في ابتكار الهويات البصرية والشعارات والسوشيال ميديا والمطبوعات والموشن جرافيك للشركات في السعودية ومصر.",
    url: "https://www.wearetagstudio.com/about",
    siteName: "تاج ستوديو",
    locale: "ar_EG",
    type: "website",
  },
}

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: "https://www.wearetagstudio.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "من نحن",
        item: "https://www.wearetagstudio.com/about",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutUs />
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-2xl font-bold">خدمات التصميم حسب المدينة</h2>
        <ul className="mt-5 flex flex-wrap gap-5">
          {locations.map(({ slug, city }) => (
            <li key={slug}><Link className="font-semibold text-primary underline" href={`/locations/${slug}`}>{city}</Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
