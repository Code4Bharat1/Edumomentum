'use client'
import React, { useState, useEffect } from 'react';
import { Package, Clock, DollarSign, MapPin, Truck, Mail, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

export default function ShippingPolicy() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Animate shipping process steps
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const policyPoints = [
    {
      icon: Clock,
      title: "Shipping Timeline",
      content: "Materials will be shipped within 7-10 business days after order confirmation.",
      highlight: "7-10 business days",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: DollarSign,
      title: "Shipping Costs",
      content: "Any applicable shipping charges will be displayed at the time of checkout.",
      highlight: "Transparent pricing",
      color: "from-green-500 to-green-600"
    },
    {
      icon: MapPin,
      title: "Delivery Timelines",
      content: "Delivery times vary depending on your location and the courier services available.",
      highlight: "Location-based",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Truck,
      title: "Tracking Information",
      content: "Tracking details will be provided once your order is shipped for your convenience.",
      highlight: "Full tracking",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const shippingProcess = [
    { icon: Package, title: "Order Confirmed", desc: "Your order is being prepared" },
    { icon: Clock, title: "Processing", desc: "Materials being packaged" },
    { icon: Truck, title: "Shipped", desc: "On its way to you" },
    { icon: CheckCircle, title: "Delivered", desc: "Received successfully" }
  ];

  const deliveryStats = [
    { label: "Processing Time", value: "7-10 days", icon: Calendar },
    { label: "Tracking Provided", value: "100%", icon: Truck },
    { label: "Support Available", value: "24/7", icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12 mt-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <Package className="w-4 h-4 mr-2" />
            Delivery Information
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Shipping & Delivery Policy
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto mb-8"></div>
        </div>

        {/* Introduction Card */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex items-start">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-700 mb-4">Seamless Shipping Process</h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                At <span className="font-semibold text-blue-600">Edu-Momentum</span>, we ensure a seamless shipping and delivery process for any physical materials or certificates (if applicable). Our comprehensive shipping policy covers all aspects of your delivery experience.
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Stats */}
        <div className={`grid md:grid-cols-3 gap-6 mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {deliveryStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</h3>
                <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Shipping Process Visualization */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-12 transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">Your Shipping Journey</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {shippingProcess.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = activeStep === index;
              return (
                <div key={index} className="text-center">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 scale-110' 
                      : 'bg-gray-100'
                  }`}>
                    <IconComponent className={`w-8 h-8 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 transition-colors duration-500 ${
                    isActive ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                  {index < shippingProcess.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-1/2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy Points */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {policyPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 transform transition-all duration-700 hover:shadow-xl hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${500 + index * 150}ms` }}
              >
                <div className="flex items-start">
                  <div className={`w-14 h-14 bg-gradient-to-r ${point.color} rounded-2xl flex items-center justify-center mr-6 flex-shrink-0`}>
                    <IconComponent className="w-7 h-7 text-white" />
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
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {point.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Section */}
        <div className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-8 md:p-10 text-white transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Need Shipping Support?</h2>
            <p className="text-xl opacity-90">
              For any shipping or delivery-related concerns, we're here to assist you every step of the way.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email Support</h3>
                <a 
                  href="mailto:edumomentumllp@gmail.com" 
                  className="text-blue-200 hover:text-white transition-colors duration-300 underline text-lg"
                >
                  edumomentumllp@gmail.com
                </a>
                <p className="text-blue-200 text-sm mt-1">Response within 24 hours</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-6">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Track Your Order</h3>
                <p className="text-blue-200">Tracking information provided</p>
                <p className="text-blue-200 text-sm mt-1">Real-time delivery updates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className={`mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-8 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex items-start">
            <AlertCircle className="w-8 h-8 text-amber-600 mr-4 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-amber-800 mb-3">Delivery Guidelines</h3>
              <div className="space-y-2 text-amber-700">
                <p>• Please ensure your delivery address is complete and accurate</p>
                <p>• Someone should be available to receive the package during delivery hours</p>
                <p>• Contact us immediately if you notice any issues with your shipment</p>
                <p>• Keep your tracking number handy for easy reference</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}