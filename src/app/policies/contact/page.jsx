

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import ContactUs from "@/components/policies/contact";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Contact Policy | Edu-Momentum",
  description:
    "Get in touch with Edu-Momentum. Learn about our contact guidelines and how we handle inquiries efficiently and transparently.",
  openGraph: {
    title: "Contact Policy | Edu-Momentum",
    description:
      "Discover Edu-Momentum’s Contact Policy – guidelines for reaching our team and handling your inquiries professionally.",
    url: "https://www.edumomentum.com/policies/contact",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Contact Policy",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Policy | Edu-Momentum",
    description:
      "Edu-Momentum’s Contact Policy explains how to reach our team and ensures timely responses to inquiries.",
    images: ["https://www.edumomentum.com/og-policies-contact.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/contact",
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
                name: "Contact Policy",
                item: "https://www.edumomentum.com/policies/contact",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <ContactUs />
        <Footer />
      </div>
    </>
  );
};

export default Page;
