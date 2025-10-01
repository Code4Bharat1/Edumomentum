

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import ShippingPolicy from "@/components/policies/deliverypolicy";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Shipping & Delivery Policy | Edu-Momentum",
  description:
    "Learn about Edu-Momentum’s Shipping and Delivery Policy. Understand our shipping procedures, delivery timelines, and customer satisfaction commitment.",
  openGraph: {
    title: "Shipping & Delivery Policy | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s Shipping and Delivery Policy – guidelines for safe and timely delivery of orders to our customers.",
    url: "https://www.edumomentum.com/policies/delivery",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-delivery.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Shipping and Delivery Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shipping & Delivery Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Shipping and Delivery Policy explains procedures, timelines, and ensures customer satisfaction for all orders.",
    images: ["https://www.edumomentum.com/og-policies-delivery.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/delivery",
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
                name: "Shipping & Delivery Policy",
                item: "https://www.edumomentum.com/policies/delivery",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <ShippingPolicy />
        <Footer />
      </div>
    </>
  );
};

export default Page;
