import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "تصميم وتغليف تمور الأمين | دراسة حالة",
  description:
    "شاهد نماذج تغليف تمور الأمين من علب الهدايا إلى عبوات المنتجات، وتعرّف على المعلومات اللازمة لتسعير تصميم عبواتك.",
  alternates: {
    canonical: "https://www.wearetagstudio.com/lp/dates-packaging",
  },
  openGraph: {
    images: [{ url: "/images/logo.png", width: 1200, height: 630, alt: "تاج ستوديو" }],
    title: "تصميم وتغليف تمور الأمين | دراسة حالة | تاج ستوديو",
    description:
      "نماذج من علب الهدايا وعبوات منتجات تمور الأمين، وخطوات تجهيز طلب عرض السعر.",
    url: "https://www.wearetagstudio.com/lp/dates-packaging",
    siteName: "تاج ستوديو",
    locale: "ar_EG",
    type: "article",
  },
}

export default function DatesPackagingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
