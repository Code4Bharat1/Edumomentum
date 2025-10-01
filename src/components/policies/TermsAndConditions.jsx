"use client"
import React, { useState, useEffect } from 'react';
import { FileText, Shield, Users, Copyright, AlertTriangle, Scale, Gavel, CheckCircle, User, CreditCard, BookOpen, Settings, ExternalLink } from 'lucide-react';

export default function TermsAndConditions() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Animate sections
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % 6);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const termsOverview = [
    { icon: Users, label: "User Agreement", value: "18+", desc: "Age requirement" },
    { icon: Shield, label: "Data Protection", value: "Secure", desc: "Privacy guaranteed" },
    { icon: Scale, label: "Jurisdiction", value: "Mumbai", desc: "Indian laws apply" }
  ];

  const termsDetails = [
    {
      icon: User,
      title: "Eligibility Requirements",
      color: "from-blue-500 to-blue-600",
      highlight: "Age & Consent",
      content: [
        { text: "Users must be at least 18 years old to access and use our services.", type: "requirement" },
        { text: "Minors require explicit parental or guardian consent before enrollment.", type: "requirement" },
        { text: "Account holders are responsible for all activities under their account.", type: "info" }
      ]
    },
    {
      icon: CreditCard,
      title: "Accuracy of Information",
      color: "from-green-500 to-green-600",
      highlight: "Complete Details",
      content: [
        { text: "All users must provide accurate, complete, and up-to-date personal information.", type: "requirement" },
        { text: "Payment details must be valid and belong to the account holder.", type: "requirement" },
        { text: "Falsified information may result in immediate account suspension.", type: "warning" }
      ]
    },
    {
      icon: Copyright,
      title: "Intellectual Property Rights",
      color: "from-purple-500 to-purple-600",
      highlight: "Protected Content",
      content: [
        { text: "All course materials and content are owned by Edu-Momentum and protected by copyright.", type: "info" },
        { text: "Unauthorized sharing, duplication, or distribution is strictly prohibited.", type: "warning" },
        { text: "Violation may result in legal action and permanent account termination.", type: "warning" }
      ]
    },
    {
      icon: Settings,
      title: "Service Modifications",
      color: "from-orange-500 to-orange-600",
      highlight: "Platform Changes",
      content: [
        { text: "Edu-Momentum reserves the right to modify services without prior notice.", type: "info" },
        { text: "Courses may be updated, suspended, or discontinued based on business needs.", type: "info" },
        { text: "Users will be notified of major changes affecting their enrolled courses.", type: "guarantee" }
      ]
    },
    {
      icon: Shield,
      title: "Limitation of Liability",
      color: "from-red-500 to-red-600",
      highlight: "Risk Awareness",
      content: [
        { text: "We are not liable for indirect, incidental, or consequential damages.", type: "info" },
        { text: "Users acknowledge using the platform at their own risk.", type: "requirement" },
        { text: "Our liability is limited to the amount paid for the specific service.", type: "info" }
      ]
    },
    {
      icon: Gavel,
      title: "Dispute Resolution",
      color: "from-indigo-500 to-indigo-600",
      highlight: "Legal Framework",
      content: [
        { text: "All disputes are governed by the laws of India.", type: "info" },
        { text: "Mumbai courts have exclusive jurisdiction over any legal matters.", type: "info" },
        { text: "We encourage resolution through mediation before legal proceedings.", type: "guarantee" }
      ]
    }
  ];

  const keyPrinciples = [
    { icon: Shield, title: "User Protection", desc: "Your rights and privacy are safeguarded" },
    { icon: Scale, title: "Fair Usage", desc: "Equal access and treatment for all users" },
    { icon: CheckCircle, title: "Quality Assurance", desc: "Maintaining high standards in education" },
    { icon: FileText, title: "Transparency", desc: "Clear and understandable terms" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-2 sm:px-4 py-8 sm:py-12 mt-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className={`text-center mb-8 sm:mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            Legal Agreement
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent px-2">
            Terms & Conditions
          </h1>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-6 sm:mb-8"></div>
        </div>

        {/* Introduction Card */}
        <div className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-10 mb-8 sm:mb-12 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col sm:flex-row items-start">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-0 sm:mr-6 flex-shrink-0 mx-auto sm:mx-0">
              <Scale className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-700 mb-3 sm:mb-4">Legal Framework & User Agreement</h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                Welcome to <span className="font-semibold text-blue-600">Edu-Momentum</span>. By accessing or using our platform, you agree to comply with these terms and conditions. Please read them carefully to understand your rights and responsibilities.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Overview */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {termsOverview.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{item.label}</h3>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">{item.value}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Key Principles */}
        <div className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-10 mb-8 sm:mb-12 transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-6 sm:mb-8 text-center">Our Core Principles</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {keyPrinciples.map((principle, index) => {
              const IconComponent = principle.icon;
              const isActive = activeSection === index;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-all duration-500 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 scale-110' 
                      : 'bg-gray-100'
                  }`}>
                    <IconComponent className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${
                      isActive ? 'text-white' : 'text-gray-600'
                    }`} />
                  </div>
                  <h3 className={`text-sm sm:text-base lg:text-lg font-semibold mb-2 transition-colors duration-500 ${
                    isActive ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {principle.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">{principle.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Terms */}
        <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
          {termsDetails.map((term, index) => {
            const IconComponent = term.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-700 hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${500 + index * 150}ms` }}
              >
                <div className="p-4 sm:p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row items-start">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r ${term.color} rounded-2xl flex items-center justify-center mb-4 sm:mb-0 sm:mr-6 flex-shrink-0 mx-auto sm:mx-0`}>
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between mb-4 sm:mb-6">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-0">
                          {index + 1}. {term.title}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium">
                          {term.highlight}
                        </span>
                      </div>
                      
                      <div className="space-y-3 sm:space-y-4">
                        {term.content.map((item, itemIndex) => (
                          <div key={itemIndex} className={`flex flex-col sm:flex-row items-start p-3 sm:p-4 rounded-lg border-l-4 ${
                            item.type === 'requirement' ? 'bg-red-50 border-red-400' :
                            item.type === 'warning' ? 'bg-amber-50 border-amber-400' :
                            item.type === 'guarantee' ? 'bg-green-50 border-green-400' :
                            'bg-blue-50 border-blue-400'
                          }`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center mb-2 sm:mb-0 sm:mr-3 flex-shrink-0 mx-auto sm:mx-0 ${
                              item.type === 'requirement' ? 'bg-red-100' :
                              item.type === 'warning' ? 'bg-amber-100' :
                              item.type === 'guarantee' ? 'bg-green-100' :
                              'bg-blue-100'
                            }`}>
                              {item.type === 'requirement' ? (
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                              ) : item.type === 'warning' ? (
                                <AlertTriangle className="w-4 h-4 text-amber-600" />
                              ) : item.type === 'guarantee' ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <Shield className="w-4 h-4 text-blue-600" />
                              )}
                            </div>
                            <p className={`text-sm sm:text-base md:text-lg leading-relaxed text-center sm:text-left ${
                              item.type === 'requirement' ? 'text-red-800' :
                              item.type === 'warning' ? 'text-amber-800' :
                              item.type === 'guarantee' ? 'text-green-800' :
                              'text-blue-800'
                            }`}>
                              {item.text}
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

        {/* Agreement Section */}
        <div className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-12 text-white mb-6 sm:mb-8 transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Your Agreement Matters</h2>
            <p className="text-base sm:text-lg md:text-xl opacity-90 mb-6 sm:mb-8 max-w-4xl mx-auto">
              By continuing to use Edu-Momentum, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions. We're committed to providing you with the best educational experience.
            </p>
            
            <div className="flex flex-col gap-3 sm:gap-4 justify-center max-w-md mx-auto sm:max-w-none sm:flex-row">
              <button className="bg-white text-blue-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base">
                I Agree to Terms
              </button>
              <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transform hover:scale-105 transition-all duration-300 text-sm sm:text-base">
                Download Full Terms
              </button>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className={`bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-6 md:p-8 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col sm:flex-row items-start">
            <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 mb-3 sm:mb-0 sm:mr-4 mt-1 flex-shrink-0 mx-auto sm:mx-0" />
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-semibold text-amber-800 mb-3">Important Legal Notice</h3>
              <div className="space-y-2 text-amber-700 text-sm sm:text-base">
                <p>• These terms may be updated periodically - users will be notified of significant changes</p>
                <p>• Continued use of the platform after updates constitutes acceptance of new terms</p>
                <p>• If you disagree with any terms, please discontinue use of our services</p>
                <p>• For legal questions or concerns, contact our legal team at legal@edu-momentum.com</p>
                <p>• Terms are effective immediately upon acceptance and remain valid throughout service usage</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}