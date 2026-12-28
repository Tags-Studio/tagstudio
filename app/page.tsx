import type { Metadata } from "next"
import { Suspense } from "react"
import Hero from "./components/Hero"
import WearYourStory from "./components/WearYourStory"
import FeatureCarousel from "./components/FeatureCarousel"
import WhyChoose from "./components/WhyChoose"
import PortfolioGrid from "./components/PortfolioGrid"
import Testimonials from "./components/Testimonials"
import LogoSelections from "./components/LogoSelections"
import Partners from "./components/Partners"
import CTASection from "./components/CTASection"
import ContactForm from "./components/ContactForm"

export const metadata: Metadata = {
  title: "تاج ستوديو | تصميم هوية بصرية وشعارات بالرياض والقاهرة",
  description:
    "تاج ستوديو وكالة تصميم متخصصة في تصميم الهوية البصرية والشعارات والسوشيال ميديا والمطبوعات والموشن جرافيك للشركات في السعودية ومصر.",
  alternates: {
    canonical: "https://www.wearetagstudio.com/",
  },
  openGraph: {
    title: "شركة تصميم هوية بصرية وشعارات في السعودية ومصر | تاج ستوديو",
    description:
      "نصمم هويات بصرية وشعارات وتصميمات سوشيال ميديا ومطبوعات وموشن جرافيك للشركات في السعودية ومصر.",
    url: "https://www.wearetagstudio.com/",
    type: "website",
    locale: "ar_EG",
    siteName: "تاج ستوديو",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "شعار تاج ستوديو",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة تصميم هوية بصرية وشعارات في السعودية ومصر | تاج ستوديو",
    description:
      "نصمم هويات بصرية وشعارات وتصميمات سوشيال ميديا ومطبوعات وموشن جرافيك للشركات في السعودية ومصر.",
    images: ["/images/logo.png"],
  },
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.wearetagstudio.com/#website",
  url: "https://www.wearetagstudio.com/",
  name: "تاج ستوديو",
  alternateName: "Tag Studio",
  inLanguage: "ar",
  publisher: {
    "@id": "https://www.wearetagstudio.com/#organization",
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <Hero />
      <WearYourStory />
      <FeatureCarousel />
      <LogoSelections />
      <WhyChoose />
      <Partners />

      <Suspense fallback={null}>
        <PortfolioGrid />
      </Suspense>

      <Testimonials />
      <CTASection />
      <ContactForm />
    </>
  )
}
