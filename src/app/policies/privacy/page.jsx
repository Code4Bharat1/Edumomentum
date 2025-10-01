

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import PrivacyPolicy from "@/components/policies/Privacy";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Privacy Policy | Edu-Momentum",
  description:
    "Read Edu-Momentum’s Privacy Policy. Learn how we collect, use, and protect your personal information while providing educational services.",
  openGraph: {
    title: "Privacy Policy | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s Privacy Policy – explaining how we handle your data responsibly and ensure user privacy.",
    url: "https://www.edumomentum.com/policies/privacy",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-privacy.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Privacy Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Privacy Policy explains how we protect your personal information and ensure secure use of our educational services.",
    images: ["https://www.edumomentum.com/og-policies-privacy.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/privacy",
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
                name: "Privacy Policy",
                item: "https://www.edumomentum.com/policies/privacy",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <PrivacyPolicy />
        <Footer />
      </div>
    </>
  );
};

export default Page;
