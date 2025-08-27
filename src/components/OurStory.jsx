// src/components/OurStory.jsx
import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../assets/images/home/a2.jpg"; 

export default function OurStory() {
  return (
    <section className="relative py-10 px-6 md:px-20 bg-gradient-to-b from-white to-gray-100 text-gray-900 overflow-hidden">
      {/* Decorative Gold Circle */}
      <motion.div
        className="absolute top-16 left-10 w-40 h-40 opacity-20"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" fill="rgba(212,175,55,0.25)" />
        </svg>
      </motion.div>

      {/* Section Title */}
      <div className="text-center mb-7 relative z-10">
        <h2 className="text-4xl md:text-6xl font-[poppins] font-extrabold text-[#B8860B] drop-shadow-sm">
          Our Story
        </h2>
        <p className="mt-2 max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          At <span className="font-semibold text-[#B8860B]">Kargwal Packers & Movers</span>, 
          we don’t just move belongings — we move **dreams, memories, and futures** 
          with care, safety, and precision.
        </p>
      </div>

      {/* Content Layout */}
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-12 gap-14 items-center z-10">
        {/* Left Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-7 space-y-7"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Moving with <span className="text-[#B8860B]">Trust</span>, 
            <span className="text-red-600"> Care</span> & 
            <span className="text-[#B8860B]"> Excellence</span>
          </h3>

          <p className="text-lg text-gray-700 leading-relaxed">
            For over a decade, <span className="font-semibold text-red-600">Kargwal Packers & Movers</span> 
            has been redefining the relocation experience across India. From household shifting 
            to corporate moves, our mission has always been to provide **seamless, stress-free, and premium services**.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            With state-of-the-art logistics, a highly trained team, and a reputation built 
            on reliability, we ensure every move feels less like a challenge and more like 
            a new beginning.
          </p>

          {/* Premium Promise */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white shadow-md rounded-lg p-4 border border-gray-200 text-center"
  >
    <span className="text-xl">🚚</span>
    <h4 className="mt-2 text-base font-semibold text-[#B8860B]">Safe & Secure</h4>
    <p className="text-sm text-gray-600 mt-1">
      Every item is packed and transported with utmost safety protocols.
    </p>
  </motion.div>

  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white shadow-md rounded-lg p-4 border border-gray-200 text-center"
  >
    <span className="text-xl">⏱️</span>
    <h4 className="mt-2 text-base font-semibold text-[#B8860B]">On-Time Delivery</h4>
    <p className="text-sm text-gray-600 mt-1">
      We value your time and guarantee timely relocations, always.
    </p>
  </motion.div>

  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white shadow-md rounded-lg p-4 border border-gray-200 text-center"
  >
    <span className="text-xl">🤝</span>
    <h4 className="mt-2 text-base font-semibold text-[#B8860B]">Trusted Service</h4>
    <p className="text-sm text-gray-600 mt-1">
      Thousands of families & companies trust us with their most valuable moves.
    </p>
  </motion.div>
</div>

        </motion.div>

        {/* Right Image Block */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-5 relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[#B8860B]">
            <img
              src={aboutImg}
              alt="Our Story - Kargwal Packers & Movers"
              className="w-full h-[400px] object-cover"
            />
          </div>
          {/* Floating Badge */}
          <motion.div
            className="absolute -bottom-8 left-10 bg-[#B8860B] text-black px-6 py-3 rounded-full shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-base font-bold tracking-wide">
              Relocating India with Care ✨
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
