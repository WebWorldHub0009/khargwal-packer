import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const SleekBadge = () => {
  return (
    <div
      className="w-full h-20 flex items-center justify-between px-6 md:px-12 
                 bg-gradient-to-r from-[#C62828] via-[#b71c1c] to-[#7f0000] 
                 text-white shadow-[0_8px_20px_rgba(198,40,40,0.5)] 
                 border-t border-b border-[#FFD700]/40"
    >
      {/* Left Content */}
      <div className="flex items-center gap-3">
        <FaPhoneAlt className="text-[#FFD700] text-3xl" />
        <div>
          <h3 className="text-lg font-bold uppercase tracking-wide">
            Need Expert Movers?
          </h3>
          <p className="text-sm text-gray-200">
            Safe, Fast & Reliable Shifting Services
          </p>
        </div>
      </div>

      {/* Right Button */}
      <Link
        to="/contact"
        className="bg-[#FFD700] text-[#7f0000] font-semibold px-6 py-2 rounded-full 
                   shadow-md hover:bg-yellow-400 transition"
      >
        Contact Us
      </Link>
    </div>
  );
};

export default SleekBadge;
