// app/contact/page.jsx


import Contact from "@/components/Contact/Contact";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Contact Us | Edu-Momentum",
  description:
    "Get in touch with Edu-Momentum. Contact our team for inquiries, support, or collaboration opportunities in education and innovation.",
  openGraph: {
    title: "Contact Us | Edu-Momentum",
    description:
      "Reach out to Edu-Momentum for questions, support, or partnership opportunities. We’re here to help learners and educators worldwide.",
    url: "https://www.edumomentum.com/contact",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Contact Page",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Edu-Momentum",
    description:
      "Contact Edu-Momentum for support, inquiries, or collaborations. Let’s transform education together.",
    images: ["https://www.edumomentum.com/og-contact.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/contact",
  },
};

export default function Page() {
  return (
    <>
      {/* ✅ Breadcrumb Schema for Contact Page */}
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
                name: "Contact",
                item: "https://www.edumomentum.com/contact",
              },
            ],
          }),
        }}
      />

      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
