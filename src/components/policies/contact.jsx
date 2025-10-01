"use client"
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, Users, Headphones } from 'lucide-react';

export default function ContactUs() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      value: "edumomentumllp@gmail.com",
      href: "mailto:edumomentumllp@gmail.com",
      description: "Get detailed assistance via email",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Phone,
      title: "Phone Support",
      value: "+91-9594402775",
      href: "tel:+919594402775",
      description: "Speak directly with our team",
      color: "from-green-500 to-green-600"
    },
    {
      icon: MapPin,
      title: "Visit Our Office",
      value: "Off BKC, Mumbai, India 400070",
      href: "https://www.google.com/maps/place/Code4Bharat/@19.0726494,72.8804081,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c9598ad468b5:0xa355e25756e9a44f!8m2!3d19.0726494!4d72.8804081!16s%2Fg%2F11vyp7wnp7?entry=ttu&g_ep=EgoyMDI0MTIxMS4wIKXMDSoASAFQAw%3D%3D",
      description: "Located in the heart of Mumbai",
      color: "from-purple-500 to-purple-600"
    }
  ];

  const supportFeatures = [
    { icon: Clock, title: "Quick Response", desc: "24-48 hours" },
    { icon: Users, title: "Expert Team", desc: "Dedicated support" },
    { icon: Headphones, title: "Multiple Channels", desc: "Email & Phone" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 mt-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4 mr-2" />
            Get In Touch
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-8"></div>
        </div>

        {/* Introduction Section */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 text-center transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-700 mb-6">We're Here to Help!</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              If you have any questions or need support, feel free to reach out through any of the following methods. Our dedicated team is ready to assist you on your learning journey.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {supportFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-center justify-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-800">{feature.title}</div>
                      <div className="text-sm text-gray-600">{feature.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-500 hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mb-6 transform transition-all duration-300 ${hoveredCard === index ? 'scale-110 rotate-3' : ''}`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{method.title}</h3>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  
                  <a
                    href={method.href}
                    target={method.href.includes('maps') ? '_blank' : '_self'}
                    rel={method.href.includes('maps') ? 'noopener noreferrer' : ''}
                    className={`inline-flex items-center text-lg font-semibold bg-gradient-to-r ${method.color} bg-clip-text text-transparent hover:underline transition-all duration-300 group`}
                  >
                    {method.value}
                    <Send className="w-4 h-4 ml-2 text-gray-400 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all duration-300" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions Section */}
        <div className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-8 transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
              Take the next step in your learning journey. Our team is standing by to help you choose the right program and answer any questions you might have.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="mailto:edumomentumllp@gmail.com"
                className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
              >
                <Mail className="w-5 h-5" />
                <span>Send us an Email</span>
              </a>
              <a
                href="tel:+919594402775"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us Now</span>
              </a>
            </div>
          </div>
        </div>

        {/* Office Hours & Additional Info */}
        <div className={`grid md:grid-cols-2 gap-8 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Support Hours</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Monday - Friday:</span>
                <span className="font-semibold text-gray-800">8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Saturday:</span>
                <span className="font-semibold text-gray-800">08:00 AM - 08:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sunday:</span>
                <span className="font-semibold text-gray-800">Closed</span>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  <strong>Note:</strong> Email support is available 24/7 with responses within 24-48 hours.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                <MessageCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">What to Expect</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Quick response times for all inquiries</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Personalized assistance for your learning needs</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Expert guidance from our dedicated team</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">Follow-up support throughout your journey</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}