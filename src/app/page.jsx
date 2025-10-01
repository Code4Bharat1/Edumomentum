
import About from "@/components/About/About";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Home/Hero/Hero";
import MissionVision from "@/components/Home/MissionVision/MissionVision";
import WhyChooseUs from "@/components/Home/WhyChooseUs/WhyChooseUs";
import Navbar from "@/components/Navbar/Navbar";
import React from "react";
import Script from "next/script";

// ✅ SEO Metadata
export const metadata = {
  title: "Edu-Momentum | Empowering Education Through Innovation",
  description:
    "Edu-Momentum is dedicated to transforming education with innovative solutions, resources, and tools for learners and educators.",
  keywords: [
    "Edu-Momentum",
    "education",
    "learning platform",
    "teaching resources",
    "student tools",
    "innovative education",
  ],
  openGraph: {
    title: "Edu-Momentum | Empowering Education Through Innovation",
    description:
      "Explore Edu-Momentum – your trusted partner in education, offering resources and tools to empower learners and educators.",
    url: "https://www.edumomentum.com",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edu-Momentum | Empowering Education Through Innovation",
    description:
      "Edu-Momentum offers innovative solutions and resources for learners and teachers worldwide.",
    images: ["https://www.edumomentum.com/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com",
  },
};

export default function Page() {
  return (
    <>
      {/* ✅ JSON-LD Structured Data */}
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Edu-Momentum",
            url: "https://www.edu-momentum.com",
            logo: "https://www.edu-momentum.com/logo.png",
            sameAs: [
              "https://facebook.com/edumomentum",
              "https://linkedin.com/company/edumomentum",
              "https://twitter.com/edumomentum",
              "https://instagram.com/edumomentum",
            ],
          }),
        }}
      />

      {/* ✅ Main Page Layout */}
      <div className="w-screen min-h-screen overflow-x-hidden bg-white">
        <Navbar />

        
          <Hero />
          <About />
          <WhyChooseUs />
          <MissionVision />
        

        <Footer />
      </div>
    </>
  );
}
