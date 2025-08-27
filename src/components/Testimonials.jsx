import React, { useState, useEffect } from "react";
import { FaUserTie, FaSmile, FaTruck, FaShieldAlt } from "react-icons/fa";
import bgImg from "../assets/images/about/tbg.jpg";

export default function Testimonials() {
  // Testimonials Auto-slide
  const testimonials = [
    {
      text: "Kargwal Packers & Movers made my shifting absolutely stress-free. Everything was packed with care and delivered on time.",
      name: "Rohit Sharma",
      role: "Software Engineer, Pune",
    },
    {
      text: "From booking to delivery, the entire experience was seamless. Highly professional team, and not a single item was damaged.",
      name: "Anjali Verma",
      role: "Entrepreneur, Delhi",
    },
    {
      text: "They handled my household shifting with utmost responsibility. I could relax while they managed everything perfectly.",
      name: "Vikram Singh",
      role: "Bank Manager, Jaipur",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section
      className="relative w-full h-[90vh] flex items-center justify-center bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-6 flex flex-col justify-between h-full py-12">
        {/* Top Section */}
        <div className="flex justify-between items-start flex-col md:flex-row gap-10">
          {/* Left Heading */}
          <h2 className="text-white font-[poppins] text-4xl sm:text-6xl font-extrabold tracking-wide">
            WHAT ARE <br /> CLIENT SAYS
          </h2>

          {/* Right Quote (Testimonial Auto-Slide) */}
          <blockquote className="  text-white text-lg sm:text-xl italic max-w-xl leading-relaxed p-6  transition-all duration-500">
            “{testimonials[current].text}”
            <footer className="mt-4 text-[#D4AF37] font-semibold">
              — {testimonials[current].name}
              <span className="block text-sm text-gray-300">
                {testimonials[current].role}
              </span>
            </footer>
          </blockquote>
        </div>

        {/* Bottom Features */}
        <div className="absolute bottom-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          <div className="flex flex-col items-center text-center text-white p-4">
            <FaUserTie className="text-3xl text-[#D4AF37] mb-3" />
            <h4 className="font-bold text-lg">Professional Team</h4>
            <p className="text-sm mt-2">
              Experienced staff ensuring hassle-free shifting.
            </p>
          </div>

          <div className="flex flex-col items-center text-center text-white p-4">
            <FaSmile className="text-3xl text-[#D4AF37] mb-3" />
            <h4 className="font-bold text-lg">Happy Customers</h4>
            <p className="text-sm mt-2">
              Thousands of satisfied clients across India.
            </p>
          </div>

          <div className="flex flex-col items-center text-center text-white p-4">
            <FaTruck className="text-3xl text-[#D4AF37] mb-3" />
            <h4 className="font-bold text-lg">Safe Transportation</h4>
            <p className="text-sm mt-2">
              Reliable fleet for secure and timely delivery.
            </p>
          </div>

          <div className="flex flex-col items-center text-center text-white p-4">
            <FaShieldAlt className="text-3xl text-[#D4AF37] mb-3" />
            <h4 className="font-bold text-lg">Trust & Security</h4>
            <p className="text-sm mt-2">
              Complete protection of your valuables.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
