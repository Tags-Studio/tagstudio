import Image from "next/image"
import Link from "next/link"

const features = [
  {
    title: "الهوية البصرية",
    description: "نصمم الشعار ونحدد الألوان والخطوط ونوضح طريقة استخدامها في دليل الهوية.",
    icon: "/images/identity.avif",
    href: "/services/visual-identity",
  },
  {
    title: "تصميمات السوشيال ميديا",
    description: "نصمم منشورات وقوالب لحملاتك، بمقاسات تناسب المنصات التي تنشر عليها.",
    icon: "/images/social-media.avif",
    href: "/services/social-media-design",
  },
  {
    title: "تصاميم المطبوعات",
    description: "نرتب النصوص والصور في كتيبات وبطاقات ونجهز الملفات حسب مواصفات المطبعة.",
    icon: "/images/prints.avif",
    href: "/services/print-design",
  },
  {
    title: "فيديو موشن جرافيك",
    description: "نحوّل فكرة المنتج أو خطوات الخدمة إلى مشاهد متحركة تناسب قنوات العرض.",
    icon: "/images/motion.avif",
    href: "/services/motion-graphics",
  },
]

export default function FeatureCarousel() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-gradient-to-b from-background to-secondary/20 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-semibold text-primary">حلول بصرية متكاملة</p>
          <h2
            id="services-heading"
            className="mt-2 text-3xl font-bold text-foreground"
          >
            خدماتنا
          </h2>
        </div>

        {/* Stacked mobile cards, two columns on tablets; keep desktop scroll-snap layout. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:flex lg:overflow-x-auto lg:pb-4 lg:scroll-smooth lg:snap-x lg:snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {features.map((feature) => (
            <article
              key={feature.href}
              className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md sm:p-6 lg:h-[420px] lg:min-w-[320px] lg:p-8 lg:snap-start lg:shrink-0"
            >
              <div className="text-center">
                <div className="mb-4 flex h-24 items-center justify-center">
                  <Image
                    src={feature.icon}
                    alt=""
                    width={160}
                    height={160}
                    sizes="(min-width: 1024px) 128px, 96px"
                    className="h-24 w-24 max-w-full object-contain lg:h-32 lg:w-32"
                  />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="leading-7 text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 text-center">
                <Link
                  href={feature.href}
                  className="inline-flex items-center font-semibold text-primary hover:underline text-sm"
                  aria-label={`اعرف المزيد عن ${feature.title}`}
                >
                  <svg
                    className="ml-2 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  اعرف المزيد
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
