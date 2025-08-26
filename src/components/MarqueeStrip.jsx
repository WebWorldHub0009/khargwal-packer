import React from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";

const locations = [
  "Ahmedabad",
  "Bangaluru",
  "Baroda",
  "Bhopal",
  "Chennai",
  "Chandigarh",
  "Delhi",
  "Dehradun",
  "Goa",
  "Haridwar",
  "Hyderabad",
  "Jaipur",
  "Kanpur",
  "Kolkata",
  "Lucknow",
  "Mumbai",
  "Nasik",
  "Pune",
  "Surat",
  "Vapi",
  "Tirpur",
  "Indore",
  "Patna",
  "All South BR",
  "Vijayawada",
  "Vizag",
  "Gudur",
  "Kakinada",
  "Kadapa",
];

export default function MarqueeStrip() {
  return (
    <div className="overflow-hidden bg-gradient-to-r from-[#8B0000] via-[#B71C1C] to-[#D4AF37] text-white py-2 shadow-md">
      <div className="whitespace-nowrap animate-marquee flex gap-12">
        {[...locations, ...locations].map((location, index) => (
          <div
            key={index}
            className="flex items-center gap-2 text-sm sm:text-base font-semibold hover:text-yellow-300 transition-all"
          >
            <HiOutlineLocationMarker className="text-lg text-yellow-300" />
            <span>{location}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
