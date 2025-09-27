"use client";

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Home/Hero/Hero";
import About from "@/app/About/page";
import WhyChooseUs from "@/components/Home/WhyChooseUs/WhyChooseUs";
import MissionVision from "@/components/Home/MissionVision/MissionVision";
import Footer from "@/components/Footer/Footer";

export default function Page() {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-white">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <MissionVision />
      <Footer />
    </div>
  );
}
