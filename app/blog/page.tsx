// ✅ NO "use client" — this is a Server Component for SEO
import type { Metadata } from "next"
import { blogPosts } from "@/lib/blogData"
import { getPublishedPosts } from "@/lib/blog-publication.mjs"
import BlogClientSection from "@/app/blog/BlogClientSection"

// ✅ SEO Metadata - Google will read this
interface Props {
  searchParams: { category?: string }
}

export function generateMetadata({ searchParams }: Props): Metadata {
  const hasCategory = !!searchParams?.category

  return {
    title: "مدونة التصميم والهوية البصرية",
    description:
      "دليلك الشامل لتصدر السوق! اكتشف أسرار وتكتيكات بناء الهوية البصرية، والموشن جرافيك، ومضاعفة التفاعل على السوشيال ميديا. مقالات حصرية من خبراء تاج ستوديو.",
    keywords: [
      "مدونة تصميم",
      "هوية بصرية",
      "تصميم جرافيك",
      "تصميم سوشيال ميديا",
      "موشن جرافيك",
      "تاج ستوديو",
    ],
    openGraph: {
    images: [{ url: "/images/logo.png", width: 1200, height: 630, alt: "تاج ستوديو" }],
      title: "مدونة تاج ستوديو | نصائح التصميم والتسويق",
      description:
        "نصائح احترافية في التصميم الجرافيكي والتسويق الرقمي من فريق تاج ستوديو",
      url: "https://www.wearetagstudio.com/blog",
      siteName: "تاج ستوديو",
      locale: "ar_EG",
      type: "website",
    },
    alternates: {
      canonical: "https://www.wearetagstudio.com/blog",
    },
    robots: {
      index: !hasCategory,
      follow: true,
    },
  }
}

// Revalidate daily for reviewed articles on/after their scheduled date
export const revalidate = 86400

// ✅ Server Component — rendered on the server, fully readable by Google
export default function BlogPage() {
  // Keep article bodies server-side. Search and category filters only need the card fields.
  const publishedPosts = getPublishedPosts(blogPosts)
    .map(({ content: _body, ...card }) => card)

  return (
    <div className="min-h-screen bg-background">
      {/* 
        ✅ Static H1 rendered on server — Google indexes this immediately
        The BlogClientSection handles interactive filtering on the client
      */}
      <BlogClientSection posts={publishedPosts} />
    </div>
  )
}
