

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import About from "@/components/policies/about";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "About Policy | Edu-Momentum",
  description:
    "Read Edu-Momentum’s About Policy. Learn about our principles, background, and commitment to transparency in education and innovation.",
  openGraph: {
    title: "About Policy | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s About Policy – outlining our mission, values, and dedication to providing reliable educational resources.",
    url: "https://www.edumomentum.com/policies/about",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-about.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum About Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s About Policy explains our principles, transparency, and dedication to advancing education responsibly.",
    images: ["https://www.edumomentum.com/og-policies-about.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/about",
  },
};

const Page = () => {
  return (
    <>
      {/* ✅ Breadcrumb Schema */}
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
                name: "Policies",
                item: "https://www.edumomentum.com/policies",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "About Policy",
                item: "https://www.edumomentum.com/policies/about",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <About />
        <Footer />
      </div>
    </>
  );
};

export default Page;
