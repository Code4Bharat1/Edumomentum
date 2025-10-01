
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import TermsAndConditions from "@/components/policies/TermsAndConditions";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Terms and Conditions | Edu-Momentum",
  description:
    "Read Edu-Momentum’s Terms and Conditions. Learn about the rules, responsibilities, and legal agreements for using our educational services.",
  openGraph: {
    title: "Terms and Conditions | Edu-Momentum",
    description:
      "Edu-Momentum’s Terms and Conditions outline the rules, rights, and obligations for users of our services.",
    url: "https://www.edumomentum.com/policies/terms-and-conditions",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-policies-terms.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Terms and Conditions",
      },
    ],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | Edu-Momentum",
    description:
      "Edu-Momentum’s Terms and Conditions define user responsibilities, rights, and service agreements.",
    images: ["https://www.edumomentum.com/og-policies-terms.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/policies/terms-and-conditions",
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
                name: "Terms and Conditions",
                item: "https://www.edumomentum.com/policies/terms-and-conditions",
              },
            ],
          }),
        }}
      />

      <main className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <TermsAndConditions />
        <Footer />
      </main>
    </>
  );
};

export default Page;
