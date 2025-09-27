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
      if (!e.target.closest(".mobile-menu") && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", closeMenus);
    return () => {
      document.removeEventListener("click", closeMenus);
    };
  }, [isMobileMenuOpen]);

  const isActive = (path) => pathname === path;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/About" },
    
  ];

  return (
    <div className="w-full h-[10vh] bg-white/70 backdrop-blur-md shadow-sm fixed top-0 z-50">
      <nav className="w-full h-full flex items-center justify-between px-6 md:px-16 relative">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/l.png"
            width={150}
            height={75}
            alt="Logo"
            className="w-40 h-auto md:w-52"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[1rem] font-semibold transition-colors ${
                isActive(link.href)
                  ? "text-[#4A9BD3]"
                  : "text-gray-800 hover:text-[#4A9BD3]"
              }`}
            >
              {link.name}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] w-full bg-[#4A9BD3] transition-transform origin-left scale-x-0 hover:scale-x-100 ${
                  isActive(link.href) ? "scale-x-100" : ""
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Let's Talk Button */}
        <div className="hidden md:flex">
          <Link
            href="/Contact"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-2 bg-[#4A9BD3] text-white rounded-full shadow-md hover:shadow-lg hover:bg-[#3b82b6] transition-all"
          >
            Contact-Us
            <BsArrowRight />
          </Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden z-30">
          <button
            className="text-3xl text-gray-900 focus:outline-none"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu fixed top-0 right-0 w-[80%] h-full bg-gray-900 text-white flex flex-col items-center justify-center z-20 rounded-l-2xl shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-2xl mb-6 ${
                isActive(link.href) ? "text-[#4A9BD3]" : "hover:text-[#4A9BD3]"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="https://wa.me/9920892689"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 px-6 py-3 bg-[#4A9BD3] text-white text-lg rounded-full hover:bg-teal-600"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Let's Talk
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
