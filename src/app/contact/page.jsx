import Contact from "@/components/Contact/Contact";

export const metadata = {
  title: "Contact Us | Edu-Momentum",
  description:
    "Contact Edu-Momentum about STEM programmes, IT solutions, training, partnerships or careers. Email, phone or WhatsApp.",
  openGraph: {
    title: "Contact Us | Edu-Momentum",
    description: "Email, call or message Edu-Momentum on WhatsApp.",
    url: "/contact",
    siteName: "Edu-Momentum",
    images: [{ url: "/og-contact.jpg", width: 1200, height: 630, alt: "Contact Edu-Momentum" }],
    type: "website",
  },
  alternates: { canonical: "/contact" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.edumomentum.com" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.edumomentum.com/contact" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Contact />
    </>
  );
}
