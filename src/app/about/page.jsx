// app/about/page.jsx


import About from "@/components/About/About";
import Navbar from "@/components/Navbar/Navbar";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "About Us | Edu-Momentum",
  description:
    "Learn more about Edu-Momentum – our mission, vision, and commitment to transforming education with innovative solutions and resources.",
  openGraph: {
    title: "About Us | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s story, mission, and values – empowering students and educators worldwide with innovative educational tools.",
    url: "https://www.edumomentum.com/about",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum About Page",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Edu-Momentum",
    description:
      "Edu-Momentum is dedicated to transforming education through innovation, resources, and student-centered learning tools.",
    images: ["https://www.edumomentum.com/og-about.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/about",
  },
};

export default function Page() {
  return (
    <>
      {/* ✅ Breadcrumb Schema for About Page */}
      <Script
        id="breadcrumb-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.edumomentum.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "About",
                item: "https://www.edumomentum.com/about",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <About />
      </div>
    </>
  );
}
