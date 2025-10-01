"use client";
import React, { useState } from "react";

const Hero = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [whatsappMessage, setWhatsappMessage] = useState(
    "Hello! I'm interested in learning more about your programs." // default message
  );
  const handleSendMessage = () => {
    if (whatsappMessage.trim()) {
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappNumber = "9920892689";
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      window.open(whatsappURL, "_blank");
      setShowPopup(false);
      setWhatsappMessage("Hello! I'm interested in learning more about your programs.");
    } else {
      alert("Please enter a message.");
    }
  };

  return (
    <section className="w-full h-screen relative overflow-hidden select-none">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay on video */}
      <div className="absolute inset-0 bg-black/40 z-10 "></div>

      {/* Hero Content */}
      <div className="z-20 relative flex flex-col items-start text-left px-5 sm:px-8 lg:px-20 w-full max-w-4xl">
        <h1 className="text-white font-bold text-4xl sm:text-5xl lg:text-6xl mt-40 leading-tight">
          <span className="text-cyan-400 drop-shadow-lg">Empowering</span>{" "}
          Innovation <br />
          <span className="text-blue-400 drop-shadow-lg">Education and </span>
          <span className="text-cyan-400 drop-shadow-lg ">Technology</span>
        </h1>

        <p className="text-gray-200 text-lg sm:text-xl mb-8 max-w-2xl mt-4">
          Bridging the gap between traditional learning and cutting-edge
          technology to create tomorrow's innovators.
        </p>

        <button
          onClick={() => setShowPopup(true)}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mb-4"
        >
          Get Started Today
        </button>
      </div>

      {/* Modal Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6 sm:p-8 relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              ✕
            </button>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Send us a message
            </h2>

            <textarea
              placeholder="Enter your message here..."
              className="w-full text-base px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-400 outline-none resize-none mb-4"
              rows={4}
              value={whatsappMessage}
              onChange={(e) => setWhatsappMessage(e.target.value)}
            />

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSendMessage}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-md font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all"
              >
                Send via WhatsApp
              </button>
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-3 bg-red-500 text-white rounded-md font-semibold hover:bg-red-600 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
