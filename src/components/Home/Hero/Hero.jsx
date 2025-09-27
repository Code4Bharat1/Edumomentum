import React, { useState } from "react";

const Hero = () => {
  const [whatsappMessage, setWhatsappMessage] = useState("");

  const handleSendMessage = () => {
    if (whatsappMessage.trim()) {
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappNumber = "9920892689"; // Replace with the desired WhatsApp number
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      window.open(whatsappURL, "_blank");
    } else {
      alert("Please enter a message.");
    }
  };

  const styles = {
    heroSection: {
      animation: "fadeIn 0.8s ease-out",
    },
    contentSection: {
      animation: "slideUp 0.8s ease-out",
    },
    heading: {
      animation: "slideDown 0.8s ease-out",
    },
    floatSlow: {
      animation: "float 6s ease-in-out infinite",
    },
    floatMedium: {
      animation: "float 4s ease-in-out infinite 1s",
    },
    floatFast: {
      animation: "float 3s ease-in-out infinite 2s",
    },
    glow: {
      animation: "glow 2s ease-in-out infinite",
      textShadow: "0 0 20px rgba(96, 165, 250, 0.5)",
    },
    glowDelayed: {
      animation: "glow 2s ease-in-out infinite 0.5s",
      textShadow: "0 0 20px rgba(34, 211, 238, 0.5)",
    },
    pulseSubtle: {
      animation: "pulseSubtle 3s ease-in-out infinite",
    },
    fadeInDelayed: {
      animation: "fadeIn 0.8s ease-out 0.3s both",
    },
    slideUpDelayed: {
      animation: "slideUp 0.6s ease-out 0.2s both",
    },
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(50px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        @keyframes slideDown {
          from { 
            opacity: 0; 
            transform: translateY(-30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(120deg); }
          66% { transform: translateY(10px) rotate(240deg); }
        }

        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(96, 165, 250, 0.5)); }
          50% { filter: drop-shadow(0 0 30px rgba(96, 165, 250, 0.8)); }
        }

        @keyframes pulseSubtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        .glass-effect {
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
      `}</style>

      <section
        className="w-full h-screen flex items-center relative overflow-hidden"
        style={styles.heroSection}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-100 z-0"></div>

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30 z-5">
          <div
            className="absolute top-10 left-10 w-20 h-20 bg-blue-300 rounded-full"
            style={styles.floatSlow}
          ></div>
          <div
            className="absolute top-40 right-20 w-16 h-16 bg-cyan-300 rounded-full"
            style={styles.floatMedium}
          ></div>
          <div
            className="absolute bottom-32 left-1/4 w-24 h-24 bg-purple-300 rounded-full"
            style={styles.floatFast}
          ></div>
          <div
            className="absolute bottom-20 right-1/3 w-12 h-12 bg-pink-300 rounded-full"
            style={styles.floatSlow}
          ></div>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-white bg-opacity-20 z-10"></div>

        {/* Content Section */}
        <div
          className="z-20 flex flex-col items-start text-left px-5 sm:px-8 lg:px-20 w-full max-w-4xl"
          style={styles.contentSection}
        >
          {/* Heading */}
          <h1
            className="text-gray-800 font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-5 leading-tight"
            style={styles.heading}
          >
            <span style={styles.glow} className="text-blue-600">
              Empowering
            </span>{" "}
            Innovation <br />
            <span style={styles.glowDelayed} className="text-cyan-600">
              Education and Technology
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="text-gray-600 text-lg sm:text-xl mb-8 max-w-2xl"
            style={styles.fadeInDelayed}
          >
            Bridging the gap between traditional learning and cutting-edge
            technology to create tomorrow's innovators.
          </p>

          {/* CTA Button */}
          <button
            onClick={() =>
              setWhatsappMessage(
                "Hello! I'm interested in learning more about your programs."
              )
            }
            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            style={styles.pulseSubtle}
          >
            Get Started Today
          </button>

          {/* WhatsApp Message Interface */}
          {whatsappMessage && (
            <div
              className="mt-8 w-full max-w-md bg-white bg-opacity-80 glass-effect shadow-lg p-6 rounded-lg flex flex-col gap-4"
              style={styles.slideUpDelayed}
            >
              <label className="text-gray-700 text-sm font-medium">
                Send us a message:
              </label>
              <textarea
                placeholder="Enter your message here..."
                className="w-full text-base px-4 py-3 border border-gray-300 bg-white text-gray-700 placeholder-gray-500 rounded-md focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none resize-none"
                rows="3"
                value={whatsappMessage}
                onChange={(e) => setWhatsappMessage(e.target.value)}
              />
              <div className="flex gap-3">
                <button
                  onClick={handleSendMessage}
                  className="flex-1 py-3 text-base bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-md font-semibold transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:shadow-lg"
                >
                  Send via WhatsApp
                </button>
                <button
                  onClick={() => setWhatsappMessage("")}
                  className="px-4 py-3 text-base bg-red-500 text-white rounded-md font-semibold transition-all duration-300 hover:bg-red-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Hero;
