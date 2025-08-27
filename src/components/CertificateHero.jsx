import React from "react";
import { motion } from "framer-motion";
import heroBg from "../assets/images/about/kcer.jpg"; 
import logo from "../assets/kpmlogo.png";

const CertificateHero = () => {
  return (
    <section
      className="relative w-full min-h-screen md:min-h-0 md:h-[85vh] flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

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
          className="mx-auto mb-3 w-28 md:w-32 drop-shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6 drop-shadow-lg">
          <span className="text-[#FFD700]">Certified Relocation Experts</span>
          <br />
          <span className="text-white">
            Trusted by <span className="text-red-600">Families & Businesses Nationwide</span>
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-md md:text-lg text-gray-300 font-light mb-6 max-w-3xl mx-auto leading-relaxed">
          At <span className="text-[#FFD700] font-semibold">Kargwal Packers and Movers</span>,  
          our <span className="text-red-600">licenses & certifications</span>  
          reflect our commitment to **safe, reliable, and professional relocation**.  
          Every move is a promise of trust, care, and excellence.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-5">
        
          <a
            href="/about"
            className="px-6 py-2 border border-[#FFD700] text-[#FFD700] font-semibold rounded-full hover:bg-[#FFD700] hover:text-black hover:scale-105 transition-all duration-500"
          >
            Learn More →
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CertificateHero;
