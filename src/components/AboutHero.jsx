import React from "react";
import heroBg from "../assets/images/about/kaar1.jpg"; 
import logo from "../assets/kpmlogo.png"; 

const AboutHero = () => {
  return (
    <section
      className="relative w-full min-h-screen md:h-[85vh] flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl text-center px-6">
        {/* Company Logo */}
        <img
          src={logo}
          alt="Kargwal Packers and Movers"
          className="mx-auto mb-3 mt-2 w-32 md:w-40 drop-shadow-2xl"
        />

        {/* Headline */}
        <h1 className="text-4xl md:text-4xl font-extrabold tracking-tight leading-snug mb-6 drop-shadow-xl">
          <span className="text-[#D4AF37]">Trusted. Reliable. Premium.</span>
          <br />
          <span className="text-white">
            Redefining Relocation with{" "}
            <span className="text-red-700">Kargwal Packers & Movers</span>
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-base md:text-lg text-gray-200 font-light max-w-3xl mx-auto leading-relaxed mb-8">
          For over <span className="text-[#D4AF37] font-semibold">a decade</span>, 
          <span className="text-red-700 font-semibold"> Kargwal Packers & Movers</span> 
          has been setting benchmarks in the relocation industry.  
          With cutting-edge packaging techniques, safe transportation, and a dedicated 
          team of experts, we ensure every move is{" "}
          <span className="font-semibold text-[#D4AF37]">seamless, secure, and stress-free</span>.
        </p>

        {/* Extended Premium Copy */}
        <p className="text-sm md:text-base text-gray-300 max-w-4xl mx-auto mb-5 leading-relaxed">
          Whether it’s <span className="font-semibold">household shifting, corporate relocation, 
          vehicle transport, or warehousing solutions</span>, we are committed to delivering 
          excellence at every step. With Kargwal Packers & Movers, you don’t just move your 
          belongings—you move with <span className="text-[#D4AF37]">trust, care, and reliability</span>.  
         
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="tel:+918920163369"
            className="px-7 py-2 bg-[#D4AF37] text-black font-semibold rounded-full shadow-xl hover:bg-[#b8962f] hover:scale-105 transition-all duration-500"
          >
            📞 Call for a Free Quote
          </a>
          <a
            href="/services"
            className="px-7 py-2 border border-[#D4AF37] text-[#D4AF37] mb-3 font-semibold rounded-full hover:bg-[#D4AF37] hover:text-black hover:scale-105 transition-all duration-500"
          >
            Explore Our Services →
          </a>
        
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
