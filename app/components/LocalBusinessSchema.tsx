const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.wearetagstudio.com/#organization",
  name: "تاج ستوديو",
  alternateName: ["Tag Studio", "We Are Tag Studio"],
  url: "https://www.wearetagstudio.com/",
  logo: "https://www.wearetagstudio.com/images/logo.png",
  description: "استوديو تصميم هوية بصرية وتغليف ومطبوعات ومحتوى بصري للشركات في السعودية ومصر.",
  telephone: "+201009215131",
  areaServed: [
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "Egypt" },
  ],
  sameAs: ["https://www.instagram.com/tagstudio.co", "https://www.facebook.com/tagstudio.co"],
}

export default function LocalBusinessSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
}