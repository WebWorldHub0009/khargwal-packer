import React from "react";
import { motion } from "framer-motion";
import heroBg from "../assets/images/service/ksbg.jpg"; 
import logo from "../assets/kpmlogo.png";

const ServiceHero = () => {
  return (
    <section
      className="relative w-full min-h-screen md:min-h-0 md:h-[85vh] flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-5xl text-center px-6"
      >
        {/* Logo */}
        <motion.img
          src={logo}
          alt="Kargwal Packers and Movers Logo"
          className="mx-auto mb-6 w-28 md:w-32 drop-shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-[poppins] font-extrabold tracking-tight leading-tight mb-6 drop-shadow-xl">
          <span className="text-[#FFD700]">Our Premium Services</span>
          <br />
          <span className="text-white">
            Moving with <span className="text-red-600">Care, Speed & Trust</span>
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-md md:text-lg text-gray-300 font-light mb-8 max-w-3xl mx-auto leading-relaxed">
          From <span className="text-[#FFD700] font-semibold">local shifting</span>  
          to <span className="text-red-600 font-semibold">nationwide relocation</span>,  
          Kargwal Packers and Movers provides **secure, reliable, and hassle-free services**  
          tailored for families, corporates, and businesses.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-5">
        
          <a
            href="/contact"
            className="px-8 py-3 border border-[#FFD700] text-[#FFD700] font-semibold rounded-full hover:bg-[#FFD700] hover:text-black hover:scale-105 transition-all duration-500"
          >
            Get a Free Quote →
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default ServiceHero;
