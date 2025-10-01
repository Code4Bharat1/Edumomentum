"use client";

import React, { useEffect, useRef, useState } from "react";

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const whatsappNumber = "9920892689";
  const predefinedMessage =
    "Hello, I am interested in your business solutions.";

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(predefinedMessage);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { root: null, rootMargin: "0px", threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 text-slate-800 overflow-hidden select-none"
    >
      {/* Animated background circles */}
      <div className="absolute inset-0">
        <div className="absolute top-16 left-16 w-32 h-32 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 bg-purple-200/30 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-cyan-200/30 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Image Card */}
        <div
          className={`group relative bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-xl rounded-3xl p-6 lg:p-8 hover:bg-white/90 hover:shadow-2xl hover:shadow-blue-200/30 transform transition-all duration-500 ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "sm:-translate-x-4 md:-translate-x-6 lg:-translate-x-10 opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/rb_2148901520.png"
              alt="Why Choose Us"
              className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Content Card */}
        <div
          className={`group relative bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-xl rounded-3xl p-8 lg:p-12 hover:bg-white/90 hover:shadow-2xl hover:shadow-purple-200/30 transform transition-all duration-500 ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "sm:translate-x-4 md:translate-x-6 lg:translate-x-10 opacity-0"
          }`}
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200/40 via-pink-200/40 to-blue-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

          <div className="text-center lg:text-left mb-6">
            <p className="text-3xl md:text-4xl lg:text-3xl font-bold text-gradient bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Why Partner with Us
            </p>
            <h3 className="mt-4 text-2xl md:text-3xl lg:text-2xl leading-tight font-bold text-slate-800">
              Drive Your Business to New Heights with Tailored Solutions
            </h3>
          </div>

          <ul className="mt-4 space-y-4 text-lg md:text-xl lg:text-lg font-medium text-slate-700">
            {[
              "Personalized business strategies that deliver measurable results.",
              "Cost-effective solutions designed to maximize ROI.",
              "Expertise in digital transformation, marketing, and growth.",
              "Enhance online visibility and drive targeted customer engagement.",
              "Transparent performance tracking and regular updates.",
            ].map((item, index) => (
              <li key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0 group-hover:bg-cyan-500 transition-colors duration-200"></div>
                <p className="text-slate-700 group-hover:text-slate-900 transition-colors duration-200">
                  {item}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-center lg:text-left">
            <button
              onClick={handleWhatsAppClick}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-lg transform hover:scale-105"
            >
              Let's Collaborate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
