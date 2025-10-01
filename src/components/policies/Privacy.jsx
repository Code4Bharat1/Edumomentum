"use client";
import React, { useState, useEffect } from "react";
import {
  Shield,
  Database,
  Lock,
  Users,
  Cookie,
  Bell,
  Eye,
  CheckCircle,
  AlertTriangle,
  Mail,
} from "lucide-react";

export default function PrivacyPolicy() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const privacyPoints = [
    {
      icon: Database,
      title: "Data Collection",
      highlight: "Essential data only",
      color: "from-blue-500 to-blue-600",
      content: {
        description:
          "We collect only the essential personal data required to provide you with our services, including:",
        items: ["Name", "Email address", "Phone number", "Payment details"],
        note: "This information helps us process your enrollment and ensure a seamless user experience.",
      },
    },
    {
      icon: Eye,
      title: "Data Usage",
      highlight: "Responsible usage",
      color: "from-green-500 to-green-600",
      content: {
        description: "Your personal information is used strictly for:",
        items: [
          "Processing your course enrollment and payments.",
          "Sending updates regarding our programs, services, and policies.",
          "Enhancing and personalizing your experience by improving our offerings.",
        ],
        note: "We value your trust and ensure your data is used responsibly.",
      },
    },
    {
      icon: Lock,
      title: "Data Security",
      highlight: "Bank-grade security",
      color: "from-purple-500 to-purple-600",
      content: {
        description:
          "We take your data security seriously and have implemented the following measures:",
        items: [
          "Industry-standard encryption to protect your sensitive information.",
          "Secure storage systems to prevent unauthorized access.",
        ],
        note: "Your privacy is our priority, and we continuously enhance our security protocols.",
      },
    },
    {
      icon: Users,
      title: "Third-Party Sharing",
      highlight: "Minimal sharing",
      color: "from-orange-500 to-orange-600",
      content: {
        description:
          "Your data is never shared with third parties except in the following scenarios:",
        items: ["For secure payment processing via trusted payment gateways."],
        note: "We ensure that all third-party service providers adhere to strict data protection standards.",
      },
    },
    {
      icon: Cookie,
      title: "Cookies",
      highlight: "Enhanced experience",
      color: "from-indigo-500 to-indigo-600",
      content: {
        description: "Our website uses cookies to:",
        items: [
          "Enhance your browsing experience.",
          "Analyze website traffic and improve functionality.",
        ],
        note: "You can manage your cookie preferences through your browser settings.",
      },
    },
    {
      icon: Bell,
      title: "Policy Updates",
      highlight: "Stay informed",
      color: "from-red-500 to-red-600",
      content: {
        description:
          "Edu-momentum reserves the right to update this privacy policy to reflect changes in our practices or legal requirements.",
        items: [
          "All updates will be communicated through our website.",
          "We encourage you to review the policy periodically to stay informed.",
        ],
        note: "",
      },
    },
  ];

  const trustIndicators = [
    {
      icon: Shield,
      label: "GDPR Compliant",
      value: "100%",
      desc: "Full compliance",
    },
    {
      icon: Lock,
      label: "Data Encrypted",
      value: "256-bit",
      desc: "Military grade",
    },
    {
      icon: CheckCircle,
      label: "Transparency",
      value: "Complete",
      desc: "Full disclosure",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 mt-20 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <Shield className="w-4 h-4 mr-2" />
            Your Privacy Matters
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Privacy Policy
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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-700 mb-4">
                Committed to Safeguarding Your Privacy
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                At{" "}
                <span className="font-semibold text-blue-600">
                  Edu-Momentum
                </span>
                , we are committed to safeguarding your privacy. This policy
                explains how we collect, use, and protect your personal
                information to ensure a secure and transparent experience.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div
          className={`grid md:grid-cols-3 gap-6 mb-12 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {trustIndicators.map((indicator, index) => {
            const IconComponent = indicator.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {indicator.label}
                </h3>
                <p className="text-2xl font-bold text-green-600 mb-1">
                  {indicator.value}
                </p>
                <p className="text-sm text-gray-600">{indicator.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Privacy Points Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {privacyPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-700 hover:-translate-y-1 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
                onMouseEnter={() => setActiveSection(index)}
              >
                <div className="p-8">
                  <div className="flex items-start mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${
                        point.color
                      } rounded-2xl flex items-center justify-center mr-6 flex-shrink-0 transform transition-all duration-300 ${
                        activeSection === index ? "scale-110 rotate-3" : ""
                      }`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-bold text-gray-800">
                          {index + 1}. {point.title}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {point.highlight}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {point.content.description}
                    </p>

                    {point.content.items.length > 0 && (
                      <ul className="space-y-2 ml-4">
                        {point.content.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {point.content.note && (
                      <p className="text-gray-600 italic bg-gray-50 p-3 rounded-lg border-l-4 border-blue-400">
                        {point.content.note}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Section */}
        <div
          className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-10 text-white transform transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  Questions About Your Privacy?
                </h2>
                <p className="text-xl opacity-90">
                  We're here to help clarify any concerns you may have.
                </p>
              </div>
            </div>

            <p className="text-lg opacity-90 mb-8 max-w-3xl mx-auto">
              If you have any questions or concerns about this policy, please
              feel free to contact us. At{" "}
              <span className="font-semibold">Edu-momentum</span>, your privacy
              and trust are of utmost importance to us.
            </p>

            <div className="flex justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Our Privacy Team
              </a>
            </div>
          </div>
        </div>

        {/* Last Updated Notice */}
        <div
          className={`mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6 transform transition-all duration-1000 delay-1100 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-center">
            <AlertTriangle className="w-6 h-6 text-amber-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-1">
                Stay Updated
              </h3>
              <p className="text-amber-700">
                This privacy policy is regularly reviewed and updated. We
                recommend checking this page periodically for any changes. Last
                updated: {new Date().toLocaleDateString()}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
