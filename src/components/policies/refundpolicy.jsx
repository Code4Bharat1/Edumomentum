"use client";
import React, { useState, useEffect } from "react";
import {
  RefreshCw,
  Calendar,
  Percent,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  AlertCircle,
  Shield,
  FileText,
} from "lucide-react";

export default function RefundPolicy() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    // Animate refund process steps
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const refundCriteria = [
    {
      icon: Calendar,
      title: "Eligibility for Refunds",
      color: "from-blue-500 to-blue-600",
      highlight: "7-day window",
      conditions: [
        {
          text: "Refund requests must be submitted within 7 days of enrollment.",
          type: "requirement",
        },
        {
          text: "Refunds are applicable only if less than 25% of the course content has been accessed.",
          type: "requirement",
        },
      ],
    },
    {
      icon: DollarSign,
      title: "Processing Fees",
      color: "from-orange-500 to-orange-600",
      highlight: "Fair deductions",
      conditions: [
        {
          text: "Any applicable processing fees will be deducted from the refund amount.",
          type: "info",
        },
      ],
    },
    {
      icon: Clock,
      title: "Refund Timeline",
      color: "from-green-500 to-green-600",
      highlight: "10 business days",
      conditions: [
        {
          text: "Approved refunds will be processed within 10 business days.",
          type: "guarantee",
        },
      ],
    },
  ];

  const refundProcess = [
    {
      icon: FileText,
      title: "Submit Request",
      desc: "Within 7 days of enrollment",
      status: "active",
    },
    {
      icon: CheckCircle,
      title: "Review Process",
      desc: "We evaluate your eligibility",
      status: "pending",
    },
    {
      icon: DollarSign,
      title: "Approval",
      desc: "Refund amount calculated",
      status: "pending",
    },
    {
      icon: RefreshCw,
      title: "Processing",
      desc: "Refund issued within 10 days",
      status: "pending",
    },
  ];

  const quickFacts = [
    {
      icon: Calendar,
      label: "Request Window",
      value: "7 days",
      desc: "From enrollment date",
    },
    {
      icon: Percent,
      label: "Content Limit",
      value: "25%",
      desc: "Maximum accessed",
    },
    {
      icon: Clock,
      label: "Processing Time",
      value: "10 days",
      desc: "Business days",
    },
  ];

  const eligibilityCheck = [
    {
      condition: "Enrolled within last 7 days",
      icon: CheckCircle,
      status: "eligible",
    },
    {
      condition: "Accessed less than 25% content",
      icon: CheckCircle,
      status: "eligible",
    },
    {
      condition: "Valid reason for refund",
      icon: CheckCircle,
      status: "eligible",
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
            <RefreshCw className="w-4 h-4 mr-2" />
            Fair Refund Process
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Refund Policy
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
                Your Satisfaction is Our Priority
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                At{" "}
                <span className="font-semibold text-blue-600">
                  Edu-Momentum
                </span>
                , we strive to ensure your satisfaction. However, we understand
                that circumstances may change, and we are here to assist you
                with a fair and transparent refund process.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div
          className={`grid md:grid-cols-3 gap-6 mb-12 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {quickFacts.map((fact, index) => {
            const IconComponent = fact.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {fact.label}
                </h3>
                <p className="text-3xl font-bold text-blue-600 mb-1">
                  {fact.value}
                </p>
                <p className="text-sm text-gray-600">{fact.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Refund Process Visualization */}
        <div
          className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
            Refund Process Timeline
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {refundProcess.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = activeStep === index;
              return (
                <div key={index} className="text-center relative">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-500 to-indigo-600 scale-110"
                        : index <= activeStep
                        ? "bg-green-500"
                        : "bg-gray-200"
                    }`}
                  >
                    <IconComponent
                      className={`w-8 h-8 ${
                        isActive || index <= activeStep
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    />
                  </div>
                  <h3
                    className={`text-lg font-semibold mb-2 transition-colors duration-500 ${
                      isActive ? "text-blue-700" : "text-gray-700"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                  {index < refundProcess.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gray-200 -translate-y-1/2">
                      <div
                        className={`h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500 ${
                          index < activeStep ? "w-full" : "w-0"
                        }`}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Refund Criteria */}
        <div className="space-y-8 mb-12">
          {refundCriteria.map((criteria, index) => {
            const IconComponent = criteria.icon;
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
                  <div className="flex items-start">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${criteria.color} rounded-2xl flex items-center justify-center mr-6 flex-shrink-0`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gray-800">
                          {index + 1}. {criteria.title}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {criteria.highlight}
                        </span>
                      </div>

                      <div className="space-y-4">
                        {criteria.conditions.map((condition, condIndex) => (
                          <div
                            key={condIndex}
                            className={`flex items-start p-4 rounded-lg border-l-4 ${
                              condition.type === "requirement"
                                ? "bg-red-50 border-red-400"
                                : condition.type === "guarantee"
                                ? "bg-green-50 border-green-400"
                                : "bg-amber-50 border-amber-400"
                            }`}
                          >
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                                condition.type === "requirement"
                                  ? "bg-red-100"
                                  : condition.type === "guarantee"
                                  ? "bg-green-100"
                                  : "bg-amber-100"
                              }`}
                            >
                              {condition.type === "requirement" ? (
                                <AlertCircle className="w-4 h-4 text-red-600" />
                              ) : condition.type === "guarantee" ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <DollarSign className="w-4 h-4 text-amber-600" />
                              )}
                            </div>
                            <p
                              className={`text-lg leading-relaxed ${
                                condition.type === "requirement"
                                  ? "text-red-800"
                                  : condition.type === "guarantee"
                                  ? "text-green-800"
                                  : "text-amber-800"
                              }`}
                            >
                              {condition.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Eligibility Checker */}
        <div
          className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-800 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
            Refund Eligibility Checklist
          </h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {eligibilityCheck.map((item, index) => (
              <div
                key={index}
                className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200"
              >
                <CheckCircle className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" />
                <span className="text-lg text-green-800">{item.condition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Statement */}
        <div
          className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-8 transform transition-all duration-1000 delay-900 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Our Commitment to You</h2>
            <p className="text-xl opacity-90 mb-8 max-w-4xl mx-auto">
              We are committed to providing a seamless refund experience while
              maintaining fairness for all parties. Our transparent process
              ensures you know exactly what to expect at every step.
            </p>

            <a
              href="/contact"
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl inline-block text-center"
            >
              Submit Refund Request
            </a>
          </div>
        </div>

        {/* Important Notice */}
        <div
          className={`bg-amber-50 border border-amber-200 rounded-xl p-8 transform transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-start">
            <AlertCircle className="w-8 h-8 text-amber-600 mr-4 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-amber-800 mb-3">
                Important Guidelines
              </h3>
              <div className="space-y-2 text-amber-700">
                <p>
                  • Refund requests must include a valid reason and enrollment
                  details
                </p>
                <p>
                  • Course progress will be verified before processing any
                  refund
                </p>
                <p>
                  • Processing fees are non-refundable and will be deducted from
                  the refund amount
                </p>
                <p>
                  • Refunds will be credited to the original payment method used
                  for enrollment
                </p>
                <p>
                  • Special promotional pricing may have different refund terms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
