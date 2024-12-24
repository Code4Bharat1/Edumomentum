'use client';
import About from "@/components/About/About";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Home/Hero/Hero";
import MissionVision from "@/components/Home/MissionVision/MissionVision";
import WhyChooseUs from "@/components/Home/WhyChooseUs/WhyChooseUs";
import Navbar from "@/components/Navbar/Navbar";
import React from "react";

const page = () => {
  return (
    <div className="w-screen h-screen overflow-x-hidden  ">
      <Navbar/>
      <Hero/>
      <About/>
      <WhyChooseUs/>
      <MissionVision/>
      <Footer/>
    </div>
  );
};

export default page;

