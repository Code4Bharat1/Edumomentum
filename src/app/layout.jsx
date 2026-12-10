import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.edumomentum.com"),
  title: "Edu-Momentum | STEM Education, IT Solutions and Training",
  description:
    "Edu-Momentum LLP runs STEM programmes and competitions for schools, builds IT solutions for businesses, and trains students for IT jobs.",
  keywords: [
    "Edu-Momentum",
    "STEM education",
    "IT solutions",
    "job-oriented training",
    "Code4Bharat",
  ],
  openGraph: {
    title: "Edu-Momentum | STEM Education, IT Solutions and Training",
    description:
      "STEM programmes for schools, IT solutions for businesses and job-ready training for students.",
    url: "/",
    siteName: "Edu-Momentum",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Edu-Momentum" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${font.className} bg-white text-slate-800 antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
