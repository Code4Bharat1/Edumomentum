import About from "@/components/About/About";

export const metadata = {
  title: "About Us | Edu-Momentum",
  description:
    "Edu-Momentum LLP works across STEM education, IT solutions and professional training. Read about our vision, mission and values.",
  openGraph: {
    title: "About Us | Edu-Momentum",
    description: "Our vision, mission and values in STEM education, IT solutions and professional training.",
    url: "/about",
    siteName: "Edu-Momentum",
    images: [{ url: "/og-about.jpg", width: 1200, height: 630, alt: "About Edu-Momentum" }],
    type: "website",
  },
  alternates: { canonical: "/about" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.edumomentum.com" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://www.edumomentum.com/about" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <About headingLevel="h1" />
    </>
  );
}
