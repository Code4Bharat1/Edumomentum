

import RefundPolicy from "@/components/policies/refundpolicy";
import React from "react";

// ✅ SEO Metadata
export const metadata = {
  title: "Refund Policy | Edu-Momentum",
  description:
    "Read Edu-Momentum’s Refund Policy. Learn about our refund process, eligibility, and timelines for educational services.",
  openGraph: {
    title: "Refund Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Refund Policy outlines refund eligibility, process, and conditions for transparency.",
    url: "https://www.edumomentum.com/policies/refund-policy",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-refund.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Refund Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Refund Policy explains our process for handling refunds and cancellations.",
    images: ["https://www.edumomentum.com/og-policies-refund.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/refund-policy",
  },
};

const Page = () => {
  return (
    <>
      {/* ✅ Breadcrumb Schema */}
      <script type="application/ld+json"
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
                name: "Refund Policy",
                item: "https://www.edumomentum.com/policies/refund-policy",
              },
            ],
          }),
        }}
      />

      <RefundPolicy />
    </>
  );
};

export default Page;
