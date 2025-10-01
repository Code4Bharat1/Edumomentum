"use client";
import React, { useState, useEffect } from "react";
import {
  Users,
  Target,
  BookOpen,
  Award,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Target,
      title: "Mission-Driven",
      items: [
        "Focused on equipping students with industry-relevant skills for a competitive edge.",
        "Dedicated to preparing learners for a brighter and more successful future.",
      ],
    },
    {
      icon: BookOpen,
      title: "Comprehensive Programs",
      description: "Specialized courses in:",
      items: [
        {
          label: "Coding",
          detail: "Master programming and software development.",
        },
        {
          label: "Market Intelligence",
          detail: "Develop data-driven decision-making skills.",
        },
        {
          label: "Growth-Centric Training",
          detail: "Cultivate personal and professional growth.",
        },
      ],
    },
    {
      icon: Sparkles,
      title: "Innovative Learning Approach",
      items: [
        {
          label: "Inclusive",
          detail: "Accessible to students from diverse backgrounds.",
        },
        {
          label: "Results-Oriented",
          detail: "Designed for measurable success and career impact.",
        },
        {
          label: "Tailored Solutions",
          detail:
            "Courses aligned with industry demands and real-world applications.",
        },
      ],
    },
    {
      icon: Users,
      title: "Expert Support Team",
      items: [
        "A passionate team committed to guiding students every step of the way.",
        "Ongoing mentorship to unlock potential and ensure success.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 mt-16 select-none">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto pt-12 pb-8">
        <div
          className={`text-center transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Transforming Education
          </div>
          <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            About Us
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-8"></div>
        </div>

        {/* Welcome Section */}
        <div
          className={`bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="text-center">
            <h2 className="text-5xl font-bold text-blue-700 mb-6">
              Welcome to Edu-momentum
            </h2>
            <p className="text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              Empowering students with future-ready skills through innovative
              education solutions that bridge the gap between learning and
              real-world success.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl p-8 transform transition-all duration-700 hover:-translate-y-2 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-blue-700">
                    {feature.title}
                  </h3>
                </div>

                {feature.description && (
                  <p className="text-lg text-gray-700 mb-4">
                    {feature.description}
                  </p>
                )}

                <div className="space-y-4">
                  {feature.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                      {typeof item === "string" ? (
                        <p className="text-gray-700 text-lg leading-relaxed">
                          {item}
                        </p>
                      ) : (
                        <div>
                          <span className="font-semibold text-blue-700 text-lg">
                            {item.label}:
                          </span>
                          <span className="text-gray-700 text-lg ml-2">
                            {item.detail}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div
          className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-12 text-white transform transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">
              Why Students Choose Edu-momentum
            </h2>
            <p className="text-xl opacity-90">
              Join thousands of learners who are transforming their futures
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold">100+</div>
              <div className="text-lg opacity-90">Expert Mentors</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">95%</div>
              <div className="text-lg opacity-90">Success Rate</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-lg opacity-90">Support Available</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div
          className={`text-center mt-12 transform transition-all duration-1000 delay-1200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-4xl font-bold text-blue-700 mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Take the first step towards a future-ready career with
              Edu-momentum. Our innovative programs and expert guidance will
              help you unlock your full potential.
            </p>

            {/* Buttons Row */}
            <div className="flex justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                GET START
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
