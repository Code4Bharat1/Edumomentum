"use client";
import React, { useState } from "react";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { FiMapPin } from "react-icons/fi";

export default function SimpleFooter() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const policies = [
    { label: "About", href: "/policies/about" },
    { label: "Contact", href: "/policies/contact" },
    { label: "Terms and Conditions", href: "/policies/termsandcondition" },
    { label: "Privacy Policy", href: "/policies/privacy" },
    { label: "Product Pricing", href: "/policies/product-pricing" },
    { label: "Delivery Policy", href: "/policies/delivery-policy" },
    { label: "Cancellation Policy", href: "/policies/cancellation-policy" },
    { label: "Refund Policy", href: "/policies/refund-policy" },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61570113656994",
      label: "Facebook",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/105730702/admin/dashboard/",
      label: "LinkedIn",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/nexcorealliancellp/",
      label: "Instagram",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/channel/UCYqpIltw48XxkMRLC-HCgag",
      label: "YouTube",
    },
  ];

  return (
    <footer className="bg-white text-gray-800 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 pt-6 ">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <a href="/" className="inline-block">
              <img
                src="/l.png"
                alt="EDU-MOMENTUM LLP Logo"
                className="md:h-16 md:w-auto h-50 w-50 object-contain"
                
              />
            </a>
            <p className="text-gray-600 text-sm leading-relaxed">
              Empowering education and innovation since 2011. Building
              tomorrow's solutions today.
            </p>
            <div className="grid grid-cols-1  gap-8 mt-8 pt-8 ">
          {/* Connect With Us */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-gray-900">
              Connect With Us
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 transition-colors"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          
        </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-gray-900">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-gray-900">
              Policies
            </h4>
            <ul className="space-y-2">
              {policies.map((policy, index) => (
                <li key={index}>
                  <a
                    href={policy.href}
                    className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {policy.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-gray-900">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:nexcorealliance@gmail.com"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors break-all"
                >
                  nexcorealliance@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+919920892689"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  +91 9920892689
                </a>
              </div>

              <div className="flex items-start gap-2">
                <FiMapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <a
                  href="https://maps.app.goo.gl/DzBt4BdL9BH4MRga9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Off BKC, Mumbai, India 400070
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Connect With Us & Stay Updated Section */}
        

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600 mb-2">
            © 2011 – {new Date().getFullYear()} NexCoreAlliance. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-600">
            Built with <span className="text-red-500">❤️</span> by{" "}
            <a
              href="https://code4bharat.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Code4Bharat
            </a>
          </p>
           <a
        href="https://wa.me/9920892689"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
        </div>
        
      </div>

      {/* WhatsApp Float Button */}
     
    </footer>
  );
}
