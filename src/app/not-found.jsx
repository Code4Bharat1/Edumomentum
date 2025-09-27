
"use client";
import React from 'react';
import { Home, ArrowLeft, Search, Mail, Phone } from 'lucide-react';  

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-8xl sm:text-9xl lg:text-[12rem] font-bold text-blue-200 leading-none">
            404
          </h1>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 mb-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src="/l.png"
              alt="NexCoreAlliance Logo"
              className="w-40 h-20 sm:w-50 sm:h-50 object-contain"
            />
          </div>

          {/* Error Message */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            The page you're looking for doesn't exist or has been moved. 
            Don't worry, it happens to the best of us!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="/"
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full sm:w-auto justify-center"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </a>
            
            <button
              onClick={() => window.history.back()}
              className="flex items-center space-x-2 border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 text-gray-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 w-full sm:w-auto justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search our website..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-700"
              />
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <button className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors duration-200">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <a
            href="/"
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
          >
            <Home className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Home</h3>
            <p className="text-sm text-gray-600">Return to homepage</p>
          </a>
          
          <a
            href="/about"
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
          >
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-bold">i</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">About Us</h3>
            <p className="text-sm text-gray-600">Learn about our company</p>
          </a>
          
          
          
          <a
            href="/Contact"
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
          >
            <Mail className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
            <p className="text-sm text-gray-600">Get in touch with us</p>
          </a>
        </div>

        {/* Help Section */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <div className="flex items-center space-x-2 text-gray-600">
              <Mail className="w-4 h-4 text-blue-600" />
              <a 
                href="mailto:nexcorealliance@gmail.com" 
                className="hover:text-blue-600 transition-colors duration-200"
              >
                nexcorealliance@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone className="w-4 h-4 text-green-600" />
              <a 
                href="tel:+919920892689" 
                className="hover:text-green-600 transition-colors duration-200"
              >
                +91 9920892689
              </a>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-gray-500 mt-8">
          © {new Date().getFullYear()} NexCoreAlliance. All rights reserved.
        </p>
      </div>
    </div>
  );
}