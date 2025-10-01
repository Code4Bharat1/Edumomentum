"use client";
import React, { useEffect, useRef, useState } from "react";
export const metadata = {
  title: "About Us | EduMomentum – Empowering Education Through Innovation",
  description:
    "Learn more about EduMomentum, our mission, vision, and values in transforming education through innovation, technology, and learner-focused solutions.",
  keywords: [
    "EduMomentum",
    "About EduMomentum",
    "education platform",
    "edtech company",
    "education innovation",
    "STEM education",
    "digital learning",
    "teaching tools",
    "student empowerment",
  ],
  openGraph: {
    title: "About Us | EduMomentum",
    description:
      "Discover EduMomentum’s journey, mission, and values – committed to reshaping the future of education through innovative solutions.",
    url: "https://www.edumomentum.com/about",
    siteName: "EduMomentum",
    images: [
      {
        url: "https://www.edumomentum.com/images/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "About EduMomentum",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | EduMomentum – Empowering Education Through Innovation",
    description:
      "Learn more about EduMomentum’s mission and vision in transforming education through innovation and technology.",
    images: ["https://www.edumomentum.com/images/about-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com/about",
  },
};
<script type="application/ld+json">
{`
{
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "url": "https://www.edumomentum.com/about",
  "name": "About Us | EduMomentum",
  "description": "Learn more about EduMomentum, our mission, vision, and values in transforming education through innovation, technology, and learner-focused solutions.",
  "mainEntity": {
    "@type": "Organization",
    "name": "EduMomentum",
    "url": "https://www.edumomentum.com",
    "logo": "https://www.edumomentum.com/logo.png",
    "sameAs": [
      "https://www.facebook.com/edumomentum",
      "https://www.linkedin.com/company/edumomentum",
      "https://www.instagram.com/edumomentum",
      "https://twitter.com/edumomentum"
    ],
    "foundingDate": "2023",
    "founders": [
      {
        "@type": "Person",
        "name": "Your Founder Name"
      }
    ],
    "description": "EduMomentum is dedicated to transforming education with innovative solutions, resources, and tools for learners and educators worldwide."
  }
}
`}
</script>


// Reusable Animated Component
const Animated = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { root: null, rootMargin: "-100px", threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const About = () => {
  const RocketIcon = () => (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0112.12 15.12z"
        clipRule="evenodd"
      />
    </svg>
  );

  const LightBulbIcon = () => (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.477.859h4z" />
    </svg>
  );

  const GlobeIcon = () => (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
        clipRule="evenodd"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 select-none">
      <section className="relative py-20 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        {/* Hero Section */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 mt-10">
          <Animated delay={0}>
            <span className="inline-block text-blue-600 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4 sm:mb-6 px-4 sm:px-6 py-2 sm:py-4 bg-white/60 backdrop-blur-sm rounded-full border border-blue-200/30">
              Who We Are
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-[#051d40] via-[#1976d2] to-[#051d40] bg-clip-text text-transparent">
              About Us
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Pioneering the future of STEM education and technology solutions
              through innovation, dedication, and transformative learning
              experiences.
            </p>
          </Animated>
        </div>

        {/* Cards - Fixed for equal height and mobile alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Animated delay={300}>
            <div className="group relative bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20 h-full flex flex-col">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-lg mb-6 flex-shrink-0">
                <RocketIcon />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#051d40] mb-4 flex-shrink-0">
                About Nex Core Alliance LLP
              </h2>
              <p className="text-gray-700 leading-relaxed text-base lg:text-lg flex-grow">
                Nex Core Alliance LLP is a visionary organization at the
                forefront of driving change in STEM education, IT solutions, and
                professional development. We are committed to excellence and
                innovation in everything we do.
              </p>
            </div>
          </Animated>

          <Animated delay={500}>
            <div className="group relative bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20 h-full flex flex-col">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg mb-6 flex-shrink-0">
                <LightBulbIcon />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#051d40] mb-4 flex-shrink-0">
                Our Vision
              </h2>
              <p className="text-gray-700 leading-relaxed text-base lg:text-lg flex-grow">
                Founded with the core belief that education and technology are
                the twin pillars of progress, Nex Core Alliance LLP seeks to
                create a sustainable impact through its brands: ISRC,
                Code4Bharat, and Education.Code4Bharat.
              </p>
            </div>
          </Animated>
        </div>

        {/* Values - Fixed for mobile alignment */}
        <Animated delay={700}>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-6 sm:p-8 lg:p-12 border border-blue-100 max-w-7xl mx-auto mb-16">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#051d40] mb-4">
                Our Core Values
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                The principles that drive everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  icon: RocketIcon,
                  title: "Innovation",
                  description:
                    "Constantly pushing boundaries to create cutting-edge solutions.",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  icon: LightBulbIcon,
                  title: "Excellence",
                  description:
                    "Committed to delivering the highest quality in everything we do.",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: GlobeIcon,
                  title: "Impact",
                  description:
                    "Creating meaningful change that empowers individuals and organizations.",
                  color: "from-green-500 to-emerald-500",
                },
              ].map((value, index) => (
                <Animated delay={800 + index * 150} key={index}>
                  <div className="text-center group h-full flex flex-col">
                    <div
                      className={`w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                    >
                      <value.icon />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#051d40] mb-3 sm:mb-4 flex-shrink-0">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base flex-grow">
                      {value.description}
                    </p>
                  </div>
                </Animated>
              ))}
            </div>
          </div>
        </Animated>

        {/* CTA - Fixed for mobile */}
        <Animated delay={1200}>
          <div className="text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
            <div className="bg-gradient-to-r from-[#051d40] to-[#1976d2] rounded-3xl p-6 sm:p-8 lg:p-12 text-white">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Ready to Shape the Future?
              </h2>
              <p className="text-blue-100 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
                Join us in our mission to revolutionize education and
                technology. Let's build something extraordinary together.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#051d40] font-semibold rounded-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
              >
                Get In Touch
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  ></path>
                </svg>
              </a>
            </div>
          </div>
        </Animated>
      </section>
    </div>
  );
};

export default About;
