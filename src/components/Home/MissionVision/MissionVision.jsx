"use client";

import React, { useEffect, useRef, useState } from "react";

const MissionVision = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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
      id="mission-vision"
      className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 text-slate-800 overflow-hidden select-none"
    >
      {/* Animated Background Circles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-48 h-48 bg-purple-200/30 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-cyan-200/30 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl sm:text-7xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent transform transition-all duration-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            Mission & Vision
          </h2>

          <div className="flex justify-center items-center space-x-4 mb-8">
            <div
              className={`w-16 h-0.5 bg-gradient-to-r from-transparent to-blue-600 transition-all duration-700 delay-300 ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <div
              className={`w-3 h-3 bg-blue-600 rounded-full transition-all duration-700 delay-500 ${
                isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
              }`}
            />
            <div
              className={`w-16 h-0.5 bg-gradient-to-l from-transparent to-blue-600 transition-all duration-700 delay-300 ${
                isVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <p
            className={`text-xl text-slate-600 max-w-3xl mx-auto transform transition-all duration-700 delay-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Driving the future through education, innovation, and technology
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Our Vision */}
          <div
            className={`group relative bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-xl rounded-3xl p-8 hover:bg-white/90 hover:shadow-2xl hover:shadow-blue-200/30 transform transition-all duration-500 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "sm:-translate-x-4 md:-translate-x-6 lg:-translate-x-10 opacity-0"
            }`}
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-200/40 via-purple-200/40 to-cyan-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-200 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Our Vision
            </h3>

            <p className="text-slate-600 leading-relaxed text-lg mb-6 group-hover:text-slate-800 transition-colors duration-200">
              At Edu-Momentum LLP, our vision is to be a global leader in STEM
              education, IT solutions, and professional training. We believe in
              building an ecosystem where learning, innovation, and technology
              converge to create opportunities for individuals and businesses
              alike.
            </p>

            <div className="space-y-4">
              {[
                "Empowering educators and students through practical and innovative STEM programs.",
                "Driving digital transformation for businesses with cutting-edge IT solutions.",
                "Creating job opportunities and equipping professionals with the skills needed to thrive in the evolving tech landscape.",
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0 group-hover:bg-cyan-500 transition-colors duration-200"></div>
                  <p className="text-slate-600 group-hover:text-slate-800 transition-colors duration-200">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Mission */}
          <div
            className={`group relative bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-xl rounded-3xl p-8 hover:bg-white/90 hover:shadow-2xl hover:shadow-purple-200/30 transform transition-all duration-500 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "sm:translate-x-4 md:translate-x-6 lg:translate-x-10 opacity-0"
            }`}
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-200/40 via-pink-200/40 to-blue-200/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-200 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our Mission
            </h3>

            <p className="text-slate-600 leading-relaxed text-lg mb-6 group-hover:text-slate-800 transition-colors duration-200">
              Our mission is to create sustainable growth through education and
              technology. Whether through organizing global STEM competitions,
              delivering IT solutions, or providing job-oriented training
              programs, Edu-Momentum LLP seeks to make a lasting impact on
              individuals and institutions worldwide.
            </p>

            <div className="space-y-4">
              {[
                "Reach 10 million teachers in STEM education by 2030.",
                "Provide world-class IT solutions to businesses across the globe.",
                "Train and place thousands of students in IT roles through Education.Code4Bharat.",
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-3 flex-shrink-0 group-hover:bg-pink-500 transition-colors duration-200"></div>
                  <p className="text-slate-600 group-hover:text-slate-800 transition-colors duration-200">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
