import React from "react";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
} from "lucide-react";

export default function SimpleFooter() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/About" },
    {label: "Contact Us", href: "/Contact" },
   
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
      color: "#1877F2",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/105730702/admin/dashboard/",
      color: "#0A66C2",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/nexcorealliance/",
      color: "#E4405F",
    },
    {
      icon: Youtube,
      href: "https://www.youtube.com/channel/UCYqpIltw48XxkMRLC-HCgag",
      color: "#FF0000",
    },
  ];

  return (
    <footer className="bg-white text-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info & Social */}
          <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
            <div className="flex justify-center sm:justify-start items-center gap-3">
              <img
                src="/l.png"
                alt="NexCoreAlliance Logo"
                className="w-50 h-50 sm:w-50 sm:h-50 object-contain"
              />
            </div>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Empowering education and innovation since 2011.
            </p>

            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900">
                Follow Us
              </h4>
              <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-200"
                      style={{ color: social.color }}
                    >
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-4 sm:mb-8 text-gray-900">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900">
              Policies
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {policies.map((policy, index) => (
                <li key={index}>
                  <a
                    href={policy.href}
                    className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors duration-200 block"
                  >
                    {policy.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900">
              Contact Us
            </h4>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center sm:justify-start space-x-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                <a
                  href="mailto:nexcorealliance@gmail.com"
                  className="text-xs sm:text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 break-all"
                >
                  nexcorealliance@gmail.com
                </a>
              </div>

              <div className="flex items-center justify-center sm:justify-start space-x-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                <a
                  href="tel:+91 9920892689"
                  className="text-sm sm:text-base text-gray-600 hover:text-green-600 transition-colors duration-200"
                >
                  +91 9920892689
                </a>
              </div>

              <div className="flex items-start justify-center sm:justify-start space-x-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <a
                  href="https://maps.app.goo.gl/VBg1XznP8dy9dzGd6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-600 hover:text-red-600 transition-colors duration-200 flex items-center text-center sm:text-left"
                >
                  Off BKC, Mumbai, India 400070
                  <ExternalLink className="w-3 h-3 ml-1 flex-shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 mt-6 sm:mt-8 pt-4 sm:pt-6">
          <div className="flex flex-col items-center space-y-3 sm:space-y-4 text-center">
            <p className="text-sm sm:text-base text-gray-600">
              Built with ❤️ and passion by{" "}
              <a
                href="https://code4bharat.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Code4Bharat
              </a>
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              © 2011 – {new Date().getFullYear()} NexCoreAlliance. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-50">
        <a
          href="https://wa.me/9920892689"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </a>
      </div>
    </footer>
  );
}