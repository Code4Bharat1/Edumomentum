"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsArrowRight } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const closeMenus = (e) => {
      if (
        !e.target.closest(".mobile-menu") &&
        !e.target.closest(".mobile-menu-button") &&
        isMobileMenuOpen
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", closeMenus);
    return () => {
      document.removeEventListener("click", closeMenus);
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  const isActive = (path) => pathname === path;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <>
      {/* Main Navbar */}
      <div className="w-full h-[10vh] min-h-[60px] bg-white/90 backdrop-blur-md shadow-sm fixed top-0 z-50  select-none ">
        <nav className="w-full h-full flex items-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 relative mb-20 ">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/l.png"
              width={150}
              height={75}
              alt="Logo"
              className="w-40 h-auto sm:w-44 md:w-50 lg:w-60 transition-all duration-200"
            />
          </Link>

          {/* Spacer to push navigation to the right */}
          <div className="flex-1"></div>

          {/* Desktop Navigation Links + Contact Button Container */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm lg:text-base font-semibold transition-all duration-300 hover:scale-105 ${
                  isActive(link.href)
                    ? "text-[#4A9BD3]"
                    : "text-gray-800 hover:text-[#4A9BD3]"
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] w-full bg-[#4A9BD3] transition-transform duration-300 origin-left ${
                    isActive(link.href)
                      ? "scale-x-100"
                      : "scale-x-0 hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}

            {/* Contact Button */}
            <Link
              href="/contact"
              className="flex items-center gap-2 lg:gap-3 px-4 lg:px-6 py-2 bg-gradient-to-r from-[#4A9BD3] to-[#3b82b6] text-white text-sm lg:text-base font-medium rounded-full shadow-md hover:shadow-lg hover:scale-105 transform transition-all duration-300 ml-4"
            >
              <span>Contact-Us</span>
              <BsArrowRight className="transition-transform duration-300" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              className="mobile-menu-button text-2xl text-gray-800 hover:text-gray-600 transition-colors p-2"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`mobile-menu fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <HiX size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="px-8 pt-8">
          <div className="space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block text-lg font-normal transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#4A9BD3]"
                    : "text-gray-800 hover:text-[#4A9BD3]"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              className="block text-lg font-normal text-gray-800 hover:text-[#4A9BD3] transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
