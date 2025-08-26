// src/components/WhyChooseUs.jsx
import React, { useState } from "react";
import {
  FaTruckMoving,
  FaBoxes,
  FaShieldAlt,
  FaHandsHelping,
  FaClock,
  FaSmileBeam,
  FaStar,
  FaAngleDown,
} from "react-icons/fa";

const features = [
  {
    title: "Trusted Relocation",
    icon: FaTruckMoving,
    color: "text-red-800",
    short: "Safe and reliable moving services.",
    description:
      "Kargwal Packers & Movers ensures that your belongings reach their destination securely, using well-planned logistics and experienced staff.",
    animation: "animate-bounce",
  },
  {
    title: "Professional Packing",
    icon: FaBoxes,
    color: "text-red-700",
    short: "Careful handling for every item.",
    description:
      "We use high-quality packing materials and techniques to protect your goods during transit, ensuring they arrive intact.",
    animation: "animate-spin-slow",
  },
  {
    title: "Safety & Insurance",
    icon: FaShieldAlt,
    color: "text-red-600",
    short: "Protection you can rely on.",
    description:
      "Your belongings are covered under insurance, giving you peace of mind throughout the moving process.",
    animation: "jump-rotate",
  },
  {
    title: "Personalized Service",
    icon: FaHandsHelping,
    color: "text-red-800",
    short: "Tailored solutions for every move.",
    description:
      "We plan each relocation according to your needs, whether residential, commercial, local, or nationwide, ensuring a seamless experience.",
    animation: "animate-bounce",
  },
  {
    title: "Timely Delivery",
    icon: FaClock,
    color: "text-red-700",
    short: "Prompt and punctual service.",
    description:
      "Our expert logistics team ensures that your items reach on schedule, avoiding delays and minimizing stress.",
    animation: "animate-spin-slow",
  },
  {
    title: "Customer Satisfaction",
    icon: FaSmileBeam,
    color: "text-red-600",
    short: "Our clients are our priority.",
    description:
      "We pride ourselves on delivering exceptional service and earning the trust of families and businesses across India.",
    animation: "animate-bounce",
  },
];

const styles = `
  @keyframes spin-slow {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  .animate-spin-slow {
    animation: spin-slow 6s linear infinite;
  }

  @keyframes jump-rotate {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-8px) rotate(15deg); }
  }
  .jump-rotate {
    animation: jump-rotate 2.5s infinite ease-in-out;
  }

  @keyframes float-blink {
    0%, 100% {
      transform: translateY(0);
      opacity: 1;
    }
    50% {
      transform: translateY(5px);
      opacity: 0.5;
    }
  }
  .float-blink {
    animation: float-blink 1.8s infinite ease-in-out;
  }
`;

const WhyChooseUs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <style>{styles}</style>

      <section className="relative py-20 px-4 sm:px-6 lg:px-20 bg-gradient-to-br from-[#fef2f2] to-[#f9f9f9] text-gray-900 z-10 overflow-hidden">
        {/* Decorative Shapes */}
        <svg
          className="absolute top-[-50px] left-[-50px] w-[250px] h-[250px] text-red-200 animate-pulse"
          fill="currentColor"
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="100" />
        </svg>
        <svg
          className="absolute bottom-[-60px] right-[-60px] w-[300px] h-[300px] text-red-300 animate-spin-slow"
          fill="currentColor"
          viewBox="0 0 200 200"
        >
          <rect width="200" height="200" rx="100" />
        </svg>

        {/* Heading */}
        <div className="text-center mb-14 relative z-10">
          <div className="flex justify-center mb-3">
            <FaStar className="text-[#D4AF37] text-3xl animate-bounce" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Why Choose <span className="text-[#D4AF37]">Kargwal Packers & Movers?</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-4 max-w-2xl mx-auto">
            We provide safe, reliable, and timely relocation services for
            households and businesses across India. Here’s why clients trust us
            for their moves.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10 relative">
          {features.map((item, index) => {
            const Icon = item.icon;
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                onClick={() => toggle(index)}
                className="cursor-pointer p-6 bg-white/90 backdrop-blur-lg border border-gray-200 hover:border-red-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden"
              >
                {/* Down arrow */}
                {!isOpen && (
                  <FaAngleDown className="absolute top-4 right-4 text-[#D4AF37] text-lg md:text-2xl float-blink" />
                )}

                {/* Icon + Title */}
                <div className="flex items-center gap-4 mb-3">
                  <div
                    className={`p-4 rounded-full border-2 border-dashed bg-white shadow-sm ${item.color} ${item.animation}`}
                  >
                    <Icon className={`text-2xl ${item.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>
                </div>

                {/* Short Description */}
                <p className="text-sm text-gray-600">{item.short}</p>

                {/* Full Description */}
                <div
                  className={`text-sm mt-3 text-gray-700 transition-all duration-500 leading-relaxed ${
                    isOpen
                      ? "max-h-60 opacity-100"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  {item.description}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
