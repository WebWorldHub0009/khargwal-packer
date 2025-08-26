import React from "react";
import leftImg from "../assets/images/home/a1.avif";  // big background image (left)
import rightImg from "../assets/images/home/a2.jpg"; // small inset image (right)
import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section className="w-full flex flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="md:w-1/2 relative">
        <img
          src={leftImg}
          alt="Logistics & Moving"
          className="w-full h-auto object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-white">
          <p className="uppercase text-xs sm:text-sm tracking-widest font-body">
            Trusted Movers & Packers across India
          </p>
          <Link to={'/about'}>
            <button className="mt-5 font-body hover:text-gray-300 cursor-pointer transition-all">
              Explore More
            </button>
          </Link> 
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="md:w-1/2 bg-[#FDFBF7] flex flex-col px-8 py-6">
        {/* Heading + Image Row */}
        <div className="flex items-start justify-between">
          {/* About Us Heading */}
          <div className="w-full">
            <h2 className="text-8xl sm:text-9xl font-[poppins] text-[#1B2A41]">
              About Us
            </h2>
          </div>
        </div>

        {/* Small inset image */}
        <div className="mt-4">
          <img
            src={rightImg}
            alt="Moving Services"
            className="rounded-md shadow-md w-94 h-48 mb-5 object-cover"
          />
        </div>

        {/* Tagline */}
        <h3 className="uppercase text-xs tracking-widest text-[#1B2A41] mt-6 font-body">
          Safe Moves • Reliable Service
        </h3>

        {/* Subheading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2A41] leading-snug mt-4 font-body">
          Every relocation handled with <br />
          <span className="text-[#D4AF37] italic font-cursive1">care, precision, and trust</span>
        </h2>

        {/* Paragraphs */}
        <p className="text-gray-700 text-lg leading-relaxed mt-6 font-body">
          At <span className="font-semibold">KARGWAL PACKERS & MOVERS</span>, 
          we make moving a seamless experience. From household relocations to 
          office moves, we ensure every item reaches its destination safely and on time. 
          Our trained professionals handle your belongings with utmost care, treating them 
          as if they were their own.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mt-4 font-body">
          With years of expertise in logistics and moving services, our team uses 
          modern packing materials and transportation solutions to provide a hassle-free 
          relocation experience. Whether local or nationwide, our commitment is to deliver 
          safety, reliability, and efficiency in every move.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mt-4 font-body">
          Our philosophy is simple: we don’t just move belongings, we move lives. Every 
          relocation is executed with dedication and professionalism, ensuring our clients 
          have a stress-free experience from start to finish.
        </p>
      </div>
    </section>
  );
}
