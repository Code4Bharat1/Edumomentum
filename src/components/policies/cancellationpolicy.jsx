"use client"
import React, { useState, useEffect } from 'react';
import { FileText, Mail, AlertCircle, CheckCircle, Clock, DollarSign, Phone, MessageCircle } from 'lucide-react';

export default function CancellationPolicy() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const policyPoints = [
    {
      icon: Mail,
      title: "Submission of Cancellation Requests",
      content: "All cancellation requests must be submitted in writing via email to edumomentumllp@gmail.com",
      highlight: "Written requests required"
    },
    {
      icon: AlertCircle,
      title: "Eligibility",
      content: "Cancellations will not be eligible for refunds if more than 25% of the course content has been accessed.",
      highlight: "25% content threshold"
    },
    {
      icon: DollarSign,
      title: "Cancellation Fees",
      content: "Any applicable cancellation fees will be deducted before processing refunds.",
      highlight: "Fees may apply"
    }
  ];

  const quickFacts = [
    { label: "Response Time", value: "24-48 hours", icon: Clock },
    { label: "Refund Processing", value: "5-7 business days", icon: CheckCircle },
    { label: "Content Threshold", value: "25% maximum", icon: AlertCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 mt-10 select-none">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <FileText className="w-4 h-4 mr-2" />
            Policy Information
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Cancellation Policy
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-8"></div>
        </div>

        {/* Introduction Card */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-8 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-700 mb-4">Transparent & User-Friendly Process</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At <span className="font-semibold text-blue-600">Edu-momentum</span>, we aim to provide a transparent and user-friendly cancellation process. You may cancel your course enrollment under the following conditions:
              </p>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className={`grid md:grid-cols-3 gap-6 mb-8 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {quickFacts.map((fact, index) => {
            const IconComponent = fact.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{fact.label}</h3>
                <p className="text-2xl font-bold text-blue-600">{fact.value}</p>
              </div>
            );
          })}
        </div>

        {/* Policy Points */}
        <div className="space-y-6 mb-8">
          {policyPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-700 hover:shadow-xl ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-blue-700">
                        {index + 1}. {point.title}
                      </h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {point.highlight}
                      </span>
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {point.content.includes('edumomentumllp@gmail.com') ? (
                        <>
                          All cancellation requests must be submitted in writing via email to{' '}
                          <a 
                            href="mailto:edumomentumllp@gmail.com" 
                            className="text-blue-600 hover:text-blue-800 font-semibold underline decoration-2 decoration-blue-200 hover:decoration-blue-400 transition-all duration-300"
                          >
                            edumomentumllp@gmail.com
                          </a>
                          .
                        </>
                      ) : (
                        point.content
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Section */}
        <div className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-10 text-white transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Need Assistance?</h2>
            <p className="text-xl opacity-90">
              For assistance or queries, please contact our support team. We're here to help.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Email Support</h3>
                <a 
                  href="mailto:edumomentumllp@gmail.com" 
                  className="text-blue-200 hover:text-white transition-colors duration-300 underline"
                >
                  edumomentumllp@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Response Time</h3>
                <p className="text-blue-200">Within 24-48 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className={`mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6 transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex items-start">
            <AlertCircle className="w-6 h-6 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-2">Important Notice</h3>
              <p className="text-amber-700">
                Please review your course progress before submitting a cancellation request. Once you've accessed more than 25% of the course content, refund eligibility may be affected. Contact our support team if you have any questions about your specific situation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}