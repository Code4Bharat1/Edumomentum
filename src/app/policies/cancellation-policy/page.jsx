

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import CancellationPolicy from "@/components/policies/cancellationpolicy";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Cancellation Policy | Edu-Momentum",
  description:
    "Read Edu-Momentum’s Cancellation Policy. Learn about our guidelines, procedures, and commitment to customer satisfaction.",
  openGraph: {
    title: "Cancellation Policy | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s Cancellation Policy – outlining procedures and guidelines to ensure a smooth experience for all users.",
    url: "https://www.edumomentum.com/policies/cancellation",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-cancellation.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Cancellation Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cancellation Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Cancellation Policy explains our guidelines and procedures to ensure transparency and satisfaction.",
    images: ["https://www.edumomentum.com/og-policies-cancellation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/cancellation",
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
                name: "Cancellation Policy",
                item: "https://www.edumomentum.com/policies/cancellation",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <CancellationPolicy />
        <Footer />
      </div>
    </>
  );
};

export default Page;
