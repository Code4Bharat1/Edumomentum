"use client";
import React, { useState, useEffect } from 'react';
import { Home, ArrowLeft, Search, Mail, Phone, AlertCircle } from 'lucide-react';  
import Navbar from '@/components/Navbar/Navbar';

export default function NotFoundPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4 select-none relative overflow-hidden ">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className={`max-w-4xl w-full text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* 404 Number with Gradient */}
        <div className="mb-8 relative mt-10">
          <h1 className="text-8xl sm:text-9xl lg:text-[12rem] font-bold bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent leading-none animate-pulse">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <AlertCircle className="w-16 h-16 text-blue-300 opacity-50 animate-bounce" />
          </div>
        </div>

        {/* Main Content Card with Glassmorphism */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 border border-white/20 transform hover:scale-[1.01] transition-transform duration-300">
          {/* Logo */}
          <div className="flex justify-center mb-6 transform hover:scale-110 transition-transform duration-300">
            <img
              src="/l.png"
              alt="NexCoreAlliance Logo"
              className="w-40 h-20 sm:w-50 sm:h-50 object-contain drop-shadow-lg"
            />
          </div>

          {/* Error Message */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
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
              className="group flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 w-full sm:w-auto justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Back to Home</span>
            </a>
            
            <button
              onClick={() => window.history.back()}
              className="group flex items-center space-x-2 bg-white border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 text-gray-700 hover:text-blue-600 px-6 py-3 rounded-xl font-medium transition-all duration-300 w-full sm:w-auto justify-center shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Enhanced Search Box */}
          <div className="max-w-md mx-auto">
            <div className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search our website..."
                className="w-full pl-12 pr-24 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-700 transition-all duration-300 group-hover:border-blue-400"
              />
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
              <button 
                onClick={handleSearch}
                className="absolute right-2 top-1.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links with Hover Effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <a
            href="/"
            className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-white/20 transform hover:-translate-y-1"
          >
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors duration-300">
              <Home className="w-8 h-8 text-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Home</h3>
            <p className="text-sm text-gray-600">Return to homepage</p>
          </a>
          
          <a
            href="/about"
            className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-white/20 transform hover:-translate-y-1"
          >
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:bg-green-600 transition-colors duration-300">
              <span className="text-green-600 font-bold text-2xl group-hover:text-white transition-colors duration-300">i</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">About Us</h3>
            <p className="text-sm text-gray-600">Learn about our company</p>
          </a>
          
          <a
            href="/contact"
            className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-white/20 transform hover:-translate-y-1"
          >
            <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-600 transition-colors duration-300">
              <Mail className="w-8 h-8 text-orange-600 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
            <p className="text-sm text-gray-600">Get in touch with us</p>
          </a>
        </div>

        {/* Help Section with Enhanced Design */}
        <div className="bg-gradient-to-r from-white/80 to-blue-50/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <div className="flex items-center space-x-2 text-gray-600 group">
              <div className="bg-blue-100 rounded-full p-2 group-hover:bg-blue-600 transition-colors duration-300">
                <Mail className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <a 
                href="mailto:nexcorealliance@gmail.com" 
                className="hover:text-blue-600 transition-colors duration-300 font-medium"
              >
                nexcorealliance@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-2 text-gray-600 group">
              <div className="bg-green-100 rounded-full p-2 group-hover:bg-green-600 transition-colors duration-300">
                <Phone className="w-4 h-4 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <a 
                href="tel:+919920892689" 
                className="hover:text-green-600 transition-colors duration-300 font-medium"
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
        <Navbar/>
      </div>
    </div>
  );
}