

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import ProductPricing from "@/components/policies/productpricing";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Product Pricing | Edu-Momentum",
  description:
    "Explore detailed product pricing from Edu-Momentum. Transparent, fair, and competitive pricing for all our educational services and solutions.",
  openGraph: {
    title: "Product Pricing | Edu-Momentum",
    description:
      "Transparent and fair product pricing by Edu-Momentum. Learn more about our competitive service plans.",
    url: "https://www.edumomentum.com/policies/product-pricing",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-product-pricing.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Product Pricing",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Pricing | Edu-Momentum",
    description:
      "Check transparent product pricing from Edu-Momentum. Learn more about our services and solutions.",
    images: ["https://www.edumomentum.com/og-policies-product-pricing.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/product-pricing",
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
                name: "Product Pricing",
                item: "https://www.edumomentum.com/policies/product-pricing",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <ProductPricing />
        <Footer />
      </div>
    </>
  );
};

export default Page;
