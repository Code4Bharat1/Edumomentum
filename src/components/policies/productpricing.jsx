"use client";
import React, { useState, useEffect } from "react";
import {
  DollarSign,
  Eye,
  Shield,
  Tag,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Calculator,
  Percent,
} from "lucide-react";
import Link from "next/link";

export default function ProductPricing() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    // Animate value counter
    const interval = setInterval(() => {
      setAnimatedValue((prev) => {
        if (prev < 100) return prev + 2;
        return 0;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const pricingPrinciples = [
    {
      icon: Eye,
      title: "Transparent Pricing",
      content:
        "All course prices are clearly listed on our website, ensuring complete transparency.",
      highlight: "No hidden fees",
      color: "from-blue-500 to-blue-600",
      benefit: "What you see is what you pay",
    },
    {
      icon: Shield,
      title: "Inclusive of Taxes",
      content:
        "Prices include applicable taxes unless otherwise specified, so there are no hidden costs.",
      highlight: "All-inclusive",
      color: "from-green-500 to-green-600",
      benefit: "No surprise charges at checkout",
    },
    {
      icon: Tag,
      title: "Discounts and Promotions",
      content:
        "Any available discounts or promotions will be automatically applied and reflected at the time of checkout.",
      highlight: "Auto-applied",
      color: "from-purple-500 to-purple-600",
      benefit: "Never miss a saving opportunity",
    },
    {
      icon: TrendingUp,
      title: "Price Changes",
      content:
        "Prices are subject to change at our discretion; however, confirmed bookings will remain unaffected.",
      highlight: "Protected bookings",
      color: "from-orange-500 to-orange-600",
      benefit: "Your price is locked once confirmed",
    },
  ];

  const valueProps = [
    {
      icon: DollarSign,
      label: "Competitive Pricing",
      value: "Best Value",
      desc: "Market-leading rates",
    },
    {
      icon: CheckCircle,
      label: "Price Protection",
      value: "100%",
      desc: "Booking guarantee",
    },
    {
      icon: Percent,
      label: "Auto Discounts",
      value: "Smart",
      desc: "Applied automatically",
    },
  ];

  const samplePricing = [
    {
      course: "Web Development",
      original: "₹15,000",
      current: "₹12,000",
      savings: "20%",
    },
    {
      course: "Data Science",
      original: "₹18,000",
      current: "₹14,400",
      savings: "20%",
    },
    {
      course: "Digital Marketing",
      original: "₹12,000",
      current: "₹9,600",
      savings: "20%",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 mt-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <DollarSign className="w-4 h-4 mr-2" />
            Fair & Transparent
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Product Pricing
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-8"></div>
        </div>

        {/* Introduction Card */}
        <div
          className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-start">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-700 mb-4">
                Maximum Value, Competitive Prices
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                At{" "}
                <span className="font-semibold text-blue-600">
                  Edu-Momentum
                </span>
                , our courses are designed to deliver maximum value at
                competitive prices. We believe in transparent, fair pricing that
                makes quality education accessible to everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Value Propositions */}
        <div
          className={`grid md:grid-cols-3 gap-6 mb-12 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {valueProps.map((prop, index) => {
            const IconComponent = prop.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {prop.label}
                </h3>
                <p className="text-3xl font-bold text-blue-600 mb-1">
                  {prop.value}
                </p>
                <p className="text-sm text-gray-600">{prop.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Sample Pricing Display */}
        <div
          className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
            Sample Course Pricing
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {samplePricing.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {item.course}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 line-through">
                      {item.original}
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                      Save {item.savings}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-blue-600">
                    {item.current}
                  </div>
                  <p className="text-sm text-gray-600">
                    *Inclusive of all taxes
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Principles */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {pricingPrinciples.map((principle, index) => {
            const IconComponent = principle.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-700 hover:-translate-y-2 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${500 + index * 150}ms` }}
              >
                <div className="p-8">
                  <div className="flex items-start mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${principle.color} rounded-2xl flex items-center justify-center mr-6 flex-shrink-0`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-gray-800">
                          {index + 1}. {principle.title}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {principle.highlight}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {principle.content}
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                      <p className="text-blue-700 font-medium flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        {principle.benefit}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Calculator Teaser */}
        <div
          className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-10 text-white mb-8 transform transition-all duration-1000 delay-900 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-6">
                <Calculator className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2">
                  Find Your Perfect Course
                </h2>
                <p className="text-xl opacity-90">
                  Explore detailed pricing for all our programs
                </p>
              </div>
            </div>

            <p className="text-lg opacity-90 mb-8 max-w-3xl mx-auto">
              For detailed pricing information, please visit the respective
              course pages on our website. Each course page includes
              comprehensive pricing details, available discounts, and payment
              options.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/contact">
                <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Browse All Courses
                </button>
              </Link>
              <Link href="/contact">
                <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transform hover:scale-105 transition-all duration-300">
                  Get Price Quote
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Pricing Guarantee */}
        <div
          className={`bg-green-50 border border-green-200 rounded-2xl p-8 transform transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-start">
            <Shield className="w-8 h-8 text-green-600 mr-4 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-3">
                Our Pricing Promise
              </h3>
              <div className="grid md:grid-cols-2 gap-6 text-green-700">
                <div>
                  <h4 className="font-semibold mb-2">✓ Transparent Pricing</h4>
                  <p>No hidden fees or surprise charges</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">✓ Price Protection</h4>
                  <p>Your confirmed booking price is guaranteed</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">✓ Best Value</h4>
                  <p>Competitive rates with maximum learning value</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">✓ Flexible Payment</h4>
                  <p>Multiple payment options available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div
          className={`mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6 transform transition-all duration-1000 delay-1100 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-center">
            <AlertCircle className="w-6 h-6 text-amber-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-1">
                Pricing Updates
              </h3>
              <p className="text-amber-700">
                While we strive to keep our prices stable, they may be updated
                periodically. Any changes will be reflected on our website, but
                your confirmed enrollments will always honor the original
                pricing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
