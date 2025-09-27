// app/about/page.jsx
"use client";

import Contact from "@/components/Contact/Contact";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

export default function Page() {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-white">
      <Navbar />

      <Contact />

      <Footer />
    </div>
  );
}
