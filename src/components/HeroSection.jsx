import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowDown, FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import img1 from "../assets/images/home/h1.avif";
import img2 from "../assets/images/home/n2.jpg";
import img3 from "../assets/images/home/n3.jpg";

const slides = [
  {
    title: "KARGWAL",
    subtitle: "PACKERS & MOVERS",
    tagline: "Moving Made Effortless",
    image: img1,
  },
  {
    title: "Safe & Reliable",
    subtitle: "Professional Relocation",
    tagline: "Trusted by Families & Businesses",
    image: img2,
  },
  {
    title: "Smart Logistics",
    subtitle: "Nationwide Services",
    tagline: "Your Belongings, Our Priority",
    image: img3,
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Slider */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[4000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20"></div>
        </motion.div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute left-4 md:left-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 md:gap-4 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5  md:h-3 rounded-full border border-white transition ${
              index === current ? "bg-white scale-125" : "bg-transparent"
            }`}
          ></button>
        ))}
      </div>

      {/* Bottom-left Content */}
      <div className="absolute bottom-10 left-6 md:left-16 flex flex-col items-start text-white z-20 ">
        {/* Title */}
        <motion.h1
          key={slides[current].title}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="font-['Roboto_Condensed'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider text-white drop-shadow-lg"
        >
          {slides[current].title}
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          key={slides[current].subtitle}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="font-['Roboto'] mt-2 sm:mt-3 text-lg sm:text-xl md:text-2xl text-white font-light tracking-wide"
        >
          {slides[current].subtitle}
        </motion.h2>

        {/* Tagline */}
        <motion.div
          key={slides[current].tagline}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="mt-4 bg-white/10 px-5 py-2 rounded-xl backdrop-blur-md shadow-md"
        >
          <p className="font-['Roboto_Italic'] text-base sm:text-lg md:text-xl text-white italic">
            {slides[current].tagline}
          </p>
        </motion.div>

        {/* Brochure / CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-4"
        >
          <a
            href="#"
            className="px-6 py-2 border border-white text-white rounded-full text-sm sm:text-base font-['Roboto'] tracking-wide hover:bg-white hover:text-black transition-shadow shadow-md"
          >
            Get Brochure
          </a>
        </motion.div>
      </div>

      {/* Scroll Cue Centered */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white"
      >
        <FaArrowDown size={22} className="animate-bounce" />
        <span className="text-xs mt-1 font-['Roboto']">Scroll</span>
      </motion.div>

      {/* Social Links */}
      <div className="absolute right-3 sm:right-5 md:right-6 top-1/2 transform -translate-y-1/2 flex flex-col items-center gap-4 text-white z-20">
        <div className="font-['Roboto_Condensed'] rotate-90 tracking-widest text-sm sm:text-base mb-8 text-white">
          KHAGARWAL
        </div>
        <div className="w-px h-20 bg-gradient-to-b from-white/50 to-white/100 mb-4"></div>
        <div className="flex flex-col gap-3">
          <a href="#"><FaFacebookF size={18} className="hover:text-white transition" /></a>
          <a href="#"><FaLinkedinIn size={18} className="hover:text-white transition" /></a>
          <a href="#"><FaTwitter size={18} className="hover:text-white transition" /></a>
        </div>
      </div>
    </section>
  );
}
